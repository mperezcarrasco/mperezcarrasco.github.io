// Text of the documentation. Source: the SKILL.md files and the README of the harness.
const START = { you: 'You type it', either: 'You type it, or the agent loads it', agent: 'The agent loads it', once: 'You type it, once per project' };

// The diagram of /scientific-ideation. The height of the shape is the number of ideas still open.
const IDEATION_DIAGRAM = `<div class="shape" tabindex="0"><svg viewBox="0 0 1060 375" role="img" aria-label="Converge: phase 1, Context, turns a vague idea into one problem. Diverge: phase 2, Explore, collects many ideas. Converge: phase 3, Connect, leaves two or three finalists, each with a working hypothesis; phase 4, Evaluate, tests them against the papers and leaves one direction; phase 5, Grilling, settles it; phase 6, Stages, splits the question into three to six stages and writes docs/project.md. From Evaluate you can go back to Explore for one more short round, or stop.">
<defs><marker id="shape-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#004a87"/></marker></defs>
<g class="move"><text x="105" y="22">Converge</text><text x="305" y="22" class="blue">Diverge</text><text x="675" y="22">Converge</text></g>
<g class="small"><text x="105" y="43">agree on the problem</text><text x="305" y="43">collect ideas, judge none</text><text x="675" y="43">choose one idea and plan it</text></g>
<path d="M25 54H185M425 54H925" stroke="#111" stroke-width="2"/><path d="M195 54H415" stroke="#004a87" stroke-width="2"/>
<path d="M20 115L190 159V191L20 235ZM420 70L560 133L700 159H810V191H700L560 217L420 280Z" fill="#e4e4e4"/><path d="M814 159H848V191H814ZM852 159H887V191H852ZM891 159H926V191H891Z" fill="#e4e4e4"/><path d="M190 159L420 70V280L190 191Z" fill="#bcd3e6"/>
<text x="72" y="180">a vague idea</text><text x="190" y="130">one problem</text><text x="352" y="180">many ideas</text><text x="556" y="171">2 or 3 finalists,</text><text x="556" y="190">with hypotheses</text><text x="700" y="130">one direction</text><text x="870" y="130">3 to 6 stages</text>
<rect x="930" y="153" width="122" height="44" fill="#111"/><text x="991" y="180" class="file">docs/project.md</text>
<path d="M190 292V316M420 292V316M560 292V316M700 292V316M810 292V316" stroke="#d9d9d9"/>
<g class="phase"><text x="105" y="310">1 Context</text><text x="305" y="310">2 Explore</text><text x="490" y="310">3 Connect</text><text x="630" y="310">4 Evaluate</text><text x="755" y="310">5 Grilling</text><text x="870" y="310">6 Stages</text></g>
<g fill="none" stroke="#004a87" stroke-width="1.6"><path d="M610 322V343H305V324" stroke-dasharray="5 4" marker-end="url(#shape-tip)"/><path d="M660 322V346" marker-end="url(#shape-tip)"/></g>
<g class="small blue"><text x="457" y="364">new ideas from the papers: one more short round</text><text x="735" y="364">or stop: no idea is worth it</text></g>
</svg></div><p class="note">The height of the shape is the number of ideas still open. In phase 6, the question is split into stages, and each one answers a part of it.</p>`;

