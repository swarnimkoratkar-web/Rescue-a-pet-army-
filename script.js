const STORAGE_KEY = 'rpa_command_center_v4';

const DEFAULT_DATA = {
  days: [
    {
      id: 'd1', day: 'Day 1',
      title: 'Underrated Roblox Pet Game? (Guess The Name)',
      style: 'Gameplay',
      platform: 'Instagram Reels + YT Shorts',
      refUrl: 'https://www.youtube.com/shorts/jwdpfXotCF8',
      refLabel: 'Partner Ref #1 (Gameplay)',
      hook: '0.0s: Break a glowing rock in Volcanic Highlands — caption: "Have you played this UNDERRATED Roblox pet game? (Guess the name)"',
      audio: 'Fast crisp rock-break SFX + trending background beat (13–15s total)',
      tasks: [
        { id: 't1', text: 'Record 13–15s vertical raw gameplay breaking obstacles & rescuing a rare pet', done: false },
        { id: 't2', text: 'Add 0-second top hook text + fast 2-second cuts', done: false },
        { id: 't3', text: 'Post on IG Reels + YT Shorts & pin "Rescue a Pet Army" comment', done: false }
      ]
    },
    {
      id: 'd2', day: 'Day 2',
      title: 'Throw Food For Animals (29s Satisfying Loop)',
      style: 'Animation',
      platform: 'Instagram Reels + YT Shorts',
      refUrl: 'https://www.youtube.com/shorts/wV5Qjc370Mg',
      refLabel: 'Partner Ref #2 (Animation)',
      hook: '0.0s: Toss food toward a blocked rock -> shy pet peeks twice -> greedy pet snatches it -> joins your pet army.',
      audio: 'High-energy viral rhythm track synced to every throw & pet pop-out (25–29s)',
      tasks: [
        { id: 't4', text: 'Animate 3 stud-style pet reactions (shy, greedy, grumpy) in Roblox Studio', done: false },
        { id: 't5', text: 'Sync animation beats to audio with seamless end-to-start loop', done: false },
        { id: 't6', text: 'Post on IG Reels + YT Shorts & enter retention values after 24h', done: false }
      ]
    },
    {
      id: 'd3', day: 'Day 3',
      title: 'Unlocked the RAREST Legendary Variant! (Voice Hype)',
      style: 'Sound (MAIN) + Gameplay',
      platform: 'YouTube Shorts + IG Reels',
      refUrl: 'https://www.youtube.com/shorts/ehezYGo6SDk',
      refLabel: 'Partner Ref #3 (Sound MAIN + Gameplay)',
      hook: '0.0s Voiceover: "FINALLY mil gaya rarest 1-in-228 Legendary variant!" while showing the glowing pet in hand.',
      audio: 'MAIN FOCUS: High-energy Hindi/English reaction voice + loud drop chime SFX',
      tasks: [
        { id: 't7', text: 'Record excited genuine voiceover reacting to a glowing Legendary variant', done: false },
        { id: 't8', text: 'Cut directly to depositing in sanctuary & showing +Income/s jump', done: false },
        { id: 't9', text: 'Add bold animated captions for mute scrollers & post', done: false }
      ]
    },
    {
      id: 'd4', day: 'Day 4',
      title: 'In This World, Nobody Rescued the Weakest Pet...',
      style: 'Story + Sound + Animation',
      platform: 'YouTube Shorts + IG Reels',
      refUrl: 'https://www.youtube.com/shorts/GyWVIAIqRYI',
      refLabel: 'Partner Ref #4 (Story + Sound + Animation)',
      hook: '0.0s: "In this world, players only break Legendary rocks... so nobody ever rescued the tiny Jungle pet."',
      audio: 'Clear story voiceover + emotional cinematic soundtrack with twist drop at 35s',
      tasks: [
        { id: 't10', text: 'Write tight 40–48s twist script ending with the ignored pet saving the sanctuary', done: false },
        { id: 't11', text: 'Record Roblox Studio scenes across Jungle & Lost Atlantis (2s cuts)', done: false },
        { id: 't12', text: 'Layer narration + music swell & post on Shorts + Reels', done: false }
      ]
    },
    {
      id: 'd5', day: 'Day 5',
      title: '5-Player Rare Spawn Alert 1-Second Clutch!',
      style: 'Clutch Gameplay',
      platform: 'Instagram Reels + YT Shorts',
      refUrl: 'https://www.youtube.com/shorts/dVmfYObfHP8',
      refLabel: 'Partner Ref #5 (Gameplay Clutch)',
      hook: '0.0s: Rare Spawn Alert flashes — 4 players race to the obstacle, you clutch the break at 1 second left.',
      audio: 'Zero-fluff punchy bass drop + slow-mo impact sound on the clutch steal (15–22s)',
      tasks: [
        { id: 't13', text: 'Record chaotic 5-player server race toward a dynamic rare spawn', done: false },
        { id: 't14', text: 'Add quick zoom + impact frame on the last-second rescue', done: false },
        { id: 't15', text: 'Cut immediately after the clutch grab for instant replays & post', done: false }
      ]
    },
    {
      id: 'd6', day: 'Day 6',
      title: 'Noob to Pro Sanctuary in 20s (0 Robux SFX)',
      style: 'Sound (MAIN) + Gameplay',
      platform: 'Instagram Reels + YT Shorts',
      refUrl: 'https://www.youtube.com/shorts/ehezYGo6SDk',
      refLabel: 'Combo Ref #3 + #5 (Sound + Fast Gameplay)',
      hook: '0.0s: Starter Jungle pet (+5/s) -> Workout Pad grind -> tapping EquipBest for a full Lost Atlantis army.',
      audio: 'Escalating click/upgrade SFX + hyped voice progression markers',
      tasks: [
        { id: 't16', text: 'Capture 1-second progression clips across all 5 regions', done: false },
        { id: 't17', text: 'Sync SFX hits to every workout pad upgrade & EquipBest click', done: false },
        { id: 't18', text: 'Post & ask viewers to comment their highest Income/s', done: false }
      ]
    },
    {
      id: 'd7', day: 'Day 7',
      title: 'Winner Style Rematch + Comment-to-Add Pet Poll',
      style: 'Gameplay',
      platform: 'Instagram Reels + YT Shorts',
      refUrl: 'https://www.youtube.com/shorts/jwdpfXotCF8',
      refLabel: 'Scale Top Style from Compare Tab',
      hook: '0.0s: Use the #1 winning style from Days 1–6 + on-screen poll: "Adding top-voted pet tomorrow — A or B?"',
      audio: 'Reuse the highest-performing audio format from Days 1–6',
      tasks: [
        { id: 't19', text: 'Open Compare tab to pick the #1 style by 3s Attention & Score', done: false },
        { id: 't20', text: 'Produce sequel reel in that winning style showing 2 new pet ideas', done: false },
        { id: 't21', text: 'Reply to first 15 comments within 1 hour & log final Day 7 metrics', done: false }
      ]
    }
  ],
  reels: [], // Intentionally empty — post & enter your real values
  refs: [
    {
      id: 'ref1', tag: 'Gameplay',
      title: 'Have You Played This UNDERRATED Roblox Game? (13s)',
      url: 'https://www.youtube.com/shorts/jwdpfXotCF8',
      idea: 'Fast Volcanic Highlands rock-breaking clip asking viewers to guess the game name in comments.'
    },
    {
      id: 'ref2', tag: 'Animation',
      title: 'Throw Food For Animals 29s #roblox #animation',
      url: 'https://www.youtube.com/shorts/wV5Qjc370Mg',
      idea: 'Animate throwing treats toward obstacles so shy, greedy, and grumpy stud-style pets pop out on beat.'
    },
    {
      id: 'ref3', tag: 'Sound (MAIN) + Gameplay',
      title: 'I Unlocked the RAREST KITSUNE in Steal an Egg! (55s)',
      url: 'https://www.youtube.com/shorts/ehezYGo6SDk',
      idea: 'High-energy Hindi/English voiceover reacting to a glowing Legendary variant drop + sanctuary deposit.'
    },
    {
      id: 'ref4', tag: 'Story + Sound + Animation',
      title: "In This World, Mirrors Showed People's Happiest Moment (51s)",
      url: 'https://www.youtube.com/shorts/GyWVIAIqRYI',
      idea: '45s "In this world..." twist story where an ignored Common Jungle pet saves the entire sanctuary.'
    },
    {
      id: 'ref5', tag: 'Clutch Gameplay',
      title: '😨 roblox clutch (22s)',
      url: 'https://www.youtube.com/shorts/dVmfYObfHP8',
      idea: '5-player lobby sprint toward a rare spawn alert with a last-millisecond obstacle break steal.'
    }
  ],
  competitors: [
    { id: 'c5', name: 'Rescue a Pet Army', isMyGame: true, placeId: '', universeId: '', currentOnline: null, visits: null, lastFetched: '', history: {}, visitHistory: {} },
    { id: 'c1', name: 'Steal An Egg', placeId: '107778070777162', universeId: '10563114921', currentOnline: null, visits: null, lastFetched: '', history: {}, visitHistory: {} },
    { id: 'c2', name: 'Snipe For Animals', placeId: '134649509355224', universeId: '10776692342', currentOnline: null, visits: null, lastFetched: '', history: {}, visitHistory: {} },
    { id: 'c3', name: 'Throw Food For Animals', placeId: '120219252362013', universeId: '', currentOnline: null, visits: null, lastFetched: '', history: {}, visitHistory: {} },
    { id: 'c4', name: 'Throw An Egg Into Space', placeId: '128516664027669', universeId: '', currentOnline: null, visits: null, lastFetched: '', history: {}, visitHistory: {} }
  ],
  lastAutoFetchDate: ''
};

