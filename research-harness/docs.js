// Draws the documentation of the Research Harness from content.js: an overview, and one page per entry of GROUPS.
// The page is chosen by the hash: index.html#grilling.
const name = id => SKILLS[id] ? '/' + id : PAGES[id][0];
const line = id => SKILLS[id] ? SKILLS[id].line : { spec: 'How to turn a research decision into a testable calculation.', install: 'Get access, then run one command.', example: 'One project, from start to finish.', which: 'Your situation, and what to type.', folder: 'Every file the skills write.', hooks: 'What runs by itself, and when.', words: 'Short meanings of our terms.', limits: 'What does not work well yet.', updates: 'How to update, and what changed.' }[id];
const link = id => `<a href="#${id}">${name(id)}</a>`;
const tag = id => TAG[id] ? ` <span class="tag">${TAG[id]}</span>` : '';
const credit = id => FROM_POCOCK.same.includes(id) ? '<p class="note">This is <a href="https://www.aihero.dev/skills">Matt Pocock’s skill</a> with small changes for research.</p>' : FROM_POCOCK.parts.includes(id) ? '<p class="note">Parts of this skill come from <a href="https://www.aihero.dev/skills">Matt Pocock’s skills</a>.</p>' : FROM_POCOCK.start.includes(id) ? '<p class="note">This skill started from <a href="https://www.aihero.dev/skills">Matt Pocock’s skills</a>.</p>' : '';
const readSkill = id => `<p><a href="${REPO}/blob/main/skills/${id}/SKILL.md">Read the skill</a> <span class="note">on GitHub, for invited people</span></p>`;
const whenTable = s => `<table><tr><th>Situation</th><th>What to do</th></tr>${s.when.map(([a, b]) => `<tr><td>${a}</td><td>${b.replace(/\/([a-z-]+)/g, (m, id) => SKILLS[id] ? link(id) : m)}</td></tr>`).join('')}</table>`;
const facts = s => `<dl class="facts"><dt>Start</dt><dd>${START[s.start]}</dd><dt>Needs</dt><dd>${s.needs}</dd><dt>Writes</dt><dd>${s.writes.replace(/</g, '&lt;')}</dd><dt>Waits for you</dt><dd>${s.stops}</dd></dl>`;
const situationTable = () => `<table><tr><th>Situation</th><th>Go to</th></tr>${SITUATIONS.flatMap(g => g[1]).map(([s, id]) => `<tr><td>${s}</td><td>${link(id)}</td></tr>`).join('')}</table>`;