const SKILLS = {
  'setup-research-harness': { start: 'once', line: 'Add the hooks that keep the project notes up to date.',
    what: 'The installer copies skills but not hooks. This skill adds four hooks to Claude Code or Codex: a brief at the start of a session, a reminder to record what was settled, a check after an edit, and a check at the end of a turn. It also turns the superpowers plugin off in this project, because its workflow competes with the coding skills.',
    when: [['You just installed the skills', '/setup-research-harness'], ['You updated them', '/setup-research-harness again'], ['You want to remove them', '/setup-research-harness first, then the installer']],
    needs: 'The skill scientific-context, installed in the project or globally.', writes: 'The hooks in your agent’s settings file, and, if you set the project up, .scientific-context.yaml, docs/progress/ and docs/decisions/.', stops: 'It shows each change to your settings and waits for your yes.', fit: ['scientific-ideation', 'scientific-context'],
    faq: [['What does it change on my computer?', 'It adds four hooks to your agent’s settings file. It shows you each change first.'], ['It asks where runs are saved. What do I answer?', 'The folder where your experiments write their output. The folder must already exist.'], ['Why does it turn superpowers off?', 'Its workflow competes with the coding skills. It is off only in this project.'], ['Do I need it if I only want one skill?', 'Only if you want the project to keep notes. /grilling, for example, works without it.'], ['Do my colleagues have to run it too?', 'No, if you installed in the project and commit what the installer and the setup wrote: .agents/, .claude/ (or .codex/), skills-lock.json, .scientific-context.yaml and docs/. The hooks use paths inside the project. Each person who uses Codex must still trust the hooks once. The harness is private, so commit it only to a private repository.']],
    signs: ['It shows the changes and waits for your yes.', 'At the end, it reports “hooks current” for your agent.', 'The project has .scientific-context.yaml, docs/progress/ and docs/decisions/.', 'In a new session, the agent can tell you where the project stands before you explain it.'] },
  'grilling': { start: 'either', line: 'Get interviewed about a plan or an experiment before you build it.',
    what: 'The agent asks about every choice in your plan, in rounds. Each question comes with a recommended answer, so “yes” is a full reply. Your answers decide the next questions. It looks up facts in your files by itself and asks you only for decisions. It writes no code.',
    when: [['You are about to run an experiment', '/grilling'], ['You want to build something and the design is not clear', '/grilling'], ['You have only a vague idea, no project plan', '/scientific-ideation'], ['The design is agreed and you want code', '/scientific-to-spec']],
    needs: 'Nothing. To keep a record of your answers, the project needs the hooks from /setup-research-harness.', writes: 'Nothing by itself. With the hooks, the agent writes the terms and decisions you settle in docs/.', stops: 'After every round of questions.', fit: ['scientific-to-spec', 'scientific-ideation', 'scientific-context'],
    concept: ['What gets written, and what does not', 'A choice becomes a decision when two things are true: later experiments must follow it, or the paper must state it; and another choice could change a result. All other choices stay in the conversation. A term goes in the glossary when it was unclear, had two names, or was invented in the project.'],
    faq: [['How long does a session take?', 'It ends when no question is left open. You can stop earlier; what was written stays.'], ['Do I have to accept the recommended answers?', 'No. They save you typing when you agree. A different answer changes the next round of questions.'], ['What do I do when it ends?', 'To build code, run /scientific-to-spec in the same session, because it reads this conversation.']],
    signs: ['Each question has a recommended answer.', 'It does not ask you for facts that are in your files.', 'In a project with the hooks, new files appear in docs/decisions/.', 'It asks you to confirm before it acts on the plan.'] },
  'scientific-to-spec': { start: 'you', line: 'Turn the agreed conversation into a written spec.',
    what: 'It writes what the code must do: required behaviour with units and valid ranges, known answers to check against, and the choices still open. It does not interview you again.',
    when: [['The interview is done and you want code', '/scientific-to-spec'], ['The design is still open', '/grilling'], ['The change is small', '/scientific-implement']],
    needs: 'A conversation where the design was agreed. Run it in the same session.', writes: 'docs/specs/<task>-<name>/spec.md', stops: 'It asks you to confirm where the code will be tested.', fit: ['scientific-to-tickets', 'grilling'] },
  'scientific-to-tickets': { start: 'you', line: 'Split the spec into small tickets that each work from end to end.',
    what: 'Each ticket goes from loading the data to a tested output, and says which tickets must be done before it. Each one has a check: a command and the result it must give.',
    when: [['You have a spec', '/scientific-to-tickets'], ['The work fits in one session', '/scientific-implement']],
    needs: 'A spec, or a plan in the conversation.', writes: 'One file per ticket, beside the spec.', stops: 'You approve the tickets and settle every open choice of the spec.', fit: ['scientific-implement-spec', 'scientific-implement', 'scientific-to-spec'] },
  'scientific-implement-spec': { start: 'you', line: 'Build the whole spec, with a new agent for each ticket.',
    what: 'It works on a branch. Tickets that do not depend on each other are built at the same time. When all are done, it runs the full test suite, runs the code on real data and reviews the result.',
    when: [['You have a spec with several tickets', '/scientific-implement-spec'], ['You want to follow one ticket closely', '/scientific-implement']],
    needs: 'A spec with tickets, scientific-tdd and scientific-code-review.', writes: 'Code and tests on a branch, and the status of each ticket.', stops: 'At a choice that could change a result, and before the merge.', fit: ['scientific-code-review', 'scientific-to-tickets'] },
  'scientific-implement': { start: 'you', line: 'Build one ticket, or a small piece of work, in this session.',
    what: 'The same rules as the whole-spec version, but in the session you are in, so you can follow each step.',
    when: [['You want to build one ticket', '/scientific-implement'], ['You want the whole spec built', '/scientific-implement-spec']],
    needs: 'scientific-tdd and scientific-code-review.', writes: 'Code and tests on the branch of the spec.', stops: 'At a choice that could change a result, and before the merge.', fit: ['scientific-code-review', 'scientific-to-tickets'] },
  'scientific-code-review': { start: 'either', line: 'Review a change against your standards and the spec.',
    what: 'Two reviewers work separately. One checks the code against your standards and looks for faults that corrupt a result without an error, such as a wrong input that the run accepts. The other compares the code with the spec. Neither computes the results again.',
    when: [['You want to review a branch', '/scientific-code-review'], ['You are using an implement skill', 'nothing, it runs the review itself']],
    needs: 'A starting point to compare with, such as main.', writes: 'Nothing. The reports are in the chat.', stops: 'It asks for the starting point or the spec if it cannot find them.', fit: ['scientific-implement-spec', 'scientific-tdd'] },
  'scientific-ideation': { start: 'you', line: 'Take a research idea to an agreed plan.',
    what: 'It reads your data and notes, and agrees with you on one problem. It asks for your ideas first, adds its own, and you pick two or three. Each one gets a working hypothesis: the answer you expect, and why. The agent looks for papers for and against it. You choose one direction, and the agent interviews you about it. Then it splits your question into stages, and each one answers a part of it. “Do not do this project” is also a valid result.',
    how: IDEATION_DIAGRAM,
    when: [['You start a project', '/scientific-ideation'], ['The question or the working hypothesis needs a new look', '/scientific-ideation'], ['The plan is clear and you must design one experiment', '/grilling']],
    needs: 'Nothing.', writes: 'docs/project.md, and a session file in docs/ideation/ so that you can stop and continue.', stops: 'It waits for your ideas, for your choice of direction, for your changes to the stages, and for your OK on the final plan.', fit: ['literature-search', 'grilling', 'scientific-context', 'research-kb'] },
  'literature-search': { start: 'either', line: 'Find papers, read them in full and store them with checked metadata.',
    what: 'A script fetches the title, authors, year and DOI of each paper, so the agent never types them from memory. The agent reads the full text and writes notes. A second agent then checks the claims in the notes against the papers.',
    when: [['You have a research question', 'ask for a search on it'], ['You have a DOI or an arXiv ID', 'ask to add the paper'], ['You want to learn the subject from the papers', '/class-builder']],
    needs: 'pdftotext (poppler).', writes: 'docs/literature/: searches, papers and figures.', stops: 'It shows the search plan and waits for your OK.', fit: ['class-builder', 'scientific-ideation'] },
  'class-builder': { start: 'either', line: 'Turn papers into an interactive lecture.',
    what: 'It writes a lecture with worked examples and demos. A script records the source of every number, and the build fails if the page and the script disagree.',
    when: [['You must learn a subject from several papers', '/class-builder'], ['You do not have the papers yet', '/literature-search']],
    needs: 'Python 3.11, Node.js and pdftotext.', writes: 'docs/classes/', stops: 'You approve the outline before it writes.', fit: ['literature-search', 'research-kb'] },
  'scientific-context': { start: 'agent', line: 'Write a term, a decision or a finding down when it is settled.',
    what: 'It is the memory of the project. It keeps the glossary, the decisions and the progress entries, and checks their format. Every finding has a label: confirmed (a saved run shows it), suspected (nobody tested it) or unverified (no saved source).',
    when: [['A term means two things', 'nothing, the agent asks you'], ['A run ends', 'nothing, the agent writes the entry'], ['You want something recorded now', 'ask for it']],
    needs: 'The hooks from /setup-research-harness.', writes: 'docs/glossary.md, docs/decisions/, docs/progress/, and two indexes.', stops: 'It asks once whether to set the project up. After that it tells you in one line what it wrote.', fit: ['setup-research-harness', 'grilling', 'research-kb'] },
  'research-kb': { start: 'either', line: 'Read the project notes as a website.',
    what: 'It shows docs/ as a local site: a board of tasks, the plan, the timeline, decisions, papers and classes. You can write comments and ideas on the pages.',
    when: [['You want to see where the project is', '/research-kb'], ['You wrote comments on the site', 'ask the agent to work on the notes']],
    needs: 'Python 3.11 and a plan in docs/project.md.', writes: 'The site, in site/. Your comments go to docs/notes/.', stops: 'Before it changes the plan or the meaning of an entry.', fit: ['scientific-ideation', 'scientific-context'] },
  'scientific-tdd': { start: 'either', line: 'The rules for writing the test first. The implement skills load it for you.',
    what: 'One failing test, then the code that passes it, then the next one. For numerical code it also tests physical bounds and the inputs that corrupt a result silently, such as NaN or a missing hour.',
    when: [['You fix a bug or build a function test-first', '/scientific-tdd'], ['You are using an implement skill', 'nothing, it loads this one']],
    needs: 'Nothing.', writes: 'Tests and code.', stops: 'You confirm where the tests go, unless an approved spec already says it.', fit: ['scientific-implement', 'scientific-code-review'] },
};

