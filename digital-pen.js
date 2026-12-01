// 문제별 벡터 필기장. Pointer Events로 마우스·터치·디지털 펜을 함께 처리합니다.
class StudyPen {
  constructor(root) {
    this.root = root;
    this.canvas = root.querySelector('canvas');
    this.context = this.canvas.getContext('2d');
    this.status = root.querySelector('[data-ink-status]');
    this.color = root.querySelector('[data-ink-color]');
    this.size = root.querySelector('[data-ink-size]');
    this.undoButton = root.querySelector('[data-ink-undo]');
    this.redoButton = root.querySelector('[data-ink-redo]');
    this.clearButton = root.querySelector('[data-ink-clear]');
    this.toolButtons = [...root.querySelectorAll('[data-ink-tool]')];
    this.tool = 'pen';
    this.questionId = null;
    this.strokes = [];
    this.undoStack = [];
    this.redoStack = [];
    this.activeStroke = null;
    this.pointerId = null;
    this.notes = Object.create(null);
    this.storageKey = 'modu-study-ink-v1';
    this.framePending = false;
    if (!this.context) { this.status.textContent = '이 브라우저에서는 필기장을 사용할 수 없어요.'; return; }
    try {
      const data = JSON.parse(localStorage.getItem(this.storageKey) || '{}');
      if (data && typeof data === 'object' && !Array.isArray(data)) {
        for (const [id, strokes] of Object.entries(data)) {
          if (Array.isArray(strokes) && strokes.every(StudyPen.validStroke)) this.notes[id] = strokes;
        }
      }
    } catch { /* 저장이 제한되어도 현재 화면에서는 필기할 수 있습니다. */ }
    this.toolButtons.forEach(button => button.addEventListener('click', () => {
      this.finishStroke(); this.tool = button.dataset.inkTool; this.updateTools();
    }));
    this.color.addEventListener('input', () => { this.finishStroke(); this.tool = 'pen'; this.updateTools(); });
    this.undoButton.addEventListener('click', () => this.undo());
    this.redoButton.addEventListener('click', () => this.redo());
    this.clearButton.addEventListener('click', () => this.clear());
    this.canvas.addEventListener('pointerdown', event => this.startStroke(event));
    this.canvas.addEventListener('pointermove', event => this.moveStroke(event));
    this.canvas.addEventListener('pointerup', event => this.endStroke(event));
    this.canvas.addEventListener('pointercancel', event => this.endStroke(event, false));
    this.canvas.addEventListener('lostpointercapture', event => this.endStroke(event, false));
    this.canvas.addEventListener('contextmenu', event => event.preventDefault());
    root.addEventListener('keydown', event => {
      if (!(event.ctrlKey || event.metaKey) || event.target.matches('input, select')) return;
      const key = event.key.toLowerCase();
      if (key === 'z') { event.preventDefault(); event.shiftKey ? this.redo() : this.undo(); }
      else if (key === 'y') { event.preventDefault(); this.redo(); }
    });
    if (typeof ResizeObserver !== 'undefined') { this.observer = new ResizeObserver(() => this.resize()); this.observer.observe(this.canvas); }
    else window.addEventListener('resize', () => this.resize());
    this.updateTools();
  }
  static validStroke(stroke) {
    return stroke && ['pen','eraser'].includes(stroke.tool) && /^#[0-9a-f]{6}$/i.test(stroke.color) && Number.isFinite(stroke.width) && stroke.width > 0 && stroke.width <= 1000 && Array.isArray(stroke.points) && stroke.points.length > 0 && stroke.points.every(point => point && Number.isFinite(point.x) && point.x >= 0 && point.x <= 1000 && Number.isFinite(point.y) && point.y >= 0 && point.y <= 800 && Number.isFinite(point.pressure) && point.pressure >= 0.1 && point.pressure <= 1);
  }
  open(questionId) {
    if (!this.context) return;
    this.finishStroke();
    this.questionId = questionId;
    this.strokes = [...(this.notes[questionId] || [])];
    this.undoStack = []; this.redoStack = [];
    this.status.textContent = this.strokes.length ? '이 문제에 적었던 필기를 불러왔어요.' : '아래 공간에 직접 풀어보세요. 문제별로 자동 저장돼요.';
    this.resize(); this.updateTools();
  }
  close() { this.finishStroke(); this.questionId = null; }
  resize() {
    if (!this.context) return;
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 3);
    this.canvas.width = Math.round(rect.width * ratio);
    this.canvas.height = Math.round(rect.height * ratio);
    this.render();
  }
  point(event) {
    const rect = this.canvas.getBoundingClientRect();
    return {x:Math.max(0, Math.min(1000, (event.clientX - rect.left) / rect.width * 1000)), y:Math.max(0, Math.min(800, (event.clientY - rect.top) / rect.height * 800)), pressure:event.pointerType === 'pen' && event.pressure > 0 ? Math.max(0.1, Math.min(1,event.pressure)) : 0.5};
  }
  startStroke(event) {
    if (!this.context || this.questionId === null || this.pointerId !== null || event.isPrimary === false || (event.pointerType === 'mouse' && event.button !== 0)) return;
    event.preventDefault();
    const eraser = this.tool === 'eraser' || (event.pointerType === 'pen' && (event.button === 5 || (event.buttons & 32)));
    const width = eraser ? Math.max(18, Number(this.size.value) * 5) : Number(this.size.value);
    this.activeStroke = {tool:eraser ? 'eraser' : 'pen', color:this.color.value, width:width * 1000 / this.canvas.getBoundingClientRect().width, points:[this.point(event)]};
    this.pointerId = event.pointerId;
    this.canvas.setPointerCapture(event.pointerId);
    this.render();
  }
  moveStroke(event) {
    if (event.pointerId !== this.pointerId || !this.activeStroke) return;
    event.preventDefault();
    const events = typeof event.getCoalescedEvents === 'function' ? event.getCoalescedEvents() : [];
    for (const sample of events.length ? events : [event]) this.appendPoint(sample);
    if (!this.framePending) {
      this.framePending = true;
      requestAnimationFrame(() => { this.framePending = false; this.render(); });
    }
  }
  appendPoint(event) {
    const next = this.point(event), last = this.activeStroke.points.at(-1);
    if (Math.hypot(next.x-last.x, next.y-last.y) >= 0.3) this.activeStroke.points.push(next);
  }
  endStroke(event, includePoint = true) {
    if (event.pointerId !== this.pointerId || !this.activeStroke) return;
    if (includePoint) this.appendPoint(event);
    this.finishStroke();
  }
  remember() { this.undoStack.push([...this.strokes]); if (this.undoStack.length > 50) this.undoStack.shift(); this.redoStack = []; }
  finishStroke() {
    if (!this.activeStroke) return;
    this.remember(); this.strokes.push(this.activeStroke);
    const pointerId = this.pointerId;
    this.activeStroke = null; this.pointerId = null;
    if (this.canvas.hasPointerCapture(pointerId)) this.canvas.releasePointerCapture(pointerId);
    this.save(); this.render(); this.updateTools();
  }
  save() {
    if (this.questionId === null) return;
    if (this.strokes.length) this.notes[this.questionId] = [...this.strokes];
    else delete this.notes[this.questionId];
    try { localStorage.setItem(this.storageKey, JSON.stringify(this.notes)); this.status.textContent = '필기를 이 브라우저에 저장했어요.'; }
    catch { this.status.textContent = '현재 화면에는 남아 있지만 브라우저에 저장하지 못했어요. 새로고침하면 사라질 수 있어요.'; }
  }
  undo() {
    this.finishStroke(); if (!this.undoStack.length) return;
    this.redoStack.push([...this.strokes]); this.strokes = this.undoStack.pop();
    this.save(); this.render(); this.updateTools();
  }
  redo() {
    this.finishStroke(); if (!this.redoStack.length) return;
    this.undoStack.push([...this.strokes]); this.strokes = this.redoStack.pop();
    this.save(); this.render(); this.updateTools();
  }
  clear() {
    this.finishStroke(); if (!this.strokes.length) return;
    this.remember(); this.strokes = []; this.save(); this.render(); this.updateTools();
    this.status.textContent += ' 되돌리기로 전체 지우기를 취소할 수 있어요.';
  }
  updateTools() {
    this.toolButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.inkTool === this.tool)));
    this.canvas.dataset.tool = this.tool;
    this.undoButton.disabled = !this.undoStack.length;
    this.redoButton.disabled = !this.redoStack.length;
    this.clearButton.disabled = !this.strokes.length;
  }
  render() {
    if (!this.context) return;
    const ctx = this.context;
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,this.canvas.width,this.canvas.height);
    ctx.setTransform(this.canvas.width / 1000,0,0,this.canvas.height / 800,0,0);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const stroke of this.activeStroke ? [...this.strokes,this.activeStroke] : this.strokes) {
      ctx.globalCompositeOperation = stroke.tool === 'eraser' ? 'destination-out' : 'source-over';
      ctx.strokeStyle = stroke.color; ctx.fillStyle = stroke.color;
      const first = stroke.points[0];
      const lineWidth = pressure => stroke.width * (stroke.tool === 'eraser' ? 1 : 0.5 + pressure);
      ctx.beginPath(); ctx.arc(first.x,first.y,lineWidth(first.pressure)/2,0,Math.PI*2); ctx.fill();
      for (let index=1;index<stroke.points.length;index++) {
        const previous = stroke.points[index-1], point = stroke.points[index];
        ctx.lineWidth = lineWidth((previous.pressure+point.pressure)/2);
        ctx.beginPath(); ctx.moveTo(previous.x,previous.y); ctx.lineTo(point.x,point.y); ctx.stroke();
      }
    }
    ctx.globalCompositeOperation = 'source-over';
  }
}