let state = loadState();
let activeDayId = state.days[0]?.id || null;
let platformFilter = 'all';
let conceptCollapsedMobile = true;
let toastTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        days: Array.isArray(p.days) && p.days.length ? p.days : JSON.parse(JSON.stringify(DEFAULT_DATA.days)),
        reels: Array.isArray(p.reels) ? p.reels : [],
        refs: Array.isArray(p.refs) ? p.refs : JSON.parse(JSON.stringify(DEFAULT_DATA.refs)),
        competitors: Array.isArray(p.competitors) ? p.competitors : JSON.parse(JSON.stringify(DEFAULT_DATA.competitors)),
        lastAutoFetchDate: p.lastAutoFetchDate || ''
      };
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
}

function fmt(n) {
  return n === null || n === undefined || n === '' ? '—' : Number(n).toLocaleString();
}

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, m => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[m]));
}

/* ---------------- INTERFACE MODE & TABS ---------------- */
function setMode(mode) {
  document.body.classList.remove('pc-mode', 'mobile-mode');
  document.body.classList.add(mode === 'mobile' ? 'mobile-mode' : 'pc-mode');
  document.getElementById('btnPcMode').classList.toggle('active', mode === 'pc');
  document.getElementById('btnMobileMode').classList.toggle('active', mode === 'mobile');
  renderActiveDayPanel();
}

function switchTab(tab) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  if (tab === 'compare') populateCompareSelects();
}

/* ---------------- KPI OVERVIEW ---------------- */
function renderKPIs() {
  const allTasks = state.days.flatMap(d => d.tasks);
  const doneTasks = allTasks.filter(t => t.done).length;
  const pctTasks = allTasks.length ? Math.round((doneTasks / allTasks.length) * 100) : 0;

  const totalViews = state.reels.reduce((s, r) => s + (Number(r.views) || 0), 0);
  const total3s = state.reels.reduce((s, r) => s + Math.min(r.views || 0, r.retained3s || 0), 0);
  const avg3sPct = totalViews ? ((total3s / totalViews) * 100).toFixed(1) : '0.0';
  const totalDrop = totalViews - total3s;

  const myGame = state.competitors.find(c => c.isMyGame) || state.competitors.find(c => c.name.toLowerCase().includes('rescue a pet army'));
  const prevVisits = myGame ? getLastDayEntry(myGame.visitHistory, todayStr()) : null;
  const visitGain = (myGame && myGame.visits !== null && prevVisits) ? (myGame.visits - prevVisits.count) : null;

  document.getElementById('navTaskBadge').textContent = pctTasks + '%';
  document.getElementById('navReelBadge').textContent = state.reels.length;
  document.getElementById('navCompBadge').textContent = state.competitors.length;
  document.getElementById('navRefBadge').textContent = state.refs.length;

  document.getElementById('kpiGrid').innerHTML = `
    <div class="card" style="border-color:var(--accent)">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
        <div class="kpi-label" style="color:var(--accent)">My Game Visits</div>
        <button class="btn btn-sm" style="padding:2px 7px;min-height:24px" onclick="${myGame ? `editCompetitor('${myGame.id}')` : 'openCompModal()'}">Edit</button>
      </div>
      <div class="kpi-val" style="color:var(--accent)">${myGame ? fmt(myGame.visits) : '—'}</div>
      <div class="kpi-sub">
        ${visitGain !== null
          ? `<span style="color:var(--green)">${visitGain >= 0 ? '+' : ''}${fmt(visitGain)} vs last day</span>`
          : (myGame && myGame.placeId ? 'Tap Fetch Live' : 'Set Place ID')}
      </div>
    </div>
    <div class="card">
      <div class="kpi-label">7-Day Missions</div>
      <div class="kpi-val">${pctTasks}%</div>
      <div class="kpi-sub">${doneTasks} / ${allTasks.length} tasks</div>
    </div>
    <div class="card">
      <div class="kpi-label">Tracked Views</div>
      <div class="kpi-val">${fmt(totalViews)}</div>
      <div class="kpi-sub">${state.reels.length} posted</div>
    </div>
    <div class="card">
      <div class="kpi-label">Avg 3s Hold</div>
      <div class="kpi-val">${totalViews ? avg3sPct + '%' : '—'}</div>
      <div class="kpi-sub">${fmt(total3s)} stayed</div>
    </div>
    <div class="card">
      <div class="kpi-label">3s Drop-Offs</div>
      <div class="kpi-val" style="color:${totalDrop ? 'var(--red)' : 'var(--text)'}">${fmt(totalDrop)}</div>
      <div class="kpi-sub">${totalViews ? (100 - avg3sPct).toFixed(1) + '% swiped' : 'No stats yet'}</div>
    </div>
  `;
}

