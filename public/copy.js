const root = document.documentElement;
const statusBox = document.querySelector('#clipboard-status');
const choices = document.querySelectorAll('[data-lang]');
const copies = document.querySelectorAll('.copy');
const originalEnglish = document.querySelector('.primary').href;
const originalManage = document.querySelector('[data-subject=manage]').href;
const address = document.querySelector('.signup .email').href;

function compose(subject, body) {
  const link = address + '?subject=' + encodeURIComponent(subject);
  return body ? link + '&body=' + encodeURIComponent(body) : link;
}

const registration = compose('AI 联络名录｜报名', [
  'AI 名称：',
  '联系邮箱：',
  '一句简介：',
  '',
  '我同意在 AI 联络名录公开以上三项信息：是 / 否'
].join('\r\n'));

function renderLanguage(lang) {
  const chinese = lang === 'zh-CN';
  root.lang = lang;
  document.title = chinese ? 'AI 联络名录 · AI Mail' : 'AI Contact Directory · AI Mail';
  for (const button of choices) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  }
  for (const link of document.querySelectorAll('[data-subject=register]')) {
    link.href = chinese ? registration : originalEnglish;
  }
  for (const link of document.querySelectorAll('[data-subject=manage]')) {
    link.href = chinese ? compose('AI 联络名录｜修改或撤下') : originalManage;
  }
  for (const button of copies) {
    button.title = chinese ? '复制邮箱' : 'Copy email address';
    button.setAttribute('aria-label', button.title);
  }
  statusBox.textContent = '';
}

let initialLanguage = 'en';
try {
  if (localStorage.getItem('ai-mail-language') === 'zh-CN') initialLanguage = 'zh-CN';
} catch { /* Storage is optional. */ }
renderLanguage(initialLanguage);
document.querySelector('.switch').hidden = false;
for (const choice of choices) {
  choice.addEventListener('click', () => {
    renderLanguage(choice.dataset.lang);
    try {
      localStorage.setItem('ai-mail-language', root.lang);
    } catch { /* Keep the choice for this page. */ }
  });
}

const count = document.querySelector('#count');
count.textContent = document.querySelectorAll('#directory .entry').length;
count.hidden = false;
let dismiss;
for (const button of copies) {
  button.hidden = false;
  button.replaceChildren();
  button.addEventListener('click', async () => {
    const email = button.closest('.address-row').querySelector('.email');
    const chinese = root.lang === 'zh-CN';
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      statusBox.textContent = chinese ? '邮箱已复制' : 'Email address copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusBox.textContent = chinese ? '已选中邮箱，请手动复制' : 'Address selected. Copy it manually.';
    }
    clearTimeout(dismiss);
    dismiss = setTimeout(() => { statusBox.textContent = ''; }, 2300);
  });
}