// The hooks page: what the agent reads, with the texts that hook.py of v0.3.5 for an invented project that measures CO₂ in a city.
// When hook.py changes, run it again and copy its texts here.
const HOOK_TEXTS = {
  rules: `This project keeps its shared context in docs/: glossary, decisions and progress.
Load the scientific-context skill when a term is vague or conflicting, when a choice is settled that later experiments or the paper must follow, before you write an experiment config, and when a run or a step of work ends.
Its commands: python3 …/scientific-context/scripts/context.py <command> --root …/city-co2
To answer a question from these notes, search docs/ and, if it exists, docs/literature/, cite the ids you used, and say which parts the notes do not cover. Save an answer only when the user asks.
The brief below shows where the work stands. Open an entry before you act on it.`,
  brief: `# city-co2: brief

## Purpose
Measure how much CO₂ the city emits, with the stations we have.
In progress: T1 Emissions

## Open tasks
### T1.2 Subtract the background: one value per hour for every station. · P001 · 2026-12-25
The roof station works as the background in winter
Question: Does the roof station give a clean background?
- suspected · The roof station follows the clean air in winter.
Next: Test the summer months.

## Current choices (all topics: docs/topics.md)
- background: roof station · D001 · judgment`,
  prompt: `If this message settles a term, a choice or a finding, record it now (scientific-context skill).`,
  edit: `D002: Why is empty`,
  runs: `These runs are new or changed in this session, and no entry names them:
- runs/2026-11-10-background
Record each in the progress entry of its task (scientific-context skill). If one is not worth an entry: python3 …/scientific-context/scripts/context.py skip <output> --reason "<why>" --root …/city-co2. If one is still going or belongs to another session, say so and stop.`,
  unfinished: `Fill every part of D002, then run check.`,
  errors: `Fix these problems in the notes, then run check:
- D002: evidence must be one of tested, source, judgment, contradicted, got 'guess'`,
};
const hookPre = k => `<pre>${HOOK_TEXTS[k].replace(/</g, '&lt;')}</pre>`;
const layer = (name, text) => `<div class="layer"><b>${name}</b><div>${text}</div></div>`;
const hookLayer = (name, hook, text) => `<div class="layer hook"><div><b>${name}</b><span>${hook} hook</span></div><div>${text}</div></div>`;
const moment = (when, layers) => `<section class="moment"><p class="note">${when}</p><div>${layers}</div></section>`;
const PROMPT_DIAGRAM = `<div class="prompt-map">
${moment('At the start', layer('System prompt and tools', 'From the agent’s program: how to behave, and the tools it can use.')
  + layer('Your instruction files', '<code>CLAUDE.md</code> in Claude Code, <code>AGENTS.md</code> in Codex.')
  + layer('List of skills', 'Their names and, in Claude Code, their descriptions. The full text comes later, when a skill starts.')
  + hookLayer('Rules and brief', 'SessionStart', `<p>In a new session, and again after a clear, a compaction or a fork. A resumed session still has them.</p>${hookPre('rules')}<details><summary>The brief that follows</summary>${hookPre('brief')}</details>`))}
${moment('With each message', layer('Your message', 'What you type.')
  + hookLayer('Reminder', 'UserPromptSubmit', `<p>The same line every time.</p>${hookPre('prompt')}`))}
${moment('While it works', layer('Text of a skill', 'The whole <code>SKILL.md</code>, when you or the agent starts the skill.')
  + layer('Work of the agent', 'Its answers, its tool calls and their results.')
  + hookLayer('Problems of an edited note', 'PostToolUse', `<p>After the agent edits an entry or the glossary, and only if the note has problems. Claude Code adds the text to the result of the edit; Codex puts it in place of the result.</p>${hookPre('edit')}`))}
${moment('Before it stops', hookLayer('What is still missing', 'Stop', `<p>Only if something is missing. The agent then goes on working. Each problem is reported once per session.</p>
  <p>A run that no entry names:</p>${hookPre('runs')}<p>An entry with empty parts:</p>${hookPre('unfinished')}<p>A note with errors:</p>${hookPre('errors')}`))}
</div>`;