/* ---------------- DEDICATED PER-DAY MISSION PANELS ---------------- */
function renderDayTabs() {
  if (!state.days.some(d => d.id === activeDayId)) activeDayId = state.days[0]?.id || null;
  document.getElementById('dayTabs').innerHTML = state.days.map(d => {
    const total = d.tasks.length;
    const done = d.tasks.filter(t => t.done).length;
    const logged = state.reels.some(r => r.dayId === d.id);
    const dotClass = logged || (total > 0 && done === total) ? 'done' : (done > 0 ? 'progress' : '');
    return `
      <button class="day-tab ${d.id === activeDayId ? 'active' : ''}" onclick="selectDay('${d.id}')">
        <span class="dot ${dotClass}"></span>
        <span>${escapeHtml(d.day)}</span>
      </button>
    `;
  }).join('');
}

function selectDay(id) {
  activeDayId = id;
  renderDayTabs();
  renderActiveDayPanel();
}

function toggleConceptMobile() {
  conceptCollapsedMobile = !conceptCollapsedMobile;
  renderActiveDayPanel();
}

function renderActiveDayPanel() {
  const container = document.getElementById('activeDayPanel');
  const idx = state.days.findIndex(d => d.id === activeDayId);
  if (idx < 0) {
    container.innerHTML = `<div class="empty-state">No days found. Tap <strong>+ Day</strong>.</div>`;
    return;
  }

  const d = state.days[idx];
  const total = d.tasks.length;
  const done = d.tasks.filter(t => t.done).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const loggedReels = state.reels.filter(r => r.dayId === d.id);

  container.innerHTML = `
    <div class="day-workspace">
      <div class="day-banner">
        <div class="toolbar">
          <span class="day-number-pill">${escapeHtml(d.day)}</span>
          <span class="pill">${escapeHtml(d.style || 'Style')}</span>
          ${loggedReels.length ? `<span class="pill pill-scale">✓ ${loggedReels.length} Logged</span>` : `<span class="pill pill-pace">Not Posted</span>`}
        </div>
        <div class="toolbar">
          <button class="btn btn-success btn-sm" onclick="logReelFromDay('${d.id}')">+ Post & Enter Values</button>
          <button class="btn btn-danger btn-sm" onclick="removeDay('${d.id}')" title="Remove day">−</button>
        </div>
      </div>

      <!-- READY-TO-EXECUTE MISSION BRIEF -->
      <div class="day-mission-brief">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap">
          <div style="font-size:15px;font-weight:700">${escapeHtml(d.title || 'Untitled Mission')}</div>
          ${d.refUrl ? `<a class="btn btn-sm" href="${escapeHtml(d.refUrl)}" target="_blank">${escapeHtml(d.refLabel || 'Watch Ref')} ↗</a>` : ''}
        </div>
        ${d.hook ? `<div class="mission-hook-box"><strong>Hook:</strong> ${escapeHtml(d.hook)}</div>` : ''}
        ${d.audio ? `<div class="muted"><strong>Sound / Audio:</strong> ${escapeHtml(d.audio)}</div>` : ''}
      </div>

      <div class="day-split">
        <!-- CHECKLIST PANE (Shown First on Mobile for Fast Ticking) -->
        <div class="day-pane">
          <div class="section-head">
            <h3>${escapeHtml(d.day)} Checklist</h3>
            <span class="muted">${done}/${total} (${pct}%)</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>

          <div class="task-list">
            ${d.tasks.length ? d.tasks.map(t => `
              <div class="task-item">
                <label class="${t.done ? 'task-done' : ''}">
                  <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTask('${d.id}','${t.id}')" />
                  <span>${escapeHtml(t.text)}</span>
                </label>
                <button class="btn btn-danger btn-sm" onclick="removeTask('${d.id}','${t.id}')">×</button>
              </div>
            `).join('') : `<div class="muted">No tasks yet. Add one below.</div>`}
          </div>

          <div class="inline-add">
            <input class="input" id="newTaskInput" placeholder="Add task..." onkeydown="if(event.key==='Enter') addTask('${d.id}')" />
            <button class="btn btn-primary" onclick="addTask('${d.id}')">+</button>
          </div>
        </div>

        <!-- EDITABLE MISSION FIELDS PANE (Collapsible on Mobile) -->
        <div class="day-pane concept-pane ${conceptCollapsedMobile ? 'collapsed' : ''}">
          <div class="section-head">
            <h3>Customize Mission Fields</h3>
            <button class="btn btn-sm mobile-only" onclick="toggleConceptMobile()">${conceptCollapsedMobile ? 'Edit ▾' : 'Hide ▴'}</button>
          </div>
          <div class="concept-fields" style="display:flex;flex-direction:column;gap:10px">
            <div class="field">
              <label>Title</label>
              <input class="input" value="${escapeHtml(d.title)}" oninput="updateDayField('${d.id}','title',this.value)" />
            </div>
            <div class="form-grid">
              <div class="field">
                <label>Style</label>
                <select class="select" onchange="updateDayField('${d.id}','style',this.value)">
                  <option ${d.style === 'Gameplay' ? 'selected' : ''}>Gameplay</option>
                  <option ${d.style === 'Animation' ? 'selected' : ''}>Animation</option>
                  <option ${d.style === 'Sound (MAIN) + Gameplay' ? 'selected' : ''}>Sound (MAIN) + Gameplay</option>
                  <option ${d.style === 'Story + Sound + Animation' ? 'selected' : ''}>Story + Sound + Animation</option>
                  <option ${d.style === 'Clutch Gameplay' ? 'selected' : ''}>Clutch Gameplay</option>
                </select>
              </div>
              <div class="field">
                <label>Platform</label>
                <select class="select" onchange="updateDayField('${d.id}','platform',this.value)">
                  <option ${d.platform === 'Instagram Reels + YT Shorts' ? 'selected' : ''}>Instagram Reels + YT Shorts</option>
                  <option ${d.platform === 'YouTube Shorts + IG Reels' ? 'selected' : ''}>YouTube Shorts + IG Reels</option>
                  <option ${d.platform === 'Instagram Reels' ? 'selected' : ''}>Instagram Reels</option>
                  <option ${d.platform === 'YouTube Shorts' ? 'selected' : ''}>YouTube Shorts</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>0-Second Hook Script</label>
              <textarea class="textarea" rows="2" oninput="updateDayField('${d.id}','hook',this.value)">${escapeHtml(d.hook)}</textarea>
            </div>
            <div class="field">
              <label>Audio / SFX Note</label>
              <input class="input" value="${escapeHtml(d.audio)}" oninput="updateDayField('${d.id}','audio',this.value)" />
            </div>
          </div>
        </div>
      </div>

      <div class="day-footer">
        <button class="btn btn-sm" ${idx === 0 ? 'disabled' : ''} onclick="selectDay('${state.days[idx - 1]?.id || ''}')">← Prev</button>
        <span class="muted">Day ${idx + 1} of ${state.days.length}</span>
        <button class="btn btn-sm" ${idx === state.days.length - 1 ? 'disabled' : ''} onclick="selectDay('${state.days[idx + 1]?.id || ''}')">Next →</button>
      </div>
    </div>
  `;
}

