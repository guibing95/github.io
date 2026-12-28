const SITE = {
  owner: '阿岚',
  tagline: '把走过的路，写成下次出发前的底气',
  email: 'hello@alan-travels.example',
  cities: 18,
  countries: 3,
  days: 27,
  spend: 13900
};

const PALETTES = [
  { sky: '#f3d8c4', sun: '#e08b5a', far: '#b8705b', near: '#6a4a4b', ground: '#3e5b4f', water: '#d9a98a' },
  { sky: '#cfe6ea', sun: '#f5e3b3', far: '#7ea7ad', near: '#3f7c8a', ground: '#2f6b6b', water: '#9fd0d6' },
  { sky: '#f6e2c8', sun: '#d98b4e', far: '#c7996c', near: '#8c5a48', ground: '#5b6e5c', water: '#e3b98c' },
  { sky: '#dce5f2', sun: '#f2d6a2', far: '#8c9db8', near: '#4f6682', ground: '#375b58', water: '#a9c1d9' },
  { sky: '#f0dcd7', sun: '#e6a37e', far: '#b98b82', near: '#785b5c', ground: '#4b6658', water: '#dfb5a4' }
];

function artSVG(seed = '', variant = 0, caption = '') {
  let h = 0;
  for (const ch of String(seed)) h = (h * 31 + ch.charCodeAt(0)) % 997;
  const p = PALETTES[Math.abs(variant + h) % PALETTES.length];
  const sunX = 110 + (h % 380);
  const sunY = 70 + (h % 45);
  const peak1 = 110 + (h % 70);
  const peak2 = 380 + (h % 90);
  const motif = Math.abs(h + variant) % 3;
  let detail = '';
  if (motif === 0) {
    detail = `<rect x="440" y="212" width="8" height="86" fill="${p.near}"/><rect x="510" y="212" width="8" height="86" fill="${p.near}"/><rect x="426" y="204" width="106" height="10" fill="${p.near}"/><rect x="432" y="228" width="94" height="7" fill="${p.near}"/>`;
  } else if (motif === 1) {
    detail = `<path d="M300 288 L340 288 L330 304 L310 304 Z" fill="${p.near}"/><path d="M320 250 L320 288" stroke="${p.near}" stroke-width="3"/><path d="M322 252 L352 286 L322 286 Z" fill="${p.sky}"/>`;
  } else {
    detail = `<path d="M80 286 L80 246 L120 226 L160 246 L160 286 Z" fill="${p.near}"/><path d="M72 248 L120 220 L168 248" fill="none" stroke="${p.near}" stroke-width="8" stroke-linejoin="round"/>`;
  }
  return `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${caption || '旅行风景插画'}">
    <rect width="640" height="360" fill="${p.sky}"/>
    <circle cx="${sunX}" cy="${sunY}" r="38" fill="${p.sun}"/>
    <path d="M0 250 L${peak1} 130 L280 250 Z" fill="${p.far}"/>
    <path d="M220 250 L${peak2} 112 L640 250 Z" fill="${p.far}" opacity=".85"/>
    <rect x="0" y="246" width="640" height="114" fill="${p.water}"/>
    <path d="M0 300 Q160 272 320 296 T640 288 L640 360 L0 360 Z" fill="${p.ground}"/>
    ${detail}
    <path d="M0 330 Q220 312 420 332 T640 324 L640 360 L0 360 Z" fill="${p.near}" opacity=".35"/>
  </svg>`;
}