const PAGES = { // pages that are not a skill
  spec: ['Spec-driven development', ''],
  install: ['Install', `<h2>1. Get access</h2><p>The repository is private. Send Manuel your GitHub username, and accept the invitation from GitHub.</p>
<h2>2. Run the installer</h2><p>Run this in your own terminal, in the folder of your project.</p>
<pre>npx skills@latest add mperezcarrasco/research-harness</pre>
<p>It asks four things. We recommend:</p>
<table><tr><th>It asks</th><th>Choose</th><th>Why</th></tr><tr><td>Which skills</td><td>All</td><td>The skills that build code need each other.</td></tr><tr><td>Which agents</td><td>The ones you use</td><td>Claude Code, Codex, or both.</td></tr><tr><td>Project or global</td><td>Project</td><td>Each project keeps its version until you update it there.</td></tr><tr><td>Symlink or copy</td><td>Symlink</td><td>All your agents read the same files.</td></tr></table>
<h2>3. Set the project up</h2><p>Start your agent in the project and run <a href="#setup-research-harness">/setup-research-harness</a>. In Codex, type <code>$setup-research-harness</code>, and when it ends, open <code>/hooks</code> and trust the four hooks. Then open a new session.</p>
<h2>Check that it worked</h2><pre>npx skills@latest list</pre><p>Run it in the project’s folder. It lists the 13 skills, each with the source <code>mperezcarrasco/research-harness</code>.</p>
<h2>If something goes wrong</h2>
<h3>The installer cannot reach the repository</h3><p>Check that you accepted the invitation, and that git on your computer uses the GitHub account you sent. This command must print a line and no error:</p><pre>git ls-remote https://github.com/mperezcarrasco/research-harness HEAD</pre><br>
<h3>A skill does not do what these pages say</h3><p>You may have an older global copy. In Claude Code, a global skill wins over the one in the project. <code>npx skills@latest list -g</code> shows the global ones, and <code>npx skills@latest remove --global &lt;name&gt;</code> removes one.</p><br>
<h3>Codex does not remember the project</h3><p>Open <code>/hooks</code> and trust the four hooks. Codex skips them until you do, and asks again when they change.</p><br>
<h3>It asked nothing and installed everything</h3><p>This happens when an agent runs the installer. Run <code>npx skills@latest remove</code> to choose what to take out, or remove everything and run the installer yourself.</p><br>
<h3>Something else</h3><p><a href="https://github.com/mperezcarrasco/research-harness/issues">Open an issue</a> with what you typed and what happened. For access, write to Manuel.</p>
<h2>What you need</h2><p>macOS or Linux, Python 3.9 or newer (3.11 for research-kb and class-builder), Node.js, and pdftotext for the literature skills.</p>`],
  example: ['Example', null],
  which: ['Which skill do I need?', null],
  folder: ['The docs folder', `<p>Everything the skills write stays in your project, as plain Markdown.</p><pre>${`docs/
├── project.md      the plan
├── ideas.md        ideas for later
├── ideation/       one file per ideation session
├── glossary.md     what each word means
├── decisions/      what experiments and the paper must follow
├── progress/       what the work found and where it stands
├── specs/          one folder per spec, with its tickets
├── topics.md       the current choice for each topic
├── index.md        one line per entry
├── literature/     searches, papers, figures
├── classes/        interactive lectures
└── notes/          comments you wrote on the site`}</pre>`],
  hooks: ['The hooks', `<p>Hooks are commands that your agent runs by itself at fixed moments. They act only in a project with a <code>.scientific-context.yaml</code>.</p>
<table><tr><th>Moment</th><th>What the agent gets</th></tr><tr><td>Session start</td><td>The brief: where each task stands, what comes next, and the current choices</td></tr><tr><td>Each message</td><td>One line that reminds it to record what was settled</td></tr><tr><td>After an edit</td><td>The problems of the entry it edited</td></tr><tr><td>End of a turn</td><td>The runs that no entry names, and the notes that are unfinished or have errors</td></tr></table>
<h2>What the agent reads</h2>
<p>The main parts of what the agent reads in a session, from top to bottom. The blocks with a black border come from the hooks, with their exact words. The order inside “At the start” can differ. The project is invented: it measures CO₂ in a city. Long paths are shortened.</p>
${PROMPT_DIAGRAM}
<h2>What no hook checks</h2>
<p>If you settle a choice in the chat and the agent does not write it down, no hook notices. The hooks read files, not the meaning of the conversation, so the reminder is all they can do here. If you do not see a line such as “Wrote D002”, ask the agent to record the choice.</p>`],
  words: ['Words we use', `<table><tr><th>Word</th><th>Meaning</th></tr><tr><td>Skill</td><td>A file of instructions that the agent loads for one kind of work</td></tr><tr><td>Hook</td><td>A command that the agent’s program runs at a fixed moment</td></tr><tr><td>Brief</td><td>The summary of the project that a new session starts with</td></tr><tr><td>Working hypothesis</td><td>The answer you expect to the research question, and why. The plan holds it</td></tr><tr><td>Stage</td><td>A step of the plan. It answers one part of the research question</td></tr><tr><td>Test hypothesis</td><td>The answer you expect to the question of one stage, exact enough for a run to reject it. You set it with the agent when the stage starts</td></tr><tr><td>Decision</td><td>A choice that later work must follow and that could change a result</td></tr><tr><td>Progress entry</td><td>A note of what a step of work found and where it stands</td></tr><tr><td>Spec</td><td>What the code must do, and how we will know it is right</td></tr><tr><td>Ticket</td><td>A small part of a spec that works from end to end</td></tr></table>`],
  limits: ['Known limits', `<ul><li>class-builder is experimental. Its review of the teaching can give different answers on the same lecture.</li><li>scientific-ideation changed much in v0.4.4 and v0.4.5, and the new version has not been tried in a real session yet.</li><li>literature-search cannot use Semantic Scholar without a key, or dblp.</li><li>In Claude Code, a global skill wins over a project skill with the same name. Remove an older global copy first.</li><li>With very many global skills, Codex may not pick a skill by itself. Type <code>$name</code> to start it.</li></ul>`],
  updates: ['Updates', `<pre>npx skills@latest update</pre><p>Then run <a href="#setup-research-harness">/setup-research-harness</a> again.</p>
<table><tr><th>Version</th><th>What changed</th></tr><tr><td>v0.4.5</td><td>/scientific-ideation writes the answer you expect, looks for papers for and against it, and splits the question into stages</td></tr><tr><td>v0.4.4</td><td>/scientific-ideation has a shorter interview. Test hypotheses are set when a stage of the plan starts</td></tr><tr><td>v0.4.3</td><td>A new skill, report-builder, writes a report on one experiment</td></tr><tr><td>v0.4.2</td><td>/scientific-ideation asks you to agree on one problem before the brainstorm</td></tr><tr><td>v0.4.1</td><td>The code review has two reviewers and no longer computes results a second time</td></tr><tr><td>v0.4.0</td><td>New style of the site. scientific-grilling-with-docs is gone: use /grilling. If it is still in your project, run <code>npx skills@latest remove scientific-grilling-with-docs</code></td></tr><tr><td>v0.3.5</td><td>Three faults corrected in the hooks and the steps with sub-agents</td></tr><tr><td>v0.3.4</td><td>Faults from two audits corrected; each spec has its own branch</td></tr><tr><td>v0.3.0</td><td>Six new skills that take a design to tested code</td></tr><tr><td>v0.2.0</td><td>New design of the site</td></tr></table>`],
};