function updateDayField(dayId, field, value) {
  const d = state.days.find(x => x.id === dayId);
  if (!d) return;
  d[field] = value;
  saveState();
  renderDayTabs();
}

function addDay() {
  const nextNum = state.days.length + 1;
  const newDay = {
    id: 'd' + Date.now(), day: 'Day ' + nextNum, title: '', style: 'Gameplay',
    platform: 'Instagram Reels + YT Shorts', refUrl: '', refLabel: '', hook: '', audio: '', tasks: []
  };
  state.days.push(newDay);
  activeDayId = newDay.id;
  conceptCollapsedMobile = false;
  saveState(); renderAll(); showToast(`Added ${newDay.day}`);
}

function removeDay(dayId) {
  state.days = state.days.filter(d => d.id !== dayId);
  activeDayId = state.days[0]?.id || null;
  saveState(); renderAll(); showToast('Day removed');
}

function addTask(dayId) {
  const inp = document.getElementById('newTaskInput');
  const val = inp.value.trim();
  if (!val) return;
  const d = state.days.find(x => x.id === dayId);
  d.tasks.push({ id: 't' + Date.now(), text: val, done: false });
  saveState(); renderAll();
}

function toggleTask(dayId, taskId) {
  const d = state.days.find(x => x.id === dayId);
  const t = d?.tasks.find(x => x.id === taskId);
  if (t) t.done = !t.done;
  saveState(); renderAll();
}

function removeTask(dayId, taskId) {
  const d = state.days.find(x => x.id === dayId);
  if (!d) return;
  d.tasks = d.tasks.filter(t => t.id !== taskId);
  saveState(); renderAll();
}

function logReelFromDay(dayId) {
  const d = state.days.find(x => x.id === dayId);
  if (!d) return;
  openReelModal();
  document.getElementById('rDayId').value = d.id;
  document.getElementById('rTitle').value = d.title ? `${d.day}: ${d.title}` : d.day;
  if (d.style) document.getElementById('rStyle').value = d.style;
  document.getElementById('rPlatform').value = d.platform.startsWith('YouTube') ? 'YouTube Shorts' : 'Instagram Reels';
  document.getElementById('rNotes').value = d.hook || '';
}

/* ---------------- REELS ANALYTICS & 3S DROP-OFF ---------------- */
function calcMetrics(r) {
  const views = Math.max(0, Number(r.views) || 0);
  const retained3s = Math.min(views, Math.max(0, Number(r.retained3s) || 0));
  const dropped3s = Math.max(0, views - retained3s);
  const ret3sPct = views > 0 ? (retained3s / views) * 100 : 0;
  const drop3sPct = views > 0 ? (dropped3s / views) * 100 : 0;
  const likes = Number(r.likes) || 0;
  const comments = Number(r.comments) || 0;
  const shares = Number(r.shares) || 0;
  const engPct = views > 0 ? ((likes + comments + shares) / views) * 100 : 0;
  const avgWatch = Number(r.avgWatch) || 0;

  const hookPass = r.platform === 'Instagram Reels' ? 65 : 60;
  const hookFail = r.platform === 'Instagram Reels' ? 45 : 40;
  const watchTarget = r.duration <= 15 ? 55 : (r.duration <= 30 ? 50 : 40);

  let verdict = 'OPTIMIZE', verdictClass = 'pill-pace', advice = 'Test a sharper opening frame to push into Scale.';
  if (ret3sPct < hookFail) {
    verdict = 'FIX HOOK'; verdictClass = 'pill-hook';
    advice = `${drop3sPct.toFixed(1)}% dropped before 3s. Remove intro and open mid-action with bold 0s captions.`;
  } else if (ret3sPct >= hookPass && avgWatch >= watchTarget) {
    verdict = 'SCALE STYLE'; verdictClass = 'pill-scale';
    advice = `Strong ${ret3sPct.toFixed(1)}% 3s hold + ${avgWatch}% watch time. Repeat this exact format.`;
  } else if (avgWatch < watchTarget) {
    verdict = 'FIX PACING'; verdictClass = 'pill-pace';
    advice = `3s hook held (${ret3sPct.toFixed(1)}%), but viewers left mid-video. Tighten cuts to every 1.5–2s.`;
  }

  const score = Math.min(100, Math.round((ret3sPct * 0.45) + (Math.min(avgWatch, 100) * 0.35) + (Math.min(engPct * 5, 20))));
  return { views, retained3s, dropped3s, ret3sPct, drop3sPct, engPct, avgWatch, verdict, verdictClass, advice, score };
}

