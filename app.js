// 서버와 설치 없이 실행하는 최소 버전입니다. 자료는 이 배열에서 수정합니다.
// 2022 개정 교육과정의 고1 공통수학1·2 대단원 순서입니다.
// 단원 참고: https://wdown.ebsi.co.kr/LMS/lmsx/EBS_Min_Achievement_Online_Guide_Common.pdf
const mathUnits = {
  '공통수학1':['다항식','방정식과 부등식','경우의 수','행렬'],
  '공통수학2':['도형의 방정식','집합과 명제','함수와 그래프']
};
const high1Math = [
  {id:'h1-poly-1',course:'공통수학1',chapter:'다항식',title:'다항식의 곱셈',unit:'다항식의 연산',question:'(x + 2)(x² − 2x + 4)를 전개한 결과는?',options:['x³ + 8','x³ − 8','x³ + 4x + 8','x³ − 4x + 8'],answer:0,explanation:'합의 세제곱 인수분해 공식 (a + b)(a² − ab + b²) = a³ + b³을 적용하면 x³ + 2³ = x³ + 8입니다.'},
  {id:'h1-poly-2',course:'공통수학1',chapter:'다항식',title:'나머지정리 활용하기',unit:'항등식과 나머지정리',question:'다항식 P(x) = x³ − 2x + 1을 x − 2로 나눈 나머지는?',options:['3','4','5','6'],answer:2,explanation:'나머지정리에 따라 x − 2로 나눈 나머지는 P(2)입니다. P(2) = 8 − 4 + 1 = 5입니다.'},
  {id:'h1-poly-3',course:'공통수학1',chapter:'다항식',title:'세제곱식의 인수분해',unit:'인수분해',question:'x³ − 8을 인수분해한 결과는?',options:['(x − 2)(x² − 2x + 4)','(x − 2)(x² + 2x + 4)','(x + 2)(x² − 2x + 4)','(x − 2)³'],answer:1,explanation:'a³ − b³ = (a − b)(a² + ab + b²)에 a = x, b = 2를 대입하면 (x − 2)(x² + 2x + 4)입니다.'},
  {id:'h1-eq-1',course:'공통수학1',chapter:'방정식과 부등식',title:'복소수의 계산',unit:'복소수와 이차방정식',question:'허수단위 i에 대하여 (1 + i)(1 − i)의 값은?',options:['0','1','2','2i'],answer:2,explanation:'합차공식과 i² = −1을 이용하면 (1 + i)(1 − i) = 1 − i² = 1 − (−1) = 2입니다.'},
  {id:'h1-eq-2',course:'공통수학1',chapter:'방정식과 부등식',title:'판별식과 실근의 개수',unit:'이차방정식 판별식',question:'이차방정식 x² − 4x + 5 = 0의 근을 판별식으로 판단하면?',options:['서로 다른 두 실근을 갖는다.','중근을 갖는다.','실근을 갖지 않는다.','모든 실수가 근이다.'],answer:2,explanation:'D = b² − 4ac = (−4)² − 4 × 1 × 5 = −4입니다. D < 0이므로 실근은 없고, 복소수 범위에서 서로 다른 두 허근을 갖습니다.'},
  {id:'h1-eq-3',course:'공통수학1',chapter:'방정식과 부등식',title:'이차부등식의 해',unit:'여러 가지 부등식',question:'이차부등식 x² − 5x + 6 < 0의 해는?',options:['x < 2','x > 3','2 < x < 3','x < 2 또는 x > 3'],answer:2,explanation:'좌변을 인수분해하면 (x − 2)(x − 3)입니다. 두 인수의 부호가 서로 달라 곱이 음수가 되는 범위는 2 < x < 3입니다.'},
  {id:'h1-count-1',course:'공통수학1',chapter:'경우의 수',title:'순열로 순서 정하기',unit:'순열',question:'서로 다른 학생 5명 중 회장 1명과 부회장 1명을 뽑는 경우의 수는? (겸임 불가)',options:['10','15','20','25'],answer:2,explanation:'회장을 뽑는 방법은 5가지이고, 남은 4명 중 부회장을 뽑는 방법은 4가지입니다. 곱의 법칙에 따라 5 × 4 = 20가지입니다.'},
  {id:'h1-count-2',course:'공통수학1',chapter:'경우의 수',title:'조합으로 모둠 만들기',unit:'조합',question:'서로 다른 학생 5명 중 순서 없이 2명을 뽑는 경우의 수는?',options:['5','10','15','20'],answer:1,explanation:'순서를 고려한 5 × 4가지에서 같은 두 사람을 뽑은 경우가 2번씩 세어집니다. 따라서 ₅C₂ = (5 × 4) ÷ 2 = 10가지입니다.'},
  {id:'h1-matrix-1',course:'공통수학1',chapter:'행렬',title:'행렬의 덧셈',unit:'행렬과 그 연산',question:'A = [[1, 2], [3, 4]], B = [[2, 4], [1, 0]]일 때 A + B의 (1, 2) 성분은? (안쪽 괄호는 각 행입니다.)',options:['3','4','5','6'],answer:3,explanation:'행렬의 덧셈은 같은 위치의 성분끼리 더합니다. 1행 2열의 성분은 2 + 4 = 6입니다.'},
  {id:'h1-matrix-2',course:'공통수학1',chapter:'행렬',title:'행렬의 곱셈',unit:'행렬과 그 연산',question:'A = [[1, 2], [0, 1]], B = [[2, 1], [1, 3]]일 때 AB의 (1, 2) 성분은? (안쪽 괄호는 각 행입니다.)',options:['5','6','7','8'],answer:2,explanation:'AB의 1행 2열은 A의 1행 [1, 2]와 B의 2열 [1, 3]의 대응 성분을 곱해 더합니다. 1 × 1 + 2 × 3 = 7입니다.'},
  {id:'h1-geo-1',course:'공통수학2',chapter:'도형의 방정식',title:'점과 직선 사이의 거리',unit:'직선의 방정식',question:'원점 (0, 0)과 직선 3x + 4y − 10 = 0 사이의 거리는?',options:['1','2','5','10'],answer:1,explanation:'점 (x₀, y₀)과 직선 ax + by + c = 0 사이의 거리는 |ax₀ + by₀ + c| / √(a² + b²)입니다. 따라서 |−10| / √25 = 2입니다.'},
  {id:'h1-geo-2',course:'공통수학2',chapter:'도형의 방정식',title:'원의 중심과 반지름',unit:'원의 방정식',question:'원 (x − 2)² + (y + 1)² = 9의 중심과 반지름은?',options:['중심 (2, −1), 반지름 3','중심 (−2, 1), 반지름 3','중심 (2, −1), 반지름 9','중심 (−2, 1), 반지름 9'],answer:0,explanation:'원의 표준형은 (x − a)² + (y − b)² = r²입니다. a = 2, b = −1, r² = 9이므로 중심은 (2, −1), 반지름은 3입니다.'},
  {id:'h1-geo-3',course:'공통수학2',chapter:'도형의 방정식',title:'도형의 평행이동',unit:'도형의 이동',question:'직선 y = 2x + 1을 x축 방향으로 1만큼, y축 방향으로 3만큼 평행이동한 직선은?',options:['y = 2x + 2','y = 2x + 4','y = 2x − 2','y = 2x + 6'],answer:0,explanation:'원래 식의 x를 x − 1로, y를 y − 3으로 바꾸면 y − 3 = 2(x − 1) + 1입니다. 정리하면 y = 2x + 2입니다.'},
  {id:'h1-set-1',course:'공통수학2',chapter:'집합과 명제',title:'집합의 연산',unit:'집합',question:'A = {1, 2, 3}, B = {2, 3, 4}일 때 (A ∪ B) − (A ∩ B)는?',options:['{2, 3}','{1, 4}','{1, 2, 3, 4}','공집합'],answer:1,explanation:'합집합은 {1, 2, 3, 4}, 교집합은 {2, 3}입니다. 합집합에서 교집합의 원소를 빼면 {1, 4}가 남습니다.'},
  {id:'h1-set-2',course:'공통수학2',chapter:'집합과 명제',title:'명제의 대우',unit:'명제',question:'명제 ‘정수 n이 4의 배수이면 n은 짝수이다’의 대우는?',options:['n이 짝수이면 n은 4의 배수이다.','n이 4의 배수가 아니면 n은 홀수이다.','n이 홀수이면 n은 4의 배수가 아니다.','n이 짝수이면 n은 4의 배수가 아니다.'],answer:2,explanation:'p이면 q이다의 대우는 q가 아니면 p가 아니다입니다. 정수에서 짝수가 아니라는 것은 홀수라는 뜻이므로, ‘n이 홀수이면 n은 4의 배수가 아니다’가 대우입니다.'},
  {id:'h1-set-3',course:'공통수학2',chapter:'집합과 명제',title:'필요조건과 충분조건',unit:'명제 조건',question:'실수 x에 대해 p: x = 2, q: x² = 4라 하자. p는 q이기 위한 어떤 조건인가?',options:['필요충분조건','필요조건이지만 충분조건은 아니다.','충분조건이지만 필요조건은 아니다.','필요조건도 충분조건도 아니다.'],answer:2,explanation:'x = 2이면 반드시 x² = 4이므로 p는 q의 충분조건입니다. 그러나 x² = 4일 때 x = −2도 가능하므로 p는 q의 필요조건은 아닙니다.'},
  {id:'h1-func-1',course:'공통수학2',chapter:'함수와 그래프',title:'합성함수의 값',unit:'함수 합성함수',question:'f(x) = 2x + 1, g(x) = x²일 때 (f ∘ g)(2)의 값은?',options:['5','8','9','25'],answer:2,explanation:'(f ∘ g)(2) = f(g(2))입니다. g(2) = 4이므로 f(4) = 2 × 4 + 1 = 9입니다.'},
  {id:'h1-func-2',course:'공통수학2',chapter:'함수와 그래프',title:'역함수 구하기',unit:'함수 역함수',question:'실수 전체에서 정의된 f(x) = 3x − 2의 역함수 f⁻¹(x)는?',options:['(x − 2) / 3','(x + 2) / 3','3x + 2','1 / (3x − 2)'],answer:1,explanation:'y = 3x − 2에서 x와 y를 바꾸면 x = 3y − 2입니다. y에 대해 정리하면 y = (x + 2) / 3입니다.'},
  {id:'h1-func-3',course:'공통수학2',chapter:'함수와 그래프',title:'유리함수의 점근선',unit:'유리함수',question:'유리함수 y = 1 / (x − 2) + 3의 두 점근선은?',options:['x = −2, y = 3','x = 2, y = −3','x = 2, y = 3','x = −2, y = −3'],answer:2,explanation:'y = a / (x − p) + q의 점근선은 x = p, y = q입니다. 따라서 x = 2와 y = 3입니다.'},
  {id:'h1-func-4',course:'공통수학2',chapter:'함수와 그래프',title:'무리함수의 정의역',unit:'무리함수',question:'무리함수 y = √(2x − 6)의 정의역은?',options:['x ≥ 0','x ≥ 3','x ≤ 3','모든 실수'],answer:1,explanation:'실수 범위에서 제곱근 안의 값은 0 이상이어야 합니다. 2x − 6 ≥ 0을 풀면 x ≥ 3입니다.'}
].map((q,index) => ({...q,grade:'고1',subject:'수학',difficulty:[0,3,4,8,11,13,16,19].includes(index) ? '기초' : '보통',description:`${q.course} · ${q.chapter}에서 ${q.unit}을 연습해보세요.`}));
const questions = [...high1Math, ...advancedHigh1Math,
  { id:'k1', grade:'고1', subject:'국어', title:'시 속에 담긴 표현 알아보기', unit:'문학 비유', difficulty:'기초', description:'직유법과 은유법을 구별하는 연습을 해보세요.', question:'다음 중 직유법을 사용한 문장은?', options:['내 마음은 호수다.','그의 눈은 별처럼 빛났다.','바람이 내게 속삭였다.','파도가 화를 냈다.'], answer:1, explanation:'직유법은 ‘처럼’, ‘같이’ 등을 사용해 대상을 직접 비교합니다. ‘별처럼’이 쓰인 두 번째 문장이 정답입니다.' },
  { id:'e1', grade:'고1', subject:'영어', title:'영어 문장의 기본, 주어와 동사', unit:'문법 현재시제', difficulty:'기초', description:'주어에 맞는 동사의 형태를 골라보세요.', question:'빈칸에 알맞은 말은? She ___ to school every day.', options:['go','going','goes','gone'], answer:2, explanation:'주어 She는 3인칭 단수이고, every day는 반복되는 일상을 나타냅니다. 현재시제에서는 동사 go에 -es를 붙인 goes가 알맞습니다.' },
  { id:'s1', grade:'고1', subject:'과학', title:'원자의 구조 한눈에 이해하기', unit:'통합과학 원자', difficulty:'기초', description:'원자를 구성하는 입자의 전하를 확인해보세요.', question:'원자를 구성하는 입자 중 음전하를 띠는 것은?', options:['양성자','중성자','전자','원자핵'], answer:2, explanation:'전자는 음전하, 양성자는 양전하를 띱니다. 중성자는 전하를 띠지 않으며, 원자핵은 양성자와 중성자로 이루어져 있습니다.' },
  { id:'m2', grade:'고2', subject:'수학', title:'지수와 로그의 첫걸음', unit:'지수 로그', difficulty:'기초', description:'로그의 정의를 이용해 값을 구해보세요.', question:'log₂ 8의 값은?', options:['2','3','4','8'], answer:1, explanation:'log₂ 8은 2를 몇 번 거듭제곱하면 8이 되는지 묻습니다. 2³ = 8이므로 정답은 3입니다.' },
  { id:'k2', grade:'고2', subject:'국어', title:'글의 논증 방식 구분하기', unit:'독서 논증', difficulty:'보통', description:'사례에서 결론을 이끌어내는 방식을 배워보세요.', question:'여러 개별 사례를 관찰한 뒤 일반적인 결론을 이끌어내는 논증 방식은?', options:['연역','귀납','반어','역설'], answer:1, explanation:'귀납은 개별적이고 구체적인 사례에서 일반적인 결론을 이끌어내는 방식입니다. 연역은 일반적인 원리에서 개별 결론을 이끌어냅니다.' },
  { id:'e2', grade:'고2', subject:'영어', title:'관계대명사로 문장 연결하기', unit:'문법 관계대명사', difficulty:'보통', description:'사람을 설명하는 관계대명사를 골라보세요.', question:'빈칸에 알맞은 말은? The boy ___ lives next door is my friend.', options:['which','who','what','where'], answer:1, explanation:'선행사 The boy는 사람이고, 빈칸은 관계절에서 주어 역할을 합니다. 따라서 주격 관계대명사 who가 알맞습니다.' },
  { id:'s2', grade:'고2', subject:'과학', title:'힘과 가속도의 관계', unit:'물리학 운동 뉴턴', difficulty:'보통', description:'뉴턴의 운동 법칙을 간단한 계산에 적용해보세요.', question:'질량 2 kg인 물체에 6 N의 알짜힘이 작용할 때 가속도의 크기는?', options:['2 m/s²','3 m/s²','6 m/s²','12 m/s²'], answer:1, explanation:'뉴턴의 운동 제2법칙 F = ma에서 a = F/m입니다. 6 ÷ 2 = 3이므로 가속도는 3 m/s²입니다.' },
  { id:'m3', grade:'고3', subject:'수학', title:'다항함수 미분 연습', unit:'미분 도함수', difficulty:'보통', description:'도함수를 이용해 한 점에서의 기울기를 구해보세요.', question:'f(x) = x³일 때 f′(2)의 값은?', options:['4','6','8','12'], answer:3, explanation:'f(x) = x³을 미분하면 f′(x) = 3x²입니다. x = 2를 대입하면 3 × 4 = 12입니다.' },
  { id:'k3', grade:'고3', subject:'국어', title:'수능 국어, 문학 표현 점검', unit:'문학 역설', difficulty:'보통', description:'모순된 표현에 담긴 의미를 생각해보세요.', question:'‘찬란한 슬픔’처럼 겉으로 모순되어 보이는 표현으로 의미를 강조하는 표현법은?', options:['직유법','열거법','역설법','의인법'], answer:2, explanation:'역설법은 겉으로 모순되어 보이는 표현에 의미나 진실을 담는 방식입니다. ‘찬란함’과 ‘슬픔’의 결합은 역설적 표현의 예입니다.' },
  { id:'e3', grade:'고3', subject:'영어', title:'가정법 과거 핵심 확인', unit:'문법 가정법', difficulty:'보통', description:'현재 사실과 다른 상황을 표현하는 문장을 완성해보세요.', question:'빈칸에 알맞은 말은? If I were you, I ___ take a break.', options:['will','would','am','have'], answer:1, explanation:'현재 사실과 반대되는 상황을 가정하는 가정법 과거는 ‘If + 주어 + 과거형, 주어 + would + 동사원형’으로 표현합니다.' },
  { id:'s3', grade:'고3', subject:'과학', title:'유전의 기본, 확률로 이해하기', unit:'생명과학 유전', difficulty:'보통', description:'대립유전자 조합으로 유전자형의 확률을 구해보세요.', question:'단일 유전자 유전에서 Aa × Aa 교배로 태어나는 자손의 유전자형이 aa일 확률은?', options:['0%','25%','50%','100%'], answer:1, explanation:'가능한 유전자 조합은 AA, Aa, Aa, aa입니다. 네 조합 중 aa는 하나이므로 확률은 1/4, 즉 25%입니다.' }
].map(q => ({...q, type:'quiz', source:q.source || '모두의 공부방 · 직접 작성 예제'}));