/* The menu and the page for a hash. Every skill page has the same sections. */
function draw(page) {
  const order = GROUPS.flatMap(g => g[2]);
  const nav = GROUPS.map(([g, , ids], i) => `<b><span class="n">${i + 1}</span>${g}</b>` + ids.map((id, j) => `<a href="#${id}" ${id === page ? 'aria-current="page"' : ''}><span class="n">${i + 1}.${j + 1}</span>${name(id)}</a>`).join('')).join('');
  if (!order.includes(page)) return [nav, `<p class="lead">Do research with an AI agent, and keep a record of what was decided and why.</p>
    <h2>What is a skill?</h2><p>A skill is a file of instructions for one kind of work. You type its name, such as <code>/grilling</code>, and the agent follows the same steps each time. The output of one skill is the input of the next: the interview gives decisions, the spec uses them, and the review checks the code against the spec.</p>
    <h2>The project remembers</h2><p>When you settle a term or a decision, or a run ends, the agent writes it in the <code>docs/</code> folder of your project. The next session starts with a short brief made from those notes, so you do not explain the project again.</p>
    <h2>Start with the example</h2><p>${link('example')} follows one project in seven steps. Read it before you install.</p>
    <h2>Install</h2><pre>npx skills@latest add mperezcarrasco/research-harness</pre><p class="note">Works in Claude Code and Codex. The repository is private: ${link('install')} says how to get access.</p>
    ${GROUPS.map(([g, d, ids], i) => `<section class="group"><h2>${i + 1}. ${g}</h2><p class="note">${d}</p><div class="entries">${ids.map(id => `<div class="entry"><div>${link(id)}${tag(id)}</div><div>${line(id)}</div></div>`).join('')}</div></section>`).join('')}
    <h2>Credit</h2><p>Many of these skills are <a href="https://www.aihero.dev/skills">Matt Pocock’s skills</a>, changed for research code. His guides explain them in more depth.</p>`];
  const i = order.indexOf(page), s = SKILLS[page];
  const pager = `<div class="pager"><span>${i ? '← ' + link(order[i - 1]) : ''}</span><span>${order[i + 1] ? link(order[i + 1]) + ' →' : ''}</span></div>`;
  if (page === 'spec') return [nav, pager];
  if (!s) return [nav, `<h1>${name(page)}</h1><p class="sub">${line(page)}</p><br>${page === 'which' ? situationTable() + `<br><p>To see the skills in order, read the ${link('example')}.</p>` : page === 'example' ? EXAMPLE_INTRO + walkthrough() : PAGES[page][1]}${pager}`];
  return [nav, `<h1>/${page}${tag(page)}</h1><p class="sub">${s.line}</p>${facts(s)}${readSkill(page)}${credit(page)}
    <h2>What it does</h2><p>${s.what}</p>
    ${s.how ? `<h2>How it works</h2>${s.how}` : ''}
    <h2>When to use it</h2>${whenTable(s)}
    ${s.concept ? `<h2>${s.concept[0]}</h2><p>${s.concept[1]}</p>` : ''}
    <h2>Common questions</h2>${s.faq ? s.faq.map(([q, a]) => `<h3>${q}</h3><p>${a}</p><br>`).join('') : '<p class="todo">To write when we work on this page.</p>'}
    <h2>It is working if</h2>${s.signs ? `<ul>${s.signs.map(x => `<li>${x}</li>`).join('')}</ul>` : '<p class="todo">To write when we work on this page.</p>'}
    <h2>Where it fits</h2><p>See also ${s.fit.map(link).join(', ')}.</p>${pager}`];
}

/* The Example page: one project, step by step. */
const EXAMPLE_INTRO = '<p class="note">The example is invented: a team looks for rare earths in clay. They have a few drill holes, surface samples and an airborne radiometry survey, and must choose which zones to explore next.</p><br>';
function walkthrough() {
  const all = STORY.flatMap((s, i) => s.files.map(f => [f, i]));
  return `<div class="story"><div>${STORY.map((s, i) => `<section class="step" id="step-${i + 1}" data-i="${i}"><h2>${i + 1}. ${s.t}</h2><p class="note">You type</p><pre>${s.type}</pre>${s.then ? `<p class="note">Then</p><pre>${s.then}</pre>` : ''}<p>${s.text}</p>${s.say ? `<p class="say"><b>${s.say[0]}:</b> ${s.say[1]}</p>` : ''}${s.files.length ? `<p class="note">New in the project: ${s.files.join(', ')}</p>` : ''}<p class="note">Skills used: ${s.skills.map(link).join(', ')}</p></section>`).join('')}</div>
    <aside class="files"><p class="note">Your project at this step</p><ul id="files">${all.map(([f, i]) => `<li data-i="${i}">${f}</li>`).join('')}</ul></aside></div>
    <h2>If your project is already running</h2><p>Do step 1 in the project’s folder. Then run ${link('scientific-ideation')}: it reads your code, data and results, and writes the plan from what exists. After that, start at the step you are at. To design the next experiment, that is step 4.</p>`;
}

function markFiles() {
  const list = document.getElementById('files'); if (!list) return;
  const steps = [...document.querySelectorAll('.step')];
  const now = Math.max(0, steps.filter(s => s.getBoundingClientRect().top < innerHeight * .4).length - 1);
  for (const li of list.children) li.className = +li.dataset.i === now ? 'new' : +li.dataset.i < now ? 'old' : '';
}

const menu = document.getElementById('menu');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true'));

function render() {
  const [nav, main] = draw(location.hash.slice(1));
  document.getElementById('nav').innerHTML = nav;
  document.getElementById('main').innerHTML = main + '<footer>Manuel Pérez-Carrasco · Draft</footer>';
  if (location.hash === '#spec') document.getElementById('main').prepend(specArticle());
  menu.setAttribute('aria-expanded', 'false');
  scrollTo(0, 0); markFiles();
}
addEventListener('hashchange', render);
addEventListener('scroll', markFiles, { passive: true });
render();