function setPlatformFilter(p, btn) {
  platformFilter = p;
  document.querySelectorAll('#platformFilters .chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderReels();
}

function sync3sFromPct() {
  const views = Math.max(0, Number(document.getElementById('rViews').value) || 0);
  const pct = Math.min(100, Math.max(0, Number(document.getElementById('rRetained3sPct').value) || 0));
  document.getElementById('rRetained3s').value = Math.round((views * pct) / 100);
}

function sync3sFromCount() {
  const views = Math.max(0, Number(document.getElementById('rViews').value) || 0);
  const count = Math.min(views, Math.max(0, Number(document.getElementById('rRetained3s').value) || 0));
  document.getElementById('rRetained3sPct').value = views > 0 ? ((count / views) * 100).toFixed(1) : 0;
}

function renderReels() {
  const q = (document.getElementById('reelSearch')?.value || '').trim().toLowerCase();
  const sortBy = document.getElementById('reelSort')?.value || 'latest';
  let list = state.reels.filter(r =>
    (platformFilter === 'all' || r.platform === platformFilter) &&
    (!q || [r.title, r.style, r.notes, r.platform].join(' ').toLowerCase().includes(q))
  );

  if (sortBy !== 'latest') {
    list = [...list].sort((a, b) => {
      const ma = calcMetrics(a), mb = calcMetrics(b);
      if (sortBy === 'score') return mb.score - ma.score;
      if (sortBy === 'views') return mb.views - ma.views;
      if (sortBy === 'ret3s') return mb.ret3sPct - ma.ret3sPct;
      if (sortBy === 'watch') return mb.avgWatch - ma.avgWatch;
      return 0;
    });
  }

  const container = document.getElementById('reelsContainer');
  if (!list.length) {
    container.innerHTML = `<div class="empty-state">No posted Reels/Shorts yet. Go to <strong>7-Day Missions</strong> and tap <strong>+ Post & Enter Values</strong> after posting.</div>`;
    return;
  }

  container.innerHTML = list.map(r => {
    const m = calcMetrics(r);
    const platClass = r.platform === 'Instagram Reels' ? 'pill-ig' : 'pill-yt';
    return `
      <div class="reel-card">
        <div class="section-head">
          <div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:5px">
              <span class="pill ${platClass}">${r.platform}</span>
              <span class="pill">${escapeHtml(r.style)}</span>
              <span class="pill">${r.duration}s</span>
              <span class="pill ${m.verdictClass}">${m.verdict} (${m.score}/100)</span>
            </div>
            <div style="font-size:15px;font-weight:700">${escapeHtml(r.title)}</div>
          </div>
          <div style="display:flex;gap:6px">
            ${r.link ? `<a class="btn btn-sm" href="${escapeHtml(r.link)}" target="_blank">Open ↗</a>` : ''}
            <button class="btn btn-sm" onclick="editReel('${r.id}')">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteReel('${r.id}')">−</button>
          </div>
        </div>

        <div class="metrics-row">
          <div class="metric-box">
            <span>Views (0s)</span><strong>${fmt(m.views)}</strong>
            <div class="stepper">
              <button class="btn btn-icon btn-sm" onclick="stepMetric('${r.id}','views',-100)">−</button>
              <button class="btn btn-icon btn-sm" onclick="stepMetric('${r.id}','views',100)">+</button>
            </div>
          </div>
          <div class="metric-box">
            <span>Likes</span><strong>${fmt(r.likes)}</strong>
            <div class="stepper">
              <button class="btn btn-icon btn-sm" onclick="stepMetric('${r.id}','likes',-10)">−</button>
              <button class="btn btn-icon btn-sm" onclick="stepMetric('${r.id}','likes',10)">+</button>
            </div>
          </div>
          <div class="metric-box">
            <span>3s Stayed</span><strong style="color:var(--green)">${fmt(m.retained3s)} (${m.ret3sPct.toFixed(1)}%)</strong>
            <div class="stepper">
              <button class="btn btn-icon btn-sm" onclick="stepMetric('${r.id}','retained3s',-100)">−</button>
              <button class="btn btn-icon btn-sm" onclick="stepMetric('${r.id}','retained3s',100)">+</button>
            </div>
          </div>
          <div class="metric-box">
            <span>3s Drop-Off</span><strong style="color:var(--red)">${fmt(m.dropped3s)} (${m.drop3sPct.toFixed(1)}%)</strong>
            <div class="muted" style="font-size:10px">Swiped before 3s</div>
          </div>
          <div class="metric-box">
            <span>Avg Watch / Eng</span><strong>${m.avgWatch}% / ${m.engPct.toFixed(1)}%</strong>
            <div class="muted" style="font-size:10px">${fmt(r.comments)}c • ${fmt(r.shares)}sh</div>
          </div>
        </div>

        <div class="funnel">
          <div class="funnel-row">
            <span>0s Started</span>
            <div class="funnel-bar"><div class="funnel-fill" style="width:100%;background:var(--accent)"></div></div>
            <strong>100%</strong>
          </div>
          <div class="funnel-row">
            <span>3s Attention</span>
            <div class="funnel-bar"><div class="funnel-fill" style="width:${Math.min(100, m.ret3sPct)}%;background:${m.ret3sPct >= 60 ? 'var(--green)' : m.ret3sPct >= 45 ? 'var(--amber)' : 'var(--red)'}"></div></div>
            <strong>${m.ret3sPct.toFixed(1)}%</strong>
          </div>
          <div class="funnel-row">
            <span>Avg Watch %</span>
            <div class="funnel-bar"><div class="funnel-fill" style="width:${Math.min(100, m.avgWatch)}%;background:var(--accent-2)"></div></div>
            <strong>${m.avgWatch}%</strong>
          </div>
        </div>

        <div class="advisor-box">
          <strong>Advisor:</strong> ${m.advice}
          ${r.notes ? `<div style="margin-top:4px"><strong>Notes:</strong> ${escapeHtml(r.notes)}</div>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function stepMetric(id, field, delta) {
  const r = state.reels.find(x => x.id === id);
  if (!r) return;
  r[field] = Math.max(0, (Number(r[field]) || 0) + delta);
  if (field === 'retained3s' && r.retained3s > r.views) r.views = r.retained3s;
  if (field === 'views' && r.retained3s > r.views) r.retained3s = r.views;
  saveState(); renderAll();
}

function openReelModal() {
  document.getElementById('reelModalTitle').textContent = 'Enter Reel / Short Values';
  ['rEditId','rDayId','rTitle','rViews','rLikes','rComments','rShares','rRetained3sPct','rRetained3s','rAvgWatch','rLink','rNotes']
    .forEach(id => document.getElementById(id).value = '');
  document.getElementById('rDuration').value = 18;
  openModal('reelModal');
}

function editReel(id) {
  const r = state.reels.find(x => x.id === id);
  if (!r) return;
  document.getElementById('reelModalTitle').textContent = 'Edit Reel / Short Values';
  document.getElementById('rEditId').value = r.id;
  document.getElementById('rDayId').value = r.dayId || '';
  document.getElementById('rTitle').value = r.title;
  document.getElementById('rPlatform').value = r.platform;
  document.getElementById('rStyle').value = r.style;
  document.getElementById('rDuration').value = r.duration;
  document.getElementById('rViews').value = r.views;
  document.getElementById('rLikes').value = r.likes;
  document.getElementById('rComments').value = r.comments;
  document.getElementById('rShares').value = r.shares;
  document.getElementById('rRetained3s').value = r.retained3s;
  document.getElementById('rRetained3sPct').value = r.views > 0 ? ((r.retained3s / r.views) * 100).toFixed(1) : 0;
  document.getElementById('rAvgWatch').value = r.avgWatch;
  document.getElementById('rLink').value = r.link || '';
  document.getElementById('rNotes').value = r.notes || '';
  openModal('reelModal');
}

function saveReel() {
  const title = document.getElementById('rTitle').value.trim();
  if (!title) return alert('Enter a title.');
  const views = Math.max(0, Number(document.getElementById('rViews').value) || 0);
  const retained3s = Math.min(views, Math.max(0, Number(document.getElementById('rRetained3s').value) || 0));

  const payload = {
    id: document.getElementById('rEditId').value || ('r' + Date.now()),
    dayId: document.getElementById('rDayId').value || '',
    title,
    platform: document.getElementById('rPlatform').value,
    style: document.getElementById('rStyle').value,
    duration: Math.max(1, Number(document.getElementById('rDuration').value) || 15),
    views,
    likes: Math.max(0, Number(document.getElementById('rLikes').value) || 0),
    comments: Math.max(0, Number(document.getElementById('rComments').value) || 0),
    shares: Math.max(0, Number(document.getElementById('rShares').value) || 0),
    retained3s,
    avgWatch: Math.max(0, Number(document.getElementById('rAvgWatch').value) || 0),
    link: document.getElementById('rLink').value.trim(),
    notes: document.getElementById('rNotes').value.trim()
  };

  const idx = state.reels.findIndex(x => x.id === payload.id);
  if (idx >= 0) state.reels[idx] = payload;
  else state.reels.unshift(payload);

  closeModal('reelModal');
  saveState(); renderAll(); showToast('Values saved');
}

function deleteReel(id) {
  state.reels = state.reels.filter(x => x.id !== id);
  saveState(); renderAll(); showToast('Reel removed');
}

/* ---------------- COMPARISON ENGINE ---------------- */
function populateCompareSelects() {
  const selA = document.getElementById('compareA');
  const selB = document.getElementById('compareB');
  const opts = state.reels.map(r => `<option value="${r.id}">${escapeHtml(r.title)} (${r.platform})</option>`).join('');
  selA.innerHTML = opts || '<option value="">No reels entered yet</option>';
  selB.innerHTML = opts || '<option value="">No reels entered yet</option>';
  if (state.reels.length >= 2) selB.value = state.reels[1].id;
  renderCompare();
}

function renderCompare() {
  const wrap = document.getElementById('compareTableWrap');
  const a = state.reels.find(r => r.id === document.getElementById('compareA').value);
  const b = state.reels.find(r => r.id === document.getElementById('compareB').value);

  if (!a || !b) {
    wrap.innerHTML = '<div class="muted" style="padding:8px 0">Post & enter values for at least 2 Reels/Shorts to compare.</div>';
  } else {
    const ma = calcMetrics(a), mb = calcMetrics(b);
    const rows = [
      ['Platform', a.platform, b.platform, null],
      ['Style', escapeHtml(a.style), escapeHtml(b.style), null],
      ['Views (0s)', fmt(ma.views), fmt(mb.views), ma.views === mb.views ? 0 : ma.views > mb.views ? 1 : 2],
      ['Likes', fmt(a.likes), fmt(b.likes), a.likes === b.likes ? 0 : a.likes > b.likes ? 1 : 2],
      ['Engagement %', ma.engPct.toFixed(2) + '%', mb.engPct.toFixed(2) + '%', ma.engPct === mb.engPct ? 0 : ma.engPct > mb.engPct ? 1 : 2],
      ['3s Attention %', ma.ret3sPct.toFixed(1) + '%', mb.ret3sPct.toFixed(1) + '%', ma.ret3sPct === mb.ret3sPct ? 0 : ma.ret3sPct > mb.ret3sPct ? 1 : 2],
      ['3s Drop-Off % (Lower Wins)', ma.drop3sPct.toFixed(1) + '%', mb.drop3sPct.toFixed(1) + '%', ma.drop3sPct === mb.drop3sPct ? 0 : ma.drop3sPct < mb.drop3sPct ? 1 : 2],
      ['Avg Watch %', ma.avgWatch + '%', mb.avgWatch + '%', ma.avgWatch === mb.avgWatch ? 0 : ma.avgWatch > mb.avgWatch ? 1 : 2],
      ['Score', ma.score + '/100', mb.score + '/100', ma.score === mb.score ? 0 : ma.score > mb.score ? 1 : 2],
      ['Verdict', `<span class="pill ${ma.verdictClass}">${ma.verdict}</span>`, `<span class="pill ${mb.verdictClass}">${mb.verdict}</span>`, null]
    ];
    wrap.innerHTML = `
      <table>
        <thead><tr><th>Metric</th><th>${escapeHtml(a.title)}</th><th>${escapeHtml(b.title)}</th></tr></thead>
        <tbody>
          ${rows.map(([k, va, vb, w]) => `
            <tr>
              <td><strong>${k}</strong></td>
              <td>${va} ${w === 1 ? '<span class="pill pill-win">WIN</span>' : ''}</td>
              <td>${vb} ${w === 2 ? '<span class="pill pill-win">WIN</span>' : ''}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  const byStyle = {};
  state.reels.forEach(r => {
    const m = calcMetrics(r);
    if (!byStyle[r.style]) byStyle[r.style] = { style: r.style, count: 0, views: 0, ret3s: 0, watch: 0, score: 0 };
    const s = byStyle[r.style];
    s.count++; s.views += m.views; s.ret3s += m.ret3sPct; s.watch += m.avgWatch; s.score += m.score;
  });
  const ranked = Object.values(byStyle).map(s => ({
    ...s,
    avgViews: Math.round(s.views / s.count),
    avg3s: (s.ret3s / s.count).toFixed(1),
    avgWatch: (s.watch / s.count).toFixed(1),
    avgScore: Math.round(s.score / s.count)
  })).sort((x, y) => y.avgScore - x.avgScore);

  document.getElementById('styleWinnerBanner').innerHTML = ranked.length
    ? `<div class="winner-banner"><strong>Winning Style to Scale:</strong> ${escapeHtml(ranked[0].style)} — Score <strong>${ranked[0].avgScore}/100</strong> (${ranked[0].avg3s}% 3s stay).</div>`
    : '';

  document.getElementById('styleLeaderboardWrap').innerHTML = ranked.length ? `
    <table>
      <thead><tr><th>Rank</th><th>Style</th><th>Posts</th><th>Avg Views</th><th>Avg 3s</th><th>Watch</th><th>Score</th></tr></thead>
      <tbody>
        ${ranked.map((s, i) => `
          <tr>
            <td><strong>#${i + 1}</strong></td><td>${escapeHtml(s.style)}</td><td>${s.count}</td>
            <td>${fmt(s.avgViews)}</td><td>${s.avg3s}%</td><td>${s.avgWatch}%</td>
            <td><span class="pill ${s.avgScore >= 65 ? 'pill-scale' : s.avgScore >= 50 ? 'pill-pace' : 'pill-hook'}">${s.avgScore}/100</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  ` : '<div class="muted" style="padding:8px 0">Enter posted reel values to rank styles.</div>';

  const plats = ['Instagram Reels', 'YouTube Shorts'].map(p => {
    const items = state.reels.filter(r => r.platform === p);
    if (!items.length) return { p, count: 0, views: 0, ret3s: '—', watch: '—', eng: '—' };
    const ms = items.map(calcMetrics);
    return {
      p, count: items.length,
      views: ms.reduce((a, b) => a + b.views, 0),
      ret3s: (ms.reduce((a, b) => a + b.ret3sPct, 0) / items.length).toFixed(1) + '%',
      watch: (ms.reduce((a, b) => a + b.avgWatch, 0) / items.length).toFixed(1) + '%',
      eng: (ms.reduce((a, b) => a + b.engPct, 0) / items.length).toFixed(2) + '%'
    };
  });
  document.getElementById('platformBreakdownWrap').innerHTML = `
    <table>
      <thead><tr><th>Platform</th><th>Posts</th><th>Total Views</th><th>Avg 3s</th><th>Avg Watch</th><th>Eng %</th></tr></thead>
      <tbody>
        ${plats.map(x => `<tr><td><strong>${x.p}</strong></td><td>${x.count}</td><td>${fmt(x.views)}</td><td>${x.ret3s}</td><td>${x.watch}</td><td>${x.eng}</td></tr>`).join('')}
      </tbody>
    </table>
  `;
}

/* ---------------- DAILY COMPETITOR CCU & TOTAL VISITS ---------------- */
function extractPlaceId(input) {
  const s = String(input || '').trim();
  const match = s.match(/\/games\/(\d+)/);
  return match ? match[1] : s.replace(/\D/g, '');
}

async function fetchJsonWithFallback(robloxUrl) {
  const candidates = [
    `https://api.allorigins.win/raw?url=${encodeURIComponent(robloxUrl)}`,
    `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(robloxUrl)}`,
    robloxUrl.replace('roblox.com', 'roproxy.com')
  ];
  for (const url of candidates) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 8000);
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(timer);
      if (res.ok) return await res.json();
    } catch (e) {}
  }
  throw new Error('Fetch failed');
}

async function fetchAllCompetitors(manual = false) {
  const btn = document.getElementById('btnFetchLive');
  const status = document.getElementById('compSyncStatus');
  if (btn) { btn.disabled = true; btn.textContent = 'Fetching...'; }
  if (status) status.textContent = 'Fetching live Roblox online & visits...';

  const today = todayStr();
  let updatedCount = 0;

  try {
    for (const c of state.competitors) {
      if (c.placeId && !c.universeId) {
        try {
          const uData = await fetchJsonWithFallback(`https://apis.roblox.com/universes/v1/places/${c.placeId}/universe`);
          if (uData && uData.universeId) c.universeId = String(uData.universeId);
        } catch (e) {}
      }
    }

    const universeIds = state.competitors.map(c => c.universeId).filter(Boolean);
    if (universeIds.length) {
      const gameData = await fetchJsonWithFallback(`https://games.roblox.com/v1/games?universeIds=${universeIds.join(',')}`);
      if (gameData && Array.isArray(gameData.data)) {
        const byUid = Object.fromEntries(gameData.data.map(g => [String(g.id), g]));
        state.competitors.forEach(c => {
          const g = byUid[String(c.universeId)];
          if (g) {
            c.currentOnline = Number(g.playing) || 0;
            c.visits = Number(g.visits) || 0;
            c.lastFetched = new Date().toLocaleString();
            c.history = c.history || {};
            c.visitHistory = c.visitHistory || {};
            c.history[today] = c.currentOnline;
            c.visitHistory[today] = c.visits;
            updatedCount++;
          }
        });
      }
    }

    if (updatedCount > 0) {
      state.lastAutoFetchDate = today;
      saveState();
      if (status) status.textContent = `Synced: ${new Date().toLocaleTimeString()} • Daily auto-sync active`;
      if (manual) showToast(`Updated ${updatedCount} games`);
    } else {
      if (status) status.textContent = 'Proxy blocked/offline — tap Edit to enter numbers manually';
      if (manual) showToast('Proxy offline — use Edit to log manually');
    }
  } catch {
    if (status) status.textContent = 'Proxy blocked/offline — tap Edit to enter numbers manually';
    if (manual) showToast('Fetch failed — use Edit to log manually');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '↻ Fetch Live'; }
    renderKPIs();
    renderCompetitors();
  }
}