const resources = [...questions, {id:'ebs-high1-past-papers', grade:'고1', subject:'수학', title:'고1 학력평가 실제 기출문제', unit:'모의고사 기출 학력평가 문제 정답 해설', difficulty:'전체', description:'EBSi 공식 기출문제 자료실에서 시행 연도·월·수학을 선택하세요. 시험별 출제 범위를 확인하고, 필요한 경우 로그인해 이용하세요.', type:'external', source:'EBSi · 고1 기출문제 자료실', url:'https://www.ebsi.co.kr/ebs/xip/xipc/previousPaperList.ebs?targetCd=D100'}, ...['고1','고2','고3'].map((grade,index) => ({ id:`ebs${index+1}`, grade, subject:'전체', title:`${grade} 무료 강의는 EBSi에서`, unit:'강의 문제집 수능 내신 시험 범위', difficulty:'전체', description:'EBSi 공식 사이트에서 필요한 과목의 강의와 학습 자료를 찾아보세요. 일부 서비스는 로그인이 필요합니다.', type:'external', source:'EBSi · 공식 사이트 안내', url:'https://www.ebsi.co.kr/' }))];
const $ = selector => document.querySelector(selector);
const studyPen = new StudyPen($('#digital-pen'));
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const storageKey = 'modu-study-room-v1';
let saved = [], history = [], storageAvailable = true;
try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || '{}');
  if (Array.isArray(stored?.saved)) saved = [...new Set(stored.saved.filter(id => resources.some(r => r.id === id)))];
  if (Array.isArray(stored?.history)) history = stored.history.filter(h => h && questions.some(q => q.id === h.id) && typeof h.correct === 'boolean' && typeof h.date === 'string' && Number.isFinite(Date.parse(h.date))).slice(-1000);
} catch { storageAvailable = false; }
let view = 'all', grade = '고1', subject = '수학', course = '전체', chapter = '전체', activeQuiz = null, firstVisibleQuizId = null, lastQuizTrigger = null, toastTimer;