const GUIDES = [
  {
    id: 'kyoto',
    title: '京都 · 关西 5 日慢走',
    place: '日本 · 京都',
    region: '海外',
    season: '秋',
    days: 5,
    date: '2025-11-12',
    cost: 6800,
    rating: 4.9,
    tags: ['古都', '徒步', '美食'],
    summary: '避开人潮的清晨路线，把寺庙、鸭川与巷子里的咖啡馆串成五天。',
    cover: 0,
    stay: '四条乌丸一带，地铁直达、晚上吃饭方便，5 晚共 ¥2600',
    transport: '关西机场 HARUKA 直达京都站；市内以地铁 + 步行主，公交只用于岚山',
    daysPlan: [
      { name: 'D1 · 抵达与鸭川黄昏', cost: '¥320', items: ['下午抵达京都站，寄放行李后入住', '傍晚沿鸭川从三条走到五条，看本地人跑步遛狗', '晚餐：先斗町小巷里的汤豆腐'] },
      { name: 'D2 · 东山清晨线', cost: '¥480', items: ['6:40 到清水寺，几乎包场拍照', '顺路二年坂、三年坂、八坂塔', '下午逛南禅寺与哲学之道，途中咖啡馆歇脚'] },
      { name: 'D3 · 岚山与嵯峨野', cost: '¥620', items: ['7:30 抵达竹林小径，避开旅行团', '渡月桥 + 天龙寺庭院', '下午嵯峨野小火车，傍晚回市区吃怀石简餐'] },
      { name: 'D4 · 伏见稻荷与宇治', cost: '¥410', items: ['清晨走千本鸟居到半山腰折返', '电车 20 分钟到宇治，抹茶甜品与平等院', '晚上回锦市场周边小店'] },
      { name: 'D5 · 金阁寺与返程', cost: '¥280', items: ['上午金阁寺 + 龙安寺枯山水', '午后京都站买伴手礼，HARUKA 去机场'] }
    ],
    tips: [
      '热门景点一律赶 7:00 前到，体验差别是两个人流级别。',
      'ICOCA 交通卡便利店就能买，公交单次结算更省心。',
      '红叶季住宿至少提前 2 个月订，四条乌丸比祇园性价比高不少。',
      '寺庙多为现金门票，随身备 1 万日元零钞。'
    ],
    packing: ['护照与签证打印件', 'ICOCA 卡', '轻便步行鞋', '折叠伞', '少量现金'],
    review: '清晨路线是这趟最正确的决定，清水寺和竹林都几乎独享。下次会留出半天给美山町，不再把行程塞满。',
    scores: { 推荐度: 4.9, 性价比: 4.2, 体力强度: 3.6 }
  },
  {
    id: 'dali',
    title: '大理 · 洱海 4 日环湖',
    place: '云南 · 大理',
    region: '国内',
    season: '春',
    days: 4,
    date: '2025-04-03',
    cost: 2600,
    rating: 4.6,
    tags: ['环湖', '慢节奏', '咖啡'],
    summary: '不赶景点，租一辆电动车沿洱海西岸慢慢骑，把时间交给风和云。',
    cover: 1,
    stay: '才村码头附近民宿 3 晚共 ¥960，出门就是生态廊道',
    transport: '大理站打车到古城；环湖以电动车 + 拼车为主，单日骑行 25km 以内',
    daysPlan: [
      { name: 'D1 · 古城与才村', cost: '¥260', items: ['午后到民宿放行李', '龙龛码头看日落与红杉', '晚上古城逛人民路，吃菌汤锅'] },
      { name: 'D2 · 生态廊道骑行', cost: '¥310', items: ['上午沿生态廊道从才村骑到磻溪 S 湾', '中午在喜洲吃破酥粑粑', '下午回廊道看海鸥与云影'] },
      { name: 'D3 · 喜洲与周城', cost: '¥420', items: ['喜洲古镇看白族民居与稻田', '周城体验扎染，带走一块方巾', '傍晚双廊看苍山落日'] },
      { name: 'D4 · 苍山半日与返程', cost: '¥240', items: ['感通索道上苍山走清碧溪', '午后回古城喝咖啡、寄明信片', '下午动车返程'] }
    ],
    tips: [
      '高原紫外线强，防晒霜和墨镜比雨具更重要。',
      '生态廊道禁行机动车，租电动车最舒服，注意电量别跑太远。',
      '喜洲早上人少光线好，稻田拍照建议 9 点前。',
      '民宿选才村或龙龛，比双廊安静且交通方便。'
    ],
    packing: ['防晒霜与帽子', '薄外套（早晚温差大）', '骑行手套', '充电宝', '民族风披肩（拍照可选）'],
    review: '最满意的是没有把苍山、双廊、喜洲全塞进一天。下次想住满一周，什么也不安排，只在廊道读书。',
    scores: { 推荐度: 4.6, 性价比: 4.8, 体力强度: 2.8 }
  },
  {
    id: 'quanzhou',
    title: '泉州 · 世遗古城 2 日入门',
    place: '福建 · 泉州',
    region: '国内',
    season: '冬',
    days: 2,
    date: '2026-01-17',
    cost: 1200,
    rating: 4.7,
    tags: ['世遗', '小吃', '周末'],
    summary: '两天刚好够把古城走透：开元寺、清净寺、关岳庙，加上一路不停的本地小吃。',
    cover: 2,
    stay: '西街附近老城民宿 1 晚 ¥320，步行可达多数古迹',
    transport: '高铁到泉州站，打车 20 分钟进古城；城内步行 + 小白车',
    daysPlan: [
      { name: 'D1 · 古城中轴', cost: '¥260', items: ['上午开元寺看东西塔与檐角', '沿西街吃面线糊、润饼、土笋冻', '下午清净寺、府文庙、天后宫', '晚上关岳庙一带看香火与夜市'] },
      { name: 'D2 · 海丝与海边', cost: '¥220', items: ['上午海外交通史博物馆', '午后去蟳埔村看蚵壳厝与簪花围', '傍晚洛阳桥看海，返程'] }
    ],
    tips: [
      '古城景点集中，穿舒服的鞋比规划路线更重要。',
      '小白车招手即停，老城区短途 2 元，比打车方便。',
      '小吃摊多数下午收摊，想吃的别拖到傍晚。',
      '周末游客增多，开元寺建议开门就去。'
    ],
    packing: ['身份证', '舒适步行鞋', '充电宝', '空胃（真的要一路吃）'],
    review: '性价比最高的一趟，两天花费不到别的城市三天。下次补上崇武古城和惠安，顺便把簪花体验排进上午。',
    scores: { 推荐度: 4.7, 性价比: 5.0, 体力强度: 2.5 }
  }
];