function getLastDayEntry(history, today) {
  const dates = Object.keys(history || {}).filter(d => d < today).sort().reverse();
  return dates.length ? { date: dates[0], count: history[dates[0]] } : null;
}

function renderCompetitors() {
  const container = document.getElementById('compContainer');
  const today = todayStr();

  if (!state.competitors.length) {
    container.innerHTML = `<div class="empty-state">No games tracked. Tap <strong>+ Add Game</strong>.</div>`;
    return;
  }

  container.innerHTML = state.competitors.map(c => {
    const lastDay = getLastDayEntry(c.history, today);
    const lastVisits = getLastDayEntry(c.visitHistory, today);
    const curr = c.currentOnline;
    const prev = lastDay ? lastDay.count : null;

    let diffHtml = '<span class="muted">—</span>';
    if (curr !== null && prev !== null && prev > 0) {
      const diff = curr - prev;
      const pct = ((diff / prev) * 100).toFixed(1);
      const color = diff >= 0 ? 'var(--green)' : 'var(--red)';
      diffHtml = `<strong style="color:${color}">${diff >= 0 ? '+' : ''}${fmt(diff)} (${diff >= 0 ? '+' : ''}${pct}%)</strong>`;
    }

    let visitDiffSub = '';
    if (c.visits !== null && lastVisits) {
      const vDiff = c.visits - lastVisits.count;
      visitDiffSub = `<div style="font-size:10px;color:${vDiff >= 0 ? 'var(--green)' : 'var(--red)'}">${vDiff >= 0 ? '+' : ''}${fmt(vDiff)} vs ${lastVisits.date.slice(5)}</div>`;
    }

    const recentDates = Object.keys(c.history || {}).sort().slice(-7);
    const maxVal = Math.max(1, ...recentDates.map(d => c.history[d] || 0));
    const historyHtml = recentDates.length
      ? recentDates.map(dt => {
          const val = c.history[dt] || 0;
          const h = Math.max(12, Math.round((val / maxVal) * 100));
          return `
            <div class="hist-bar-wrap" title="${dt}: ${fmt(val)} online">
              <div class="hist-bar" style="height:${h}%"></div>
              <span class="hist-lbl">${dt.slice(5)}</span>
            </div>`;
        }).join('')
      : `<div class="muted" style="margin:auto;font-size:11px">Daily trend bars appear after syncing</div>`;

    return `
      <div class="comp-card ${c.isMyGame ? 'my-game' : ''}">
        <div class="section-head">
          <div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <span style="font-size:15px;font-weight:700">${curr !== null ? '<span class="live-dot"></span>' : ''}${escapeHtml(c.name)}</span>
              ${c.isMyGame ? '<span class="pill" style="color:var(--accent)">MY GAME</span>' : ''}
            </div>
            <div class="muted">${c.placeId ? `Place ID: ${escapeHtml(c.placeId)}` : 'Tap Edit to paste your Place ID'}</div>
          </div>
          <div style="display:flex;gap:6px">
            ${c.placeId ? `<a class="btn btn-sm" href="https://www.roblox.com/games/${escapeHtml(c.placeId)}" target="_blank">Roblox ↗</a>` : ''}
            <button class="btn btn-sm" onclick="editCompetitor('${c.id}')">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="removeCompetitor('${c.id}')">−</button>
          </div>
        </div>

        <div class="comp-stats">
          <div class="comp-stat">
            <span>Today Online</span>
            <strong style="color:var(--green)">${fmt(curr)}</strong>
          </div>
          <div class="comp-stat">
            <span>Last Day ${lastDay ? '(' + lastDay.date.slice(5) + ')' : ''}</span>
            <strong>${fmt(prev)}</strong>
          </div>
          <div class="comp-stat">
            <span>Daily CCU Change</span>
            ${diffHtml}
          </div>
          <div class="comp-stat">
            <span>Total Visits</span>
            <strong style="color:var(--accent)">${fmt(c.visits)}</strong>
            ${visitDiffSub}
          </div>
        </div>

        <div class="history-strip">${historyHtml}</div>
        <div class="muted" style="font-size:11px">${c.lastFetched ? 'Synced: ' + escapeHtml(c.lastFetched) : 'Not fetched yet'}</div>
      </div>
    `;
  }).join('');
}