function persist() {
  try { localStorage.setItem(storageKey, JSON.stringify({saved, history})); storageAvailable = true; }
  catch { storageAvailable = false; }
  $('#storage-warning').hidden = storageAvailable;
}
function toast(message) {
  $('#toast').textContent = message; $('#toast').hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { $('#toast').hidden = true; }, 2500);
}
function renderChips(selector, values, selected, onSelect) {
  const container = $(selector); container.replaceChildren();
  values.forEach(value => {
    const button = document.createElement('button'); button.type = 'button'; button.textContent = value;
    button.className = `chip${value === selected ? ' active' : ''}`;
    button.setAttribute('aria-pressed', String(value === selected));
    button.addEventListener('click', () => { onSelect(value); }); container.append(button);
  });
}
function renderFilters() {
  renderChips('#grade-filters', ['전체','고1','고2','고3'], grade, value => { grade = value; course = chapter = '전체'; renderFilters(); render(); });
  renderChips('#subject-filters', ['전체','국어','수학','영어','과학'], subject, value => { subject = value; course = chapter = '전체'; renderFilters(); render(); });
  $('#math-filters').hidden = !(grade === '고1' && subject === '수학');
  $('#course').value = course;
  const chapters = course === '전체' ? Object.values(mathUnits).flat() : mathUnits[course];
  $('#chapter').innerHTML = '<option value="전체">모든 단원</option>' + chapters.map(unit => `<option value="${unit}">${unit}</option>`).join('');
  $('#chapter').value = chapter;
}
function card(resource) {
  const isSaved = saved.includes(resource.id), external = resource.type === 'external';
  return `<article class="resource-card"><div class="card-top"><span class="type-label ${external ? 'external' : resource.style ? 'exam-type' : ''}">${external ? '무료 학습 사이트' : resource.style || '문제 · 해설'}</span><button type="button" class="save-button" data-save="${resource.id}" aria-pressed="${isSaved}" aria-label="${escapeHTML(resource.title)} ${isSaved ? '저장 취소' : '저장'}">${isSaved ? '♥ 저장됨' : '♡ 저장'}</button></div>${resource.course ? `<p class="unit-label">${resource.course} · ${resource.chapter}</p>` : ''}<h3>${escapeHTML(resource.title)}</h3><p class="description">${escapeHTML(resource.description)}</p><div class="tags"><span class="tag">${resource.grade}</span><span class="tag">${resource.subject === '전체' ? '모든 과목' : resource.subject}</span><span class="tag ${resource.difficulty === '고난도' ? 'difficulty-hard' : resource.difficulty === '심화' ? 'difficulty-advanced' : ''}">${resource.difficulty === '전체' ? '난이도별 검색' : resource.difficulty}</span></div><p class="source">출처 · ${escapeHTML(resource.source)}</p>${external ? `<a class="card-action" href="${resource.url}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(resource.title)} 새 탭에서 열기">${resource.id === 'ebs-high1-past-papers' ? 'EBSi 실제 기출 보기' : 'EBSi에서 자료 찾기'}</a>` : `<button type="button" class="card-action" data-quiz="${resource.id}">✎ 펜으로 풀기</button>`}</article>`;
}
function render() {
  const isHistory = view === 'history';
  firstVisibleQuizId = null;
  $('#challenge-section').hidden = view !== 'all' || !['전체','고1'].includes(grade) || !['전체','수학'].includes(subject);
  $('#saved-count').textContent = saved.length;
  $('#section-title').textContent = ({all:'어떤 공부를 해볼까요?', saved:'다시 만나고 싶은 공부', history:'차곡차곡 쌓인 나의 공부'})[view];
  $('#section-kicker').textContent = ({all:'나의 속도로, 차근차근', saved:'내 공부방', history:'작은 노력이 모이는 곳'})[view];
  document.querySelectorAll('[data-view]').forEach(button => { const active = button.dataset.view === view; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
  $('#study-filters').hidden = isHistory; $('#reset-filters').hidden = isHistory;
  $('#history-summary').hidden = !isHistory; $('#history-list').hidden = !isHistory;
  $('#resources').hidden = isHistory; $('#storage-warning').hidden = storageAvailable;
  if (isHistory) {
    const correct = history.filter(h => h.correct).length;
    const days = new Set(history.map(h => new Date(h.date).toLocaleDateString('ko-KR'))).size;
    $('#history-summary').innerHTML = `<div class="stat"><span>풀이 횟수</span><strong>${history.length}회</strong></div><div class="stat"><span>정답률</span><strong>${history.length ? Math.round(correct / history.length * 100) : 0}%</strong></div><div class="stat"><span>공부한 날</span><strong>${days}일</strong></div>`;
    $('#result-count').textContent = `최근 공부 기록 ${history.length}개`;
    $('#history-list').innerHTML = [...history].reverse().map(h => { const q = questions.find(q => q.id === h.id); return `<article class="history-row"><div><h3>${escapeHTML(q.title)}</h3><p>${q.grade} · ${q.subject} · ${new Date(h.date).toLocaleString('ko-KR')}</p></div><span class="result-badge ${h.correct ? 'correct' : 'incorrect'}">${h.correct ? '정답' : '다시 복습'}</span></article>`; }).join('');
    showEmpty(history.length === 0, '아직 공부 기록이 없어요', '첫 문제를 풀면 여기에 공부 기록이 쌓여요.'); return;
  }
  const words = $('#search').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const difficulty = $('#difficulty').value;
  const filtered = resources.filter(r => (view !== 'saved' || saved.includes(r.id)) && (grade === '전체' || r.grade === grade) && (subject === '전체' || r.subject === subject || r.subject === '전체') && (course === '전체' || r.course === course) && (chapter === '전체' || r.chapter === chapter) && (difficulty === 'all' || r.difficulty === difficulty || r.difficulty === '전체') && words.every(word => `${r.title} ${r.unit} ${r.course || ''} ${r.chapter || ''} ${r.style || ''} ${r.description} ${r.subject} ${r.grade} ${r.source} ${r.type === 'quiz' ? '문제집 문제 예제 해설 시험 범위' : ''}`.toLowerCase().includes(word)));
  // 고1 수학은 교육과정 단원 순서, 나머지는 기존 자료 순서로 표시합니다.
  const unitOrder = Object.values(mathUnits).flat();
  const unitRank = r => r.grade === '고1' && r.subject === '수학' && r.chapter ? unitOrder.indexOf(r.chapter) : unitOrder.length;
  filtered.sort((a,b) => (a.type === 'external') - (b.type === 'external') || unitRank(a) - unitRank(b));
  firstVisibleQuizId = filtered.find(resource => resource.type === 'quiz')?.id || null;
  $('#result-count').innerHTML = `${view === 'saved' ? '저장한 자료' : '추천 자료'} <strong>${filtered.length}</strong>개`;
  $('#resources').innerHTML = filtered.map(card).join('');
  showEmpty(filtered.length === 0, view === 'saved' && saved.length === 0 ? '내 공부방을 채워보세요' : '자료를 찾지 못했어요', view === 'saved' && saved.length === 0 ? '자료의 저장 버튼을 누르면 이곳에서 다시 볼 수 있어요.' : '다른 검색어를 입력하거나 학년·과목 선택을 바꿔보세요.');
}
function showEmpty(visible,title,description) { $('#empty').hidden = !visible; $('#empty-title').textContent = title; $('#empty-description').textContent = description; }
function resetFilters() { grade = '전체'; subject = '전체'; course = chapter = '전체'; $('#search').value = ''; $('#difficulty').value = 'all'; renderFilters(); render(); }
function changeView(next) { view = next; resetFilters(); }
function openQuiz(questionId, trigger) {
  const question = questions.find(q => q.id === questionId);
  if (!question) return;
  lastQuizTrigger = trigger; activeQuiz = question;
  $('#quiz-meta').textContent = [question.grade, question.course || question.subject, question.chapter, question.unit, question.difficulty, question.minutes ? `권장 ${question.minutes}분` : ''].filter(Boolean).join(' · ');
  $('#quiz-source').textContent = `출처: ${question.source}${question.style ? ' · 실제 기출이 아닌 창작 문제입니다.' : ''}`;
  $('#quiz-title').textContent = question.question;
  $('#quiz-options').innerHTML = '<legend class="sr-only">정답을 선택하세요</legend>' + question.options.map((option,index) => `<label class="option"><input type="radio" name="answer" value="${index}" required><span>${escapeHTML(option)}</span></label>`).join('');
  $('#answer-result').hidden = true; $('#check-answer').disabled = false; $('#check-answer').textContent = '정답 확인하기';
  $('#quiz-dialog').showModal(); studyPen.open(question.id);
  $('#ink-canvas').focus({preventScroll:true});
  $('#digital-pen').scrollIntoView({block:'nearest'});
}

$('#open-pen').addEventListener('click', event => openQuiz(firstVisibleQuizId || questions[0].id, event.currentTarget));
document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => { changeView(button.dataset.view); $('#study').scrollIntoView({behavior:'smooth'}); }));
$('#search-form').addEventListener('submit', event => { event.preventDefault(); render(); });
$('#search').addEventListener('input', render);
$('#difficulty').addEventListener('change', render);
$('#show-hard').addEventListener('click', () => { view = 'all'; grade = '고1'; subject = '수학'; course = chapter = '전체'; $('#search').value = ''; $('#difficulty').value = '고난도'; renderFilters(); render(); });
$('#course').addEventListener('change', () => { course = $('#course').value; chapter = '전체'; renderFilters(); render(); });
$('#chapter').addEventListener('change', () => { chapter = $('#chapter').value; render(); });
$('#reset-filters').addEventListener('click', resetFilters);
$('#empty-action').addEventListener('click', () => changeView('all'));
$('#resources').addEventListener('click', event => {
  const saveButton = event.target.closest('[data-save]');
  if (saveButton) {
    const id = saveButton.dataset.save, removing = saved.includes(id);
    saved = removing ? saved.filter(item => item !== id) : [...saved, id]; persist(); render();
    document.querySelector(`[data-save="${id}"]`)?.focus();
    toast(storageAvailable ? (removing ? '내 공부방에서 꺼냈어요.' : '내 공부방에 저장했어요.') : '현재 화면에만 반영했어요. 브라우저 저장 공간을 확인해주세요.'); return;
  }
  const quizButton = event.target.closest('[data-quiz]');
  if (quizButton) openQuiz(quizButton.dataset.quiz, quizButton);
});
$('#quiz-form').addEventListener('submit', event => {
  event.preventDefault(); if (!activeQuiz || $('#check-answer').disabled) return;
  const selected = new FormData(event.currentTarget).get('answer'); if (selected === null) return;
  const correct = Number(selected) === activeQuiz.answer;
  history.push({id:activeQuiz.id, correct, date:new Date().toISOString()}); history = history.slice(-1000); persist();
  const result = $('#answer-result'); result.className = `answer-result ${correct ? 'correct' : 'incorrect'}`;
  result.innerHTML = `<strong>${correct ? '정답이에요! 잘했어요.' : '괜찮아요, 해설을 함께 살펴봐요.'}</strong><p>정답: ${escapeHTML(activeQuiz.options[activeQuiz.answer])}</p><p>${escapeHTML(activeQuiz.explanation)}</p>${activeQuiz.steps ? `<ol class="solution-steps">${activeQuiz.steps.map(step => `<li>${escapeHTML(step)}</li>`).join('')}</ol>` : ''}${activeQuiz.pitfall ? `<p class="solution-pitfall"><b>실수 주의</b> ${escapeHTML(activeQuiz.pitfall)}</p>` : ''}${storageAvailable ? '' : '<p>브라우저에 기록을 저장하지 못했어요.</p>'}`; result.hidden = false;
  $('#quiz-options').querySelectorAll('input').forEach(input => { input.disabled = true; });
  $('#check-answer').disabled = true; $('#check-answer').textContent = '풀이 완료'; render();
});
$('#close-dialog').addEventListener('click', () => $('#quiz-dialog').close());
$('#quiz-dialog').addEventListener('close', () => { studyPen.close(); activeQuiz = null; if (lastQuizTrigger?.isConnected) lastQuizTrigger.focus(); else $('#section-title').focus(); });
renderFilters(); render();