const GROUPS = [
  ['Getting started', 'See an example, install once, then find your way.', ['example', 'install', 'setup-research-harness', 'which']],
  ['Plan and read', 'Find the question and learn the subject.', ['scientific-ideation', 'literature-search', 'class-builder']],
  ['Build and check', 'From an experiment idea to checked code, in order.', ['spec', 'grilling', 'scientific-to-spec', 'scientific-to-tickets', 'scientific-implement-spec', 'scientific-implement', 'scientific-code-review', 'scientific-tdd']],
  ['Project memory', 'What the project keeps between sessions.', ['scientific-context', 'research-kb', 'folder', 'hooks']],
  ['Help', 'Words, limits and versions.', ['words', 'limits', 'updates']],
];

const SITUATIONS = [
  ['Start', [['I am new here', 'install'], ['I installed the skills', 'setup-research-harness'], ['I have an idea but no plan', 'scientific-ideation'], ['My project already has code and results, but no written plan', 'scientific-ideation']]],
  ['Learn', [['I need papers on a question', 'literature-search'], ['I have a DOI or an arXiv ID to add', 'literature-search'], ['I must learn a subject from papers', 'class-builder']]],
  ['Decide', [['I am about to run an experiment', 'grilling']]],
  ['Build', [['The design is agreed and I want code', 'scientific-to-spec'], ['I have a spec', 'scientific-to-tickets'], ['I have tickets, build them all', 'scientific-implement-spec'], ['I have one ticket or a small change', 'scientific-implement'], ['I want to fix a bug test-first', 'scientific-tdd']]],
  ['Check', [['I want a branch reviewed', 'scientific-code-review']]],
  ['Come back', [['I want to see where the project is', 'research-kb'], ['I do not know what to do next', 'research-kb'], ['I want something written down', 'scientific-context']]],
];