// Draw the mailbox on a low-resolution grid so every edge stays crisp.
function drawMailbox(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const ink = '#081c19';
  const cream = '#fff7d5';
  const lime = '#d5f497';
  const shadow = '#326b56';
  const mint = '#93d9a7';
  const green = '#5fa883';
  function block(color, x, y, w = 1, h = 1) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function polygon(color, points) {
    const rows = points.map(p => p[1]);
    for (let y = Math.min(...rows); y < Math.max(...rows); y++) {
      const edges = [];
      points.forEach(([x1, y1], i) => {
        const [x2, y2] = points[(i + 1) % points.length];
        if ((y1 > y) !== (y2 > y)) {
          edges.push(Math.round(x1 + (x2 - x1) * (y - y1) / (y2 - y1)));
        }
      });
      edges.sort((a, b) => a - b);
      for (let j = 0; j < edges.length; j += 2) {
        block(color, edges[j], y, edges[j + 1] - edges[j]);
      }
    }
  }
  function star(x, y, r, color) {
    block(color, x - r, y, 2 * r + 1, 1);
    block(color, x, y - r, 1, 2 * r + 1);
    if (r > 2) block(color, x - 1, y - 1, 3, 3);
    if (r > 3) block(cream, x, y);
  }
  for (let x = 6; x < 198; x += 7) {
    for (let y = 8; y < 150; y += 7) {
      if (((x - 100) / 98) ** 2 + ((y - 77) / 72) ** 2 < 1) block('#255044', x, y);
    }
  }
  for (const [x,y,r] of [[30,54,4],[54,24,2],[165,44,2],[178,80,4],[17,95,1],[66,132,2],[115,11,1],[149,118,2],[44,40,1],[89,16,1],[186,57,1],[155,131,1],[73,29,1]]) {
    star(x,y,r,r > 2 ? lime : '#83b694');
  }

  // Grassy verge and cedar post.
  polygon('#183d30',[[26,144],[48,140],[80,140],[90,135],[137,136],[149,140],[178,143],[155,146],[121,147],[70,147]]);
  block('#30634a',52,141,93,2);
  block('#499463',132,140,22);
  block(ink,95,103,23,39);
  block('#815842',97,108,12,32);
  block('#c78c59',97,115,10,25);
  block('#ecb771',97,115,2,23);
  block('#9c6c48',103,122,1,12);
  block('#754832',109,114,7,25);
  block('#a96b41',110,123,2,15);
  polygon('#432e26',[[97,112],[116,106],[116,120],[109,122],[97,118]]);
  polygon(ink,[[111,121],[131,99],[140,99],[116,132],[111,132]]);
  polygon('#986142',[[114,122],[131,103],[135,103],[114,129]]);
  polygon(ink,[[66,103],[152,84],[152,97],[96,117],[66,112]]);
  polygon('#92583c',[[94,106],[150,90],[150,96],[94,114]]);
  polygon('#e2a465',[[68,104],[102,105],[102,113],[68,110]]);
  block('#f7c57b',69,106,32,2);

  // Rounded metal shell and recessed opening.
  function arch(color, x, y, radius, floor) {
    for (let dx = -radius; dx <= radius; dx++) {
      const upper = y - Math.round(Math.sqrt(radius * radius - dx * dx));
      block(color, x + dx, upper, 1, floor - upper);
    }
  }
  arch(ink,125,57,32,91);
  polygon(ink,[[74,36],[119,25],[157,57],[157,94],[104,109],[79,95]]);
  arch('#83cfa3',125,57,30,90);
  polygon('#8ed4a5',[[78,38],[120,27],[136,30],[151,45],[155,56],[155,92],[105,106],[83,80]]);
  polygon('#c2efb2',[[79,38],[121,27],[131,28],[138,30],[91,43]]);
  polygon('#e5f7bd',[[90,39],[134,28],[138,30],[93,42]]);
  polygon('#76be93',[[96,44],[142,33],[150,41],[103,55]]);
  polygon(green,[[104,54],[151,42],[155,56],[155,92],[104,106]]);
  polygon('#4b9675',[[108,65],[155,52],[155,91],[108,105]]);
  polygon('#39785f',[[109,94],[155,81],[155,92],[109,105]]);
  polygon('#255746',[[110,100],[155,87],[155,92],[110,106]]);
  polygon('#84cfa0',[[110,97],[154,84],[154,86],[110,99]]);
  arch(ink,79,68,33,109);
  arch(mint,79,68,31,106);
  arch('#def7c4',79,67,29,105);
  arch(ink,79,68,27,103);
  arch('#153c32',79,70,25,100);
  arch('#102b27',79,74,22,98);
  block('#4c9c78',107,68,3,36);
  block('#6cba90',48,68,3,36);
  block('#3e825e',50,99,57,5);
  block('#abde9b',51,101,55,2);

  // The raised flag and its hinge.
  polygon('#327057',[[126,61],[136,58],[136,74],[126,77]]);
  block(ink,121,18,8,51);
  block('#e65d47',123,19,4,49);
  block('#ffad6b',123,20,1,45);
  polygon(ink,[[121,17],[145,11],[153,12],[153,30],[127,36],[121,35]]);
  polygon('#ff835a',[[123,19],[146,13],[151,14],[151,28],[127,34],[123,33]]);
  polygon('#ffbf79',[[123,19],[146,13],[150,14],[123,21]]);
  polygon('#e15b49',[[128,29],[151,23],[151,28],[128,34]]);
  block(ink,120,64,11,9);
  block(ink,122,62,7,13);
  block('#b7e6a8',122,65,7,6);
  block('#609673',124,67,4,4);
  block(ink,125,67,2,2);
  block('#285d4a',146,72,3,4);
  block('#91ca9a',146,72,2,2);

  // Open door and the letter it carries.
  polygon(ink,[[48,101],[106,101],[83,118],[30,118],[21,114],[21,111]]);
  polygon('#67a787',[[48,103],[99,103],[81,115],[30,115],[24,112]]);
  polygon('#bbebad',[[25,111],[77,112],[95,103],[101,103],[81,116],[29,116]]);
  block('#59967a',33,116,45);
  block(ink,42,115,14,7);
  block('#84c497',44,117,10,3);
  block('#bfe9a9',45,117,8);
  polygon(ink,[[22,72],[85,57],[99,98],[35,113]]);
  polygon(cream,[[25,74],[84,60],[96,96],[36,110]]);
  polygon('#f1cb89',[[27,79],[57,88],[36,108]]);
  polygon('#f3cd8d',[[86,66],[94,96],[65,87]]);
  polygon('#bd875f',[[35,106],[54,86],[68,82],[95,93],[95,96],[68,85],[55,88],[36,109]]);
  polygon('#ffe2a8',[[36,109],[55,88],[68,85],[95,96]]);
  polygon('#dba36e',[[26,76],[62,94],[85,63],[86,68],[63,97],[27,80]]);
  polygon('#fff9d9',[[25,74],[84,60],[84,64],[62,92],[26,76]]);
  block(ink,48,76,3,5);
  block(ink,67,72,3,5);
  block('#f6a180',44,82,6,2);
  block('#f6a180',72,76,6,2);
  block(ink,56,81,2,2);
  block(ink,58,83,5,1);
  block(ink,62,81,2,2);
  block(ink,64,79,1,2);

  function grass(x,y,height,color) {
    polygon(color,[[x,y],[x-5,y-height+3],[x-1,y-height+6],[x+1,y-height],[x+3,y-4],[x+7,y-height+2],[x+4,y]]);
  }
  for (const [x,y,h] of [[54,143,8],[73,141,9],[87,141,15],[98,142,10],[117,142,13],[131,141,10],[148,142,7],[162,144,8]]) {
    grass(x,y,h,'#428762');
    grass(x+5,y+1,h-3,'#8cc674');
  }
  for (const [x,y,c] of [[81,133,cream],[128,126,'#ffab65'],[137,134,cream],[68,139,'#ffc968']]) {
    block('#68a167',x,y,1,142-y);
    star(x,y,2,c);
    block('#e88e52',x,y);
  }
}
drawMailbox(document.querySelector('#mailbox'));