const PLACES = [
  { city: '京都', region: '海外', visits: 1, last: '2025-11', score: 4.9, note: '清晨的寺庙和鸭川，值得为一趟清晨专门飞一次。', guide: 'kyoto' },
  { city: '大理', region: '国内', visits: 2, last: '2025-04', score: 4.6, note: '适合什么都不做，把一天交给洱海的风。', guide: 'dali' },
  { city: '泉州', region: '国内', visits: 1, last: '2026-01', score: 4.7, note: '半天一寺、一步一小吃，周末短途首选。', guide: 'quanzhou' },
  { city: '成都', region: '国内', visits: 3, last: '2024-10', score: 4.8, note: '老茶馆与菜市场，是理解这座城最快的方式。' },
  { city: '青岛', region: '国内', visits: 1, last: '2024-07', score: 4.3, note: '红瓦绿树，海边散步路线比景点更舒服。' },
  { city: '西安', region: '国内', visits: 1, last: '2023-09', score: 4.5, note: '城墙骑行一圈，把历史骑进腿里。' }
];

const TIMELINE = [
  { date: '2026.01', title: '泉州 · 世遗古城 2 日', desc: '开元寺、清净寺、蟳埔村，一路小吃' },
  { date: '2025.11', title: '京都 · 关西 5 日慢走', desc: '红叶季清晨路线，东山与岚山' },
  { date: '2025.04', title: '大理 · 洱海 4 日环湖', desc: '生态廊道骑行，喜洲与苍山' },
  { date: '2024.10', title: '成都 · 慢生活 3 日', desc: '人民公园喝茶、逛菜市场' }
];

const WISHLIST = [
  '新疆 · 北疆秋色（9 月）',
  '中国香港 · 离岛徒步',
  '冰岛 · 环岛自驾（夏季）',
  '景德镇 · 陶瓷与市集',
  '京都 · 美山町茅草屋'
];

const PACKING = {
  documents: [
    { text: '身份证 / 护照与签证', qty: '必备' },
    { text: '车票机票行程单（离线截图）', qty: '必备' },
    { text: '酒店预订单与紧急联系人', qty: '必备' },
    { text: '信用卡与少量现金', qty: '必备' }
  ],
  clothes: [
    { text: '按天气预报准备外套', qty: '1 件' },
    { text: '速干衣物与换洗内衣', qty: '按天数' },
    { text: '舒适步行鞋', qty: '1 双' },
    { text: '帽子与防晒袖套', qty: '晴天' }
  ],
  gear: [
    { text: '充电宝（≤100Wh）', qty: '必备' },
    { text: '数据线与多口充电头', qty: '1 套' },
    { text: '耳机与相机', qty: '可选' },
    { text: '折叠伞 / 雨衣', qty: '看天气' }
  ],
  health: [
    { text: '常备药（肠胃、感冒、创可贴）', qty: '1 小包' },
    { text: '防晒霜与润唇膏', qty: '必备' },
    { text: '保温杯', qty: '可选' }
  ]
};

const GEAR = [
  { name: '20L 轻量双肩包', use: '城市与短途 3 天', score: '4.8', note: '自重轻、能塞进高铁座椅前，最常带' },
  { name: '折叠登山杖', use: '山地与长距离徒步', score: '4.5', note: '下坡省力，收纳后不占空间' },
  { name: '便携烧水杯', use: '长途与冬季', score: '4.2', note: '酒店热水不稳定时很救急' },
  { name: '硬壳行李箱 24 寸', use: '7 天以上', score: '4.6', note: '只在国内长途用，古城石板路慎带' }
];

const BUDGET = [
  { group: '交通', item: '往返大交通', price: 900, qty: 1 },
  { group: '交通', item: '市内交通 / 租车', price: 120, qty: 3 },
  { group: '住宿', item: '民宿 / 酒店每晚', price: 320, qty: 3 },
  { group: '餐饮', item: '每日餐饮', price: 150, qty: 4 },
  { group: '门票', item: '景点与体验', price: 180, qty: 2 },
  { group: '其他', item: '咖啡与伴手礼预留', price: 200, qty: 1 }
];

function storeGet(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch (e) { return fallback; }
}
function storeSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}
function toast(msg) {
  let el = document.querySelector('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('show'), 1800);
}

function initCommon() {
  const saved = storeGet('travel-theme', 'light');
  document.documentElement.setAttribute('data-theme', saved);
  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.setAttribute('aria-label', '切换深色模式');
    toggle.innerHTML = saved === 'dark'
      ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
      : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    toggle.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      storeSet('travel-theme', next);
      initCommonThemeIcon(next);
    });
  }
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  document.addEventListener('click', e => {
    const lb = e.target.closest('[data-lightbox]');
    if (lb) {
      let box = document.getElementById('lightbox');
      if (!box) {
        box = document.createElement('div');
        box.className = 'lightbox';
        box.innerHTML = '<div class="lightbox-inner"><div class="lb-art"></div><div class="lightbox-caption"></div></div>';
        document.body.appendChild(box);
        box.addEventListener('click', () => box.classList.remove('open'));
      }
      box.querySelector('.lb-art').innerHTML = artSVG(lb.dataset.seed, Number(lb.dataset.variant || 0), lb.dataset.caption || '');
      box.querySelector('.lightbox-caption').textContent = lb.dataset.caption || '';
      box.classList.add('open');
      return;
    }
    const copy = e.target.closest('[data-copy-email]');
    if (copy) {
      const text = copy.dataset.copyEmail;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => toast('邮箱已复制：' + text)).catch(() => toast('邮箱：' + text));
      } else { toast('邮箱：' + text); }
    }
  });

  document.addEventListener('change', e => {
    const input = e.target.closest('[data-check-group]');
    if (!input) return;
    const group = input.dataset.checkGroup;
    const key = 'travel-check:' + group;
    const state = storeGet(key, {});
    state[input.value] = input.checked;
    storeSet(key, state);
    input.closest('.check-item').classList.toggle('done', input.checked);
  });
  document.querySelectorAll('[data-check-group]').forEach(input => {
    const state = storeGet('travel-check:' + input.dataset.checkGroup, {});
    if (state[input.value]) {
      input.checked = true;
      input.closest('.check-item').classList.add('done');
    }
  });
}

function initCommonThemeIcon(theme) {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;
  toggle.innerHTML = theme === 'dark'
    ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
    : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
}

function guideCardHTML(g, selected = false) {
  return `<article class="card guide-card ${selected ? 'selected' : ''}" data-guide-id="${g.id}">
    <div class="cover">${artSVG(g.id, g.cover, g.title)}<span class="cover-badge">${g.region} · ${g.season}</span></div>
    <div class="guide-body">
      <div class="meta"><span>${g.place}</span><span>${g.days} 天</span><span>${g.date}</span></div>
      <div class="guide-title">${g.title}</div>
      <p class="guide-desc">${g.summary}</p>
      <div class="guide-foot"><span class="rating">★ ${g.rating.toFixed(1)}</span><span>人均 ¥${g.cost.toLocaleString()}</span></div>
    </div>
  </article>`;
}

function guideDetailHTML(g) {
  const gallery = [0, 1, 2].map(i => `<div class="gallery-item" data-lightbox="1" data-seed="${g.id}-g${i}" data-variant="${(g.cover + i + 1) % PALETTES.length}" data-caption="${g.title} · 影像 ${i + 1}">${artSVG(g.id + '-g' + i, g.cover + i + 1, g.title + ' 影像 ' + (i + 1))}</div>`).join('');
  const days = g.daysPlan.map(d => `<div class="day"><div class="day-top"><span class="day-name">${d.name}</span><span class="day-cost">约 ${d.cost}</span></div><ul>${d.items.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('');
  const scores = Object.entries(g.scores).map(([k, v]) => `<span><strong>${v.toFixed(1)}</strong> ${k}</span>`).join('');
  return `<section class="card detail" id="guide-detail">
    <div class="detail-head">
      <div><div class="meta" style="margin-bottom:6px">${g.tags.map(t => `<span class="tag accent">${t}</span>`).join(' ')}</div><h2>${g.title}</h2><p style="margin:6px 0 0;color:var(--ink-2);font-size:13px">${g.summary}</p></div>
      <div class="detail-kpis"><span><strong>${g.days} 天</strong>行程</span><span><strong>¥${g.cost.toLocaleString()}</strong>人均</span><span><strong>★ ${g.rating.toFixed(1)}</strong>推荐度</span></div>
    </div>
    <div class="detail-grid">
      <div>
        <h3 class="subhead">每日行程</h3>
        <div class="day-list">${days}</div>
        <h3 class="subhead">复盘 · 下次会怎么改</h3>
        <div class="quote">${g.review}</div>
        <h3 class="subhead">影像记录</h3>
        <div class="gallery">${gallery}</div>
      </div>
      <aside>
        <h3 class="subhead">吃住与交通</h3>
        <ul class="note-list"><li><strong>住宿：</strong>${g.stay}</li><li><strong>交通：</strong>${g.transport}</li></ul>
        <h3 class="subhead">避坑与贴士</h3>
        <ul class="note-list">${g.tips.map(t => `<li>${t}</li>`).join('')}</ul>
        <h3 class="subhead">行前清单</h3>
        <ul class="note-list">${g.packing.map(t => `<li>${t}</li>`).join('')}</ul>
        <h3 class="subhead">这趟的评分</h3>
        <div class="detail-kpis">${scores}</div>
      </aside>
    </div>
  </section>`;
}

function renderChecklist(container, items, group) {
  container.innerHTML = items.map(item => `<label class="check-item">
    <input type="checkbox" data-check-group="${group}" value="${item.text}"><span>${item.text}</span><span class="qty">${item.qty}</span>
  </label>`).join('');
  const state = storeGet('travel-check:' + group, {});
  container.querySelectorAll('[data-check-group]').forEach(input => {
    if (state[input.value]) { input.checked = true; input.closest('.check-item').classList.add('done'); }
  });
}

function initIndex() {
  document.getElementById('stat-cities').innerHTML = SITE.cities + '<small> 座</small>';
  document.getElementById('stat-guides').innerHTML = GUIDES.length + '<small> 篇</small>';
  document.getElementById('stat-days').innerHTML = SITE.days + '<small> 天</small>';
  document.getElementById('stat-spend').innerHTML = '¥' + SITE.spend.toLocaleString();
  document.getElementById('latest-guides').innerHTML = GUIDES.map(g => guideCardHTML(g)).join('');
  document.querySelectorAll('[data-open-guide]').forEach(btn => {
    btn.addEventListener('click', () => { location.href = 'guides.html#' + btn.dataset.openGuide; });
  });
  document.getElementById('region-overview').innerHTML = PLACES.map(p => `<span class="chip" style="cursor:default">${p.city} <span style="color:var(--ink-3)">★${p.score}</span></span>`).join('');
}

function initPlaces() {
  const grid = document.getElementById('city-grid');
  const chips = document.querySelectorAll('[data-region]');
  let region = '全部';
  function draw() {
    const list = PLACES.filter(p => region === '全部' || p.region === region);
    grid.innerHTML = list.map(p => `<article class="card city-card">
      <div class="city-top"><span class="city-name">${p.city}</span><span class="rating">★ ${p.score.toFixed(1)}</span></div>
      <div class="city-sub">${p.region} · 到访 ${p.visits} 次 · 最近 ${p.last}</div>
      <p class="city-note">${p.note}</p>
      ${p.guide ? `<a class="link-more" href="guides.html#${p.guide}">查看攻略 →</a>` : '<span class="tag">待补攻略</span>'}
    </article>`).join('');
  }
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.classList.remove('active'));
    c.classList.add('active'); region = c.dataset.region; draw();
  }));
  draw();
  document.getElementById('trip-timeline').innerHTML = TIMELINE.map(t => `<div class="tl-item"><div class="tl-date">${t.date}</div><div class="tl-title">${t.title}</div><div class="tl-desc">${t.desc}</div></div>`).join('');
  renderChecklist(document.getElementById('wishlist'), WISHLIST.map(x => ({ text: x, qty: '想去' })), 'wishlist');
}

function initGuides() {
  const listEl = document.getElementById('guides-list');
  const detailEl = document.getElementById('guide-detail-wrap');
  const searchEl = document.getElementById('guide-search');
  const selectEl = document.getElementById('guide-season');
  let region = '全部';
  let current = location.hash.replace('#', '') || GUIDES[0].id;
  if (!GUIDES.some(g => g.id === current)) current = GUIDES[0].id;

  function draw() {
    const q = (searchEl.value || '').trim().toLowerCase();
    const season = selectEl.value;
    const list = GUIDES.filter(g => {
      if (region !== '全部' && g.region !== region) return false;
      if (season !== '全部' && g.season !== season) return false;
      if (q && !(g.title + g.place + g.summary + g.tags.join('')).toLowerCase().includes(q)) return false;
      return true;
    });
    listEl.innerHTML = list.length ? list.map(g => guideCardHTML(g, g.id === current)).join('') : '<div class="card empty">没有匹配的攻略，试试放宽筛选条件。</div>';
    const active = GUIDES.find(g => g.id === current) || GUIDES[0];
    detailEl.innerHTML = guideDetailHTML(active);
    listEl.querySelectorAll('[data-guide-id]').forEach(card => {
      card.addEventListener('click', () => {
        current = card.dataset.guideId;
        history.replaceState(null, '', '#' + current);
        draw();
        detailEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }
  document.querySelectorAll('[data-region]').forEach(c => c.addEventListener('click', () => {
    document.querySelectorAll('[data-region]').forEach(x => x.classList.remove('active'));
    c.classList.add('active'); region = c.dataset.region; draw();
  }));
  searchEl.addEventListener('input', draw);
  selectEl.addEventListener('change', draw);
  window.addEventListener('hashchange', () => {
    const id = location.hash.replace('#', '');
    if (GUIDES.some(g => g.id === id)) { current = id; draw(); }
  });
  draw();
}

function initPacking() {
  const titles = { documents: '证件与预订', clothes: '衣物与鞋', gear: '电子设备与用品', health: '常备药与防护' };
  Object.entries(PACKING).forEach(([key, items]) => renderChecklist(document.getElementById('check-' + key), items, key));
  document.getElementById('gear-table').innerHTML = GEAR.map(g => `<tr><td><strong>${g.name}</strong></td><td>${g.use}</td><td class="num">★ ${g.score}</td><td>${g.note}</td></tr>`).join('');
  const tbody = document.getElementById('budget-body');
  tbody.innerHTML = BUDGET.map((r, i) => `<tr>
    <td>${r.group}</td><td>${r.item}</td><td class="num">¥<input class="input" style="width:88px;padding:4px 8px;text-align:right" type="number" min="0" data-b-price="${i}" value="${r.price}"></td>
    <td class="num"><input class="input" style="width:64px;padding:4px 8px;text-align:right" type="number" min="0" data-b-qty="${i}" value="${r.qty}"></td>
    <td class="num" data-b-sum="${i}">¥${(r.price * r.qty).toLocaleString()}</td>
  </tr>`).join('');
  function calc() {
    let total = 0;
    BUDGET.forEach((r, i) => {
      const price = Number(document.querySelector(`[data-b-price="${i}"]`).value) || 0;
      const qty = Number(document.querySelector(`[data-b-qty="${i}"]`).value) || 0;
      total += price * qty;
      document.querySelector(`[data-b-sum="${i}"]`).textContent = '¥' + (price * qty).toLocaleString();
    });
    document.getElementById('budget-total').textContent = '¥' + total.toLocaleString();
  }
  tbody.addEventListener('input', calc);
  calc();
}

document.addEventListener('DOMContentLoaded', () => {
  initCommon();
  const page = location.pathname.split('/').pop() || 'index.html';
  if (page === 'index.html' && document.getElementById('latest-guides')) initIndex();
  if (page === 'places.html' && document.getElementById('city-grid')) initPlaces();
  if (page === 'guides.html' && document.getElementById('guides-list')) initGuides();
  if (page === 'packing.html' && document.getElementById('budget-body')) initPacking();
});
