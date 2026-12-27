// Render the article on #spec. Examples use invented readings in ppm.
function specArticle() {
  let mode = 0, problem = 0;
  const article = document.createElement('article');
  article.id = 'lesson';
  article.addEventListener('click', handleArticle);
  function handleArticle(event) {
    const button = event.target.closest('#lesson .controls button');
    if (!button) return;
    if ('mode' in button.dataset) {
      mode = Number(button.dataset.mode);
      document.getElementById('map').innerHTML = flow(mode);
    } else {
      problem = Number(button.dataset.problem);
      document.getElementById('reading').innerHTML = reading();
    }
    for (const item of button.parentNode.children) item.setAttribute('aria-pressed', String(item === button));
  }
  const S = link;
  const sources='<a href="https://github.com/mattpocock/skills/tree/349eb107553f051004ac8fb48323ba4e0e804193/skills">Matt Pocock’s skills (349eb10)</a>'
  const opening='<blockquote>“Write a script that subtracts the background CO₂ concentration from each station.”</blockquote><p>Which station measures the background? What if its reading is missing, or its clock is an hour ahead? The script can run and give a plausible answer in every case.</p>'
  const intro='<p>In software engineering, a <b>specification</b> describes what the code must do and how to check it. In spec-driven development, you agree on that description before coding. It guides the work and gives reviewers a way to check it.</p><p>We adapted '+sources+' for research. Follow an invented study of the CO₂ in a city to see what changes.</p>'
  const role=['human','agent','subagent']
  const legend='<div class="legend"><span>Researcher</span><span>Main agent</span><span>Subagent</span></div>'
  const flows=[
   [['Prompt',0],['Write code',1],['Inspect',0],['Happy?',0],['Use output',0]],
   [['Discuss',0],['Write spec',1],['Plan tickets',1],['Build',2],['Review',2]],
   [['Agree rule',0],['Spec + plan',1],['Build + test',2],['Run',1],['Review',2]],
   [['Write test',2],['See it fail',2],['Write code',2],['See it pass',2],['Refactor',2]]
  ]
  const loops=['No · revise the prompt','Mismatch · revisit the spec or code','Open scientific choice · ask the researcher','Next behaviour · repeat']
  const captions=[
   'A quick check might catch a crash. A plausible value from the wrong hour can slip through.',
   'A ticket is a small piece of work with its own check. Reviewers compare the finished code with the written requirements.',
   'Approve the spec and tickets before coding. The run uses real data. Two reviewers then read the code, one against your standards and one against the spec.',
   'Refactoring means simplifying the code while keeping the tests green. Run the tests again after each change.'
  ]
  let markerId=0
  function svg(body,height,label,cls=''){
   markerId++
   return `<svg class="${cls}" role="img" aria-label="${label}" viewBox="0 0 640 ${height}"><defs><marker id="arrow${markerId}" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#004a87"/></marker></defs>${body.replaceAll('@arrow','url(#arrow'+markerId+')')}</svg>`
  }
  const arrow=d=>`<path d="${d}" stroke="#004a87" stroke-width="1.6" fill="none" marker-end="@arrow"/>`
  const label=(x,y,t,c='#004a87')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-weight="550" font-size="15">${t}</text>`
  function box(x,y,t,r,w=104){
   const shape=r===0?`<path d="M${x-w/2} ${y}l12 -24h${w-24}l12 24 -12 24h-${w-24}Z" fill="#004a87"/>`:`<rect x="${x-w/2}" y="${y-22}" width="${w}" height="44" ${r===3?'stroke="#555" fill="white"':r===2?'rx="12" stroke="#111" stroke-dasharray="5 3" fill="white"':'fill="#111"'}/>`
   return shape+label(x,y+5,t,r>=2?'#111':'white')
  }
  function flow(n){
   const nodes=flows[n]
   let art=nodes.map(([t,r],i)=>{let x=60+i*130;return (i?arrow('M'+(x-76)+' 48h21'):'')+(t==='Happy?'?'<path d="M398 48L450 13L502 48L450 83Z" fill="#004a87"/>'+label(x,53,t,'white')+label(515,36,'Yes'):box(x,48,t,r))}).join('')
   const from=[450,580,320,580][n]
   art+=arrow('M'+from+' '+(n===0?84:72)+'V103H60V75')+label((from+60)/2,126,loops[n])
   return '<figure>'+svg(art,138,nodes.map(p=>p[0]).join(' → ')+'. '+loops[n],'wideFlow')+'<div class="mobileFlow">'+nodes.map(([t,r])=>'<div class="'+role[r]+'">'+t+'</div>').join('<strong>↓</strong>').replace('Happy?</div><strong>↓','Happy?</div><strong>↓ Yes')+'<strong>↶ '+loops[n]+'</strong></div>'+(n===3?'':legend)+'<figcaption>'+captions[n]+'</figcaption></figure>'
  }
  const choices=(key,items,active)=>'<div class="controls">'+items.map((t,i)=>`<button data-${key}="${i}" aria-pressed="${i===active}">${t}</button>`).join('')+'</div>'
  const flowNames=['Prompt only','With a spec','For research']
  const diagram=()=>'<div style="margin-top:16px">'+choices('mode',flowNames,mode)+'</div><div id="map">'+flow(mode)+'</div>'
  const spec=`<h2>What goes into the spec?</h2><p>In ${S('grilling')}, you choose the roof station as the background for this example. The agent asks how to handle gaps. You decide to stop if a matching reading is missing.</p>
  <div class="sheet"><div class="kicker">spec.md &nbsp; / &nbsp; Worked example</div><h3>Hourly CO₂ enhancement</h3>
  <div class="math">425 ppm − 410 ppm = 15 ppm</div>
  <table><tr><th>Problem</th><td>How far above or below the background is each station?</td></tr>
  <tr><th>Rule</th><td>Subtract the roof reading from the station reading for the same UTC hour. Both are in parts per million (ppm).</td></tr>
  <tr><th>Stop if</th><td>Either reading is missing, duplicated or non-finite. Report the station and hour.</td></tr>
  <tr><th>Known answer</th><td>At 09:00 UTC, the station reads 425 ppm and the roof reads 410 ppm. Hand subtraction gives 15 ppm.</td></tr>
  <tr><th>Test</th><td>Give the program hourly records and check its output table. This tests matching and subtraction. It cannot tell us whether the roof samples clean air.</td></tr></table></div>
  <p>Run ${S('scientific-to-spec')} in the same conversation. The agent drafts the agreed rules and asks where you want to test them. Here you can check the whole calculation through the output table.</p>`
  const split=(a,b,c,d,review=false)=>{
   const lines=arrow('M126 81H150V35H192')+arrow('M126 81H150V127H192')+arrow('M444 35H481V81H510')+arrow('M444 127H481V81H510')
   return '<figure>'+svg(lines+box(64,81,a,review?3:2,122)+box(318,35,b,2,248)+box(318,127,c,2,248)+box(575,81,d,1,124),164,[a,b,c,d].join(' · '),'wideFlow')+`<div class="mobileFlow"><div class="${review?'':'subagent'}">${a}</div><strong>↙ &nbsp; ↘</strong><div class="subagent">${b}</div><strong>and</strong><div class="subagent">${c}</div><strong>↘ &nbsp; ↙</strong><div class="agent">${d}</div></div>`+legend.replace('<span>Researcher</span>','')+'</figure>'
  }
  const tickets=`<h2>Which tasks can run together?</h2><p>${S('scientific-to-tickets')} splits the spec into tickets. Each delivers something you can test. You approve the spec and tickets and settle open choices before coding.</p>
  ${split('Pair by hour','A · Export station differences','B · Report unmatched hours','Test together')}
  <p>Once the program can pair readings, one agent can write the export and another can explain missing pairs. They can work in parallel if they edit separate files. The error report must still stop the run.</p>
  <p>${S('scientific-implement-spec')} gives each ticket to a fresh agent with its own copy of the code. The main agent brings their work together and runs the full test suite. A report that stops too late could leave a partial export even if each part passed alone.</p>
  <p>If two roof sensors appear in the data, which one counts? The affected work pauses for your decision. Unrelated tickets can continue.</p>`
  const tdd=`<h2>What does a failing test teach us?</h2><p>In test-driven development (TDD), the agent writes a check before implementing the behaviour. The implementer starts ${S('scientific-tdd')} for you.</p>${flow(3)}
  <p>First, expect 15 ppm from the hand calculation. Watch the test fail, implement subtraction and run it again. Now move the only roof reading to 10:00. A program that pairs rows by position still returns 15 ppm. The new test must fail until the program stops on the missing hour.</p>
  <p>Pocock already asks for an independent expected answer. We also put known answers in the spec and test data errors and physical bounds. Here a negative difference is possible. Clipping it to zero would change the result.</p>`
  const lab=()=>`<div class="sheet"><div class="kicker">Check it yourself · invented readings</div>${choices('problem',['Same hour','Shifted hour','Local plume'],problem)}
  <div id="reading" aria-live="polite">${reading()}</div></div>`
  function reading(){
   const roof=[410,410,421][problem], delta=425-roof
   return `<table><tr><th>Station</th><td>09:00 UTC</td><td>425 ppm</td></tr><tr><th>Roof</th><td>${problem===1?'10':'09'}:00 UTC</td><td>${roof} ppm</td></tr></table>
   <div class="math">425 − ${roof} = ${delta} ppm</div><p>Saved by a script that pairs rows in file order.</p>
   <p><b>Check by hand · ${problem===1?'Stop. No roof reading at 09:00.':delta+' ppm. The values agree.'}</b></p>
   <p>${['The rows happen to line up. Try moving the roof reading by an hour.','The script still reports 15 ppm. Match the timestamps and you find that the subtraction has no valid input pair. The code should have stopped.','Suppose exhaust reached the roof sensor. The subtraction is right, yet the roof may be a poor estimate of background air. What evidence would justify using it?'][problem]}</p>`
  }
  const review=`<h2>What does the review check?</h2><p>${S('scientific-code-review')} starts two reviewers that work separately. One checks the code against your standards and looks for faults that change a result without an error. The other compares the code with the spec.</p>
  ${split('Changed code','Your standards + silent faults','The agreed spec','Two reports',true)}
  <p>Neither reviewer computes the results again. The tests and the known answers of the spec are there to catch a wrong calculation. A wrong input that the run accepts, such as a shifted hour, is one of the faults the first reviewer looks for. Try the three cases by hand:</p>`
  const closeReview=`<p><b>You decide whether to merge.</b> A merge brings the reviewed code into the branch you started from. If a run takes longer than about ten minutes, the agent checks a subset first. After the merge you get the command of the full run, and the agent checks its output against the known answers of the spec.</p><p>Even when every check passes, a scientific question stays open. Does the roof measure the background air that matters for this study?</p>`
  const rows=[
  ['Discussion','The researcher settles the design.','Project hooks remind the agent to record decisions that matter later. During the interview, the agent delegates only broad searches.'],
  ['Specification','User stories describe the feature.','Write input and output units, equations, valid ranges, stop conditions, known answers and unresolved choices.'],
  ['Project record','Follow the project glossary and prior decisions.','Link the spec to a project task when available. Keep tickets beside it in the repository so the method travels with the code.'],
  ['Tickets','Split the work into testable pieces and track dependencies.','Give each ticket a check. Order tickets that edit the same file. Resolve open choices before approving the plan.'],
  ['Implementation','Fresh agents work on independent tickets.','Pause affected work if a choice could change a result. Record your answer in the spec and routine choices in the ticket. Check that agents load the intended code and data.'],
  ['Testing','Start with a failing test and use an independent expected value.','Check bounds, units, missing data and shifts in time. Move calculations you rely on out of exploratory notebooks and test them.'],
  ['Runs','Test the implementation.','Run the combined code on real inputs from a clean commit. Keep the config, seed and commit with the output. Check a subset first for long runs.'],
  ['Review','Check coding standards and agreement with the spec.','Look for silent errors such as dropped samples or a wrong input that the run accepts. Repeat affected runs after fixes.'],
  ['Handoff','Bring completed work together.','Show the reports and logged choices. Wait for your approval before merging locally. Review any deferred full run separately.']]
  const end=`<details><summary>What changed from Pocock’s skills?</summary><p class="note">Compared with ${sources}. These are instructions for the agent. You can inspect the code and run records to check that it followed them.</p><table class="compare"><tr><th>Pocock’s workflow</th><th>Our research adaptation</th></tr>${rows.map(([t,a,b])=>'<tr><td><b>'+t+'</b>'+a+'</td><td>'+b+'</td></tr>').join('')}</table></details>
  <h2>How much of this do I need?</h2><p><b>Exploring a notebook?</b> Try the idea freely. Move calculations you depend on into tested code.</p><p><b>One small, agreed change?</b> Use ${S('scientific-implement')} with the relevant spec or ticket.</p><p><b>Several connected changes?</b> Start with ${S('grilling')}, agree on the spec and tickets, then use ${S('scientific-implement-spec')}.</p>
  <p class="note">Diagram inspiration · <a href="https://www.youtube.com/watch?v=mViFYTwWvcM">IBM Technology on spec-driven development</a></p>`
  article.innerHTML = `<h1>Spec-driven development</h1>
    ${opening}${intro}<h2>How does the workflow change?</h2>${diagram()}
    ${spec}${tickets}${tdd}${review}${lab()}${closeReview}${end}`;
  return article;
}