// The Example page. The project is invented; it shows no real result.
const STORY = [
  { t: 'Install', type: 'npx skills@latest add mperezcarrasco/research-harness', then: '/setup-research-harness', text: 'Run the first command in your own terminal, in the folder of the project. Then start your agent and type the second one. It shows the hooks it will add and waits for your yes. Then it offers to set the project up and asks where you save your runs.', skills: ['setup-research-harness'], files: ['.scientific-context.yaml', 'docs/progress/', 'docs/decisions/'] },
  { t: 'Agree on a plan', type: '/scientific-ideation', text: 'The agent reads your drill holes, samples and notes, and asks for your ideas before it gives its own. You pick a direction. It interviews you until the question, the answer you expect and the method are clear. Then it splits the question into stages.', say: ['Agent', 'What result would make you stop this project?'], skills: ['scientific-ideation'], files: ['docs/project.md', 'docs/ideation/'] },
  { t: 'Read what exists', type: 'Find papers on predicting rare earths in clay from airborne radiometry', text: 'You approve the search plan. The agent reads the papers in full and stores them with checked metadata. If the subject is new to you, ask for a class made from them.', skills: ['literature-search', 'class-builder'], files: ['docs/literature/', 'docs/classes/'] },
  { t: 'Decide before you run', type: '/grilling', text: 'The agent asks about each choice of the experiment and recommends an answer. A choice that can change a result becomes a decision, and the config names it.', say: ['Agent', 'How do we test the model: on random holes, or on whole zones it has not seen? I recommend whole zones, because holes close together look alike and make the model seem better than it is.'], skills: ['grilling'], files: ['docs/glossary.md', 'docs/decisions/D001-….md'] },
  { t: 'Build it', type: '/scientific-to-spec', then: '/scientific-to-tickets, then /scientific-implement-spec', text: 'Stay in the same session for the spec and the tickets. The spec says what the code must do and which known answers it must reach. The tickets split the work. The agents build on a branch and stop when a choice could change a result.', skills: ['scientific-to-spec', 'scientific-to-tickets', 'scientific-implement-spec', 'scientific-implement', 'scientific-tdd'], files: ['docs/specs/T1.2-zone-model/spec.md', 'docs/specs/T1.2-zone-model/tickets/'] },
  { t: 'Check the result', type: 'Yes, merge it', text: 'Before it asks for the merge, the agent gives you two reviews: the code against your standards, with the faults that corrupt a result without an error, and the code against the spec. You read them and decide.', skills: ['scientific-code-review'], files: [] },
  { t: 'Come back next week', type: 'Where were we?', text: 'The agent recorded what the run showed. A new session starts with a brief: where each task stands, what comes next, and the current choices. To see it yourself, open the site with <a href="#research-kb">/research-kb</a>.', skills: ['scientific-context', 'research-kb'], files: ['docs/progress/P001-….md', 'docs/topics.md', 'docs/index.md', 'site/'] },
];

const REPO = 'https://github.com/mperezcarrasco/research-harness';
const TAG = { 'class-builder': 'experimental' };
const FROM_POCOCK = { // which skills come from his, as in the Licenses section of the README
  same: ['grilling', 'scientific-to-spec', 'scientific-to-tickets', 'scientific-implement', 'scientific-implement-spec', 'scientific-tdd', 'scientific-code-review'],
  start: ['scientific-context', 'scientific-ideation'],
  parts: ['class-builder'],
};