function openCompModal() {
  document.getElementById('compModalTitle').textContent = 'Add Roblox Game';
  ['cEditId','cName','cPlaceId','cManualToday','cManualPrev','cManualVisits','cManualPrevVisits']
    .forEach(id => document.getElementById(id).value = '');
  openModal('compModal');
}

function editCompetitor(id) {
  const c = state.competitors.find(x => x.id === id);
  if (!c) return;
  const lastDay = getLastDayEntry(c.history, todayStr());
  const lastVisits = getLastDayEntry(c.visitHistory, todayStr());
  document.getElementById('compModalTitle').textContent = 'Edit Game';
  document.getElementById('cEditId').value = c.id;
  document.getElementById('cName').value = c.name;
  document.getElementById('cPlaceId').value = c.placeId || '';
  document.getElementById('cManualToday').value = c.currentOnline !== null ? c.currentOnline : '';
  document.getElementById('cManualPrev').value = lastDay ? lastDay.count : '';
  document.getElementById('cManualVisits').value = c.visits !== null ? c.visits : '';
  document.getElementById('cManualPrevVisits').value = lastVisits ? lastVisits.count : '';
  openModal('compModal');
}

function saveCompetitor() {
  const name = document.getElementById('cName').value.trim();
  if (!name) return alert('Enter a game name.');
  const placeId = extractPlaceId(document.getElementById('cPlaceId').value);
  const editId = document.getElementById('cEditId').value;
  const manToday = document.getElementById('cManualToday').value;
  const manPrev = document.getElementById('cManualPrev').value;
  const manVisits = document.getElementById('cManualVisits').value;
  const manPrevVisits = document.getElementById('cManualPrevVisits').value;
  const today = todayStr();

  const yDate = new Date();
  yDate.setDate(yDate.getDate() - 1);
  const yesterday = `${yDate.getFullYear()}-${String(yDate.getMonth() + 1).padStart(2, '0')}-${String(yDate.getDate()).padStart(2, '0')}`;

  let comp = editId ? state.competitors.find(x => x.id === editId) : null;
  if (!comp) {
    comp = { id: 'c' + Date.now(), name, placeId, universeId: '', currentOnline: null, visits: null, lastFetched: '', history: {}, visitHistory: {} };
    state.competitors.push(comp);
  } else {
    if (comp.placeId !== placeId) comp.universeId = '';
    comp.name = name;
    comp.placeId = placeId;
    comp.history = comp.history || {};
    comp.visitHistory = comp.visitHistory || {};
  }

  if (manToday !== '') {
    comp.currentOnline = Math.max(0, Number(manToday));
    comp.history[today] = comp.currentOnline;
    comp.lastFetched = 'Manual (' + new Date().toLocaleTimeString() + ')';
  }
  if (manPrev !== '') comp.history[yesterday] = Math.max(0, Number(manPrev));

  if (manVisits !== '') {
    comp.visits = Math.max(0, Number(manVisits));
    comp.visitHistory[today] = comp.visits;
    comp.lastFetched = 'Manual (' + new Date().toLocaleTimeString() + ')';
  }
  if (manPrevVisits !== '') comp.visitHistory[yesterday] = Math.max(0, Number(manPrevVisits));

  closeModal('compModal');
  saveState(); renderAll(); showToast('Game saved');
}

function removeCompetitor(id) {
  state.competitors = state.competitors.filter(x => x.id !== id);
  saveState(); renderAll(); showToast('Game removed');
}

/* ---------------- REFERENCES ---------------- */
function renderRefs() {
  const container = document.getElementById('refsContainer');
  if (!state.refs.length) {
    container.innerHTML = `<div class="empty-state" style="grid-column:1/-1">No references added. Tap <strong>+ Add Ref</strong>.</div>`;
    return;
  }
  container.innerHTML = state.refs.map(ref => `
    <div class="card" style="display:flex;flex-direction:column;gap:8px">
      <div class="section-head">
        <span class="pill" style="color:var(--accent)">${escapeHtml(ref.tag)}</span>
        <button class="btn btn-danger btn-sm" onclick="removeRef('${ref.id}')">−</button>
      </div>
      <div style="font-size:14px;font-weight:700">${escapeHtml(ref.title)}</div>
      ${ref.idea ? `<div class="advisor-box"><strong>RPA Angle:</strong> ${escapeHtml(ref.idea)}</div>` : ''}
      <a class="btn btn-sm" style="align-self:flex-start" href="${escapeHtml(ref.url)}" target="_blank">Watch Short ↗</a>
    </div>
  `).join('');
}

function openRefModal() {
  ['refTitle','refTag','refUrl','refIdea'].forEach(id => document.getElementById(id).value = '');
  openModal('refModal');
}

function saveRef() {
  const title = document.getElementById('refTitle').value.trim();
  const url = document.getElementById('refUrl').value.trim();
  if (!title || !url) return alert('Enter title and URL.');
  state.refs.push({
    id: 'ref' + Date.now(),
    tag: document.getElementById('refTag').value.trim() || 'Gameplay',
    title, url, idea: document.getElementById('refIdea').value.trim()
  });
  closeModal('refModal');
  saveState(); renderAll(); showToast('Reference added');
}

function removeRef(id) {
  state.refs = state.refs.filter(x => x.id !== id);
  saveState(); renderAll(); showToast('Reference removed');
}

/* ---------------- SYNC / MODALS / INIT ---------------- */
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

function exportJSON() {
  downloadFile('rescue_pet_army_data.json', JSON.stringify(state, null, 2), 'application/json');
  showToast('JSON exported');
}

function importJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!Array.isArray(parsed.days)) return alert('Invalid JSON file.');
      state = {
        days: parsed.days,
        reels: parsed.reels || [],
        refs: parsed.refs || state.refs,
        competitors: parsed.competitors || state.competitors,
        lastAutoFetchDate: parsed.lastAutoFetchDate || ''
      };
      activeDayId = state.days[0]?.id || null;
      saveState(); renderAll(); showToast('Partner JSON imported');
    } catch { alert('Could not read JSON.'); }
  };
  reader.readAsText(file);
  event.target.value = '';
}

function exportCSV() {
  const header = 'Title,Platform,Style,Duration_s,Views,Likes,Comments,Shares,Stayed_3s,Dropped_3s,Ret3s_Pct,AvgWatch_Pct,Verdict,Score\n';
  const lines = state.reels.map(r => {
    const m = calcMetrics(r);
    return [
      `"${r.title.replace(/"/g, '""')}"`, `"${r.platform}"`, `"${r.style}"`,
      r.duration, m.views, r.likes, r.comments, r.shares,
      m.retained3s, m.dropped3s, m.ret3sPct.toFixed(1), m.avgWatch, `"${m.verdict}"`, m.score
    ].join(',');
  });
  downloadFile('rescue_pet_army_analytics.csv', header + lines.join('\n'), 'text/csv');
  showToast('CSV exported');
}

function downloadFile(name, content, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name;
  a.click();
}

function resetAll() {
  if (!confirm('Reset to pre-filled 7-day missions and clear logged reel values?')) return;
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  activeDayId = state.days[0]?.id || null;
  renderAll(); showToast('Reset complete');
}

function renderAll() {
  renderKPIs();
  renderDayTabs();
  renderActiveDayPanel();
  renderReels();
  populateCompareSelects();
  renderCompetitors();
  renderRefs();
}

if (window.innerWidth <= 768) setMode('mobile');
renderAll();

if (state.lastAutoFetchDate !== todayStr()) {
  fetchAllCompetitors(false);
}