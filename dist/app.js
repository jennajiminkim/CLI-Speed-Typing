const $=id=>document.getElementById(id);
// Public-safe fictional practice set. The same fixed sequence is used for every local playtest.
const bank=[['EASY','node alpha'],['NORMAL','route preview --node alpha'],['EASY','link ready'],['NORMAL','packet trace --path blue'],['HARD','network preview --from alpha --to delta'],['NORMAL','signal check --zone violet'],['EASY','core ready'],['HARD','topology inspect --layer demo --mode quiet'],['NORMAL','path select --node beta'],['HARD','network preview --from beta --to gamma']];
const engineScript=document.createElement('script');engineScript.src='engine.js';engineScript.onload=init;document.head.append(engineScript);
// Lobby coordinates measured from reference_home_light.png, relative to (20, 140).
// Device SVGs remain external, byte-identical approved assets; only uniform placement.
const lobbyDevices = [
  { name:'Switch', asset:'switch', x:50, y:174, width:260, height:180 },
  { name:'Router', asset:'router', x:280, y:294, width:400, height:290 },
  { name:'Client', asset:'client', x:71, y:542, width:242, height:232 },
  { name:'Linux Server', asset:'linux-server', x:695, y:492, width:230, height:305 },
  { name:'Internet', asset:'internet', x:730, y:180, width:175, height:175 },
  { name:'Secret Core', asset:'secret-core', x:415, y:43, width:155, height:149 }
];
const lobbyRoutes = [
  { name:'switch-router', d:'M199 314 V329 L370 414', socketLead:'M199 295 V314' },
  { name:'router-internet', d:'M624 427 L795 340.58', socketLead:'M795 340.58 L814 330.98 V319.5' },
  { name:'router-client', d:'M403 540.5 V549 L220 642' },
  { name:'router-server', d:'M574 532.2 V555 L732 634' }
];
const lobbyPackets = [
  { route:'switch-router', x:242, y:350, color:'green' },
  { route:'switch-router', x:299, y:378, color:'blue' },
  { route:'router-internet', x:691, y:393.1, color:'green' },
  { route:'router-internet', x:728, y:374.4, color:'blue' },
  { route:'router-client', x:349, y:576.4, color:'green' },
  { route:'router-client', x:301, y:600.8, color:'blue' },
  { route:'router-server', x:612, y:574, color:'green' },
  { route:'router-server', x:666, y:601, color:'blue' }
];
// Animation metadata only: physical Router-outward order, independent of DOM order.
const lobbyGlowBranches = [
  { route:'switch-router', outwardX:-1 },
  { route:'router-client', outwardX:-1 },
  { route:'router-internet', outwardX:1 },
  { route:'router-server', outwardX:1 }
];
function lobbyGlowStyle(packet) {
  const branchIndex = lobbyGlowBranches.findIndex(b => b.route === packet.route);
  const branch = lobbyGlowBranches[branchIndex];
  const outward = lobbyPackets.filter(p => p.route === packet.route)
    .slice().sort((a,b) => branch.outwardX * (a.x-b.x));
  return `--glow-branch:${branchIndex};--glow-order:${outward.indexOf(packet)};color:var(--${packet.color})`;
}
$('homeMap').innerHTML=`<svg class="lobbyTopology" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid meet" role="img" aria-label="아이소메트릭 네트워크 토폴로지">
  <g class="links lobbyRoutes" stroke-linejoin="round" stroke-linecap="round">
    ${lobbyRoutes.map(r=>`<path data-route="${r.name}" d="${r.d}"/>`).join('')}
    <path class="coreUplink" d="M488 162 V354" stroke-dasharray="7 7"/>
  </g>
  <g class="lobbyPackets">${lobbyPackets.map(p=>`<rect data-route="${p.route}" style="${lobbyGlowStyle(p)}" x="${p.x-6}" y="${p.y-6}" width="12" height="12" fill="var(--${p.color})"/>`).join('')}</g>
  <g class="lobbyDevices">${lobbyDevices.map(d=>`<g data-device="${d.asset}" aria-label="${d.name}"><image class="lobbyDeviceLight" href="assets/${d.asset}-light.svg" x="${d.x}" y="${d.y}" width="${d.width}" height="${d.height}" preserveAspectRatio="xMidYMid meet"/><image class="lobbyDeviceNight" href="assets/${d.asset}-night.svg" x="${d.x}" y="${d.y}" width="${d.width}" height="${d.height}" preserveAspectRatio="xMidYMid meet"/></g>`).join('')}</g>
  <g class="links lobbySocketLeads">
    ${lobbyRoutes.filter(r => r.socketLead).map(r => `<path d="${r.socketLead}" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}
    <path class="coreUplink" d="M488 162 V190" stroke-dasharray="7 7"/>
  </g>
  <g class="lobbyCallouts" fill="none" stroke-linejoin="round">
    <path class="labelLine" d="M97 161 L81 209 L110 234"/>
    <path class="labelLine" d="M537 260 L490 346"/>
    <path class="labelLine" d="M83 537 L71 581 L94 595"/>
    <path class="labelLine" d="M851 154 L832 192"/>
    <path class="labelLine" d="M892 504 L878 540"/>
    <path class="coreCallout" d="M534 109 L547 103 L563 66 L573 63"/>
  </g>
  <g class="lobbyCalloutPins">
    <rect x="91" y="155" width="11" height="11" fill="var(--blue)"/>
    <rect x="532" y="255" width="11" height="11" fill="var(--green)"/>
    <rect x="77" y="532" width="11" height="11" fill="var(--blue)"/>
    <rect x="847" y="150" width="8" height="8" fill="var(--blue)"/>
    <rect x="886" y="498" width="11" height="11" fill="var(--blue)"/>
  </g>
  <g class="lobbyLabels">
    <text x="112" y="167">SWITCH</text>
    <text x="550" y="266">ROUTER</text>
    <text x="98" y="543">CLIENT</text>
    <text x="862" y="159">INTERNET</text>
    <text x="906" y="510">LINUX</text><text x="906" y="536">SERVER</text>
    <text x="582" y="70">SECRET CORE NODE</text>
    <rect x="556" y="279" width="94" height="28" rx="3" fill="var(--green)"/>
    <text class="lobbyStatus activeStatus" x="566" y="300">ACTIVE</text>
    <rect x="582" y="80" width="94" height="27" rx="3" fill="var(--violet)"/>
    <text class="lobbyStatus lockedStatus" x="592" y="101">LOCKED</text>
    <text x="582" y="130" class="nodeNote">1위 전용 · 서버 연동 예정</text>
  </g>
</svg>`;
function arenaArtwork(asset, x, y, width, height) {
  return ['light','night'].map(theme =>
    `<image class="arenaArt-${theme}" href="assets/${asset}-${theme}.svg" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet"/>`
  ).join('');
}
$('leftDevice').innerHTML = `<svg viewBox="0 0 230 510" aria-hidden="true">
  <path class="links" d="M55 38H32L23 66L58 105M54 320H25L15 348L82 377"/>
  <text x="61" y="43">SWITCH</text><text x="60" y="325">ROUTER</text>
  ${arenaArtwork('switch', 4, 56, 212, 147)}
  ${arenaArtwork('router', 0, 340, 230, 167)}
</svg>`;
$('rightDevice').innerHTML = `<svg viewBox="0 0 230 350" aria-hidden="true">
  <path class="links" d="M96 31H72L62 67L91 95"/>
  <text x="103" y="36">LINUX</text><text x="103" y="55">SERVER</text>
  ${arenaArtwork('linux-server', 35, 70, 184, 244)}
</svg>`;
if (typeof ResizeObserver === 'function') {
  const arenaField = document.querySelector('#arena .playfield');
  const arenaLeftArt = $('leftDevice').querySelector('svg');
  const arenaRightArt = $('rightDevice').querySelector('svg');
  const arenaPanels = [...arenaField.querySelectorAll('.commandPanel, .ghost')];
  arenaField.insertAdjacentHTML('afterbegin', `<svg id="arenaRoutes" aria-hidden="true">
    <defs><mask id="arenaPanelOcclusion" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
      <rect width="100%" height="100%" fill="white"/>
      <rect/><rect/>
    </mask></defs>
    <g mask="url(#arenaPanelOcclusion)">
      <g class="links" stroke-linejoin="round">
        <path id="arenaSwitchBranch"/>
        <path id="arenaRouterBranch"/>
        <path id="arenaServerBranch"/>
      </g>
      <g fill="var(--green)">
        <rect class="arenaRouteMarker"/><rect class="arenaRouteMarker"/><rect class="arenaRouteMarker"/>
      </g>
    </g>
  </svg>`);
  const arenaRouteLayer = $('arenaRoutes');
  const arenaMarkers = arenaRouteLayer.querySelectorAll('.arenaRouteMarker');
  const arenaPanelMasks = [...$('arenaPanelOcclusion').querySelectorAll('rect')].slice(1);

  // The end points live in the existing device viewBoxes. Project them into
  // the route layer when the arena grid or the measured panel edges resize.
  function alignArenaRoute() {
    if (!arenaLeftArt.clientWidth || !arenaRightArt.clientWidth) return;
    const inverse = arenaRouteLayer.getScreenCTM().inverse();
    const anchor = (art, x, y) => new DOMPoint(x, y)
      .matrixTransform(art.getScreenCTM()).matrixTransform(inverse);
    const switchPort = anchor(arenaLeftArt, 133, 150);
    const router = anchor(arenaLeftArt, 187, 400.4);
    const server = anchor(arenaRightArt, 64.9, 188);

    const [command] = arenaPanels.map((panel, i) => {
      const box = panel.getBoundingClientRect();
      const topLeft = new DOMPoint(box.left, box.top).matrixTransform(inverse);
      const bottomRight = new DOMPoint(box.right, box.bottom).matrixTransform(inverse);
      const radius = parseFloat(getComputedStyle(panel).borderTopLeftRadius);
      const mask = arenaPanelMasks[i];
      mask.setAttribute('x', topLeft.x);
      mask.setAttribute('y', topLeft.y);
      mask.setAttribute('width', bottomRight.x - topLeft.x);
      mask.setAttribute('height', bottomRight.y - topLeft.y);
      mask.setAttribute('rx', radius);
      return { left: topLeft.x, top: topLeft.y, right: bottomRight.x, bottom: bottomRight.y };
    });

    // Trace from reference_gameplay_light.png (1585 × 992):
    // Switch (159,460) → (159,511) → J (285,582).
    // Router (186,688) → (215,674) → (215,626) → J.
    // Server (1378,651) enters COMMAND at (1299,607).
    const junctionX = command.left + 1;
    const junctionY = Math.max(command.top + 16, Math.min(command.bottom - 16,
      switchPort.y + (router.y - switchPort.y) * 122 / 228));
    const switchBendY = switchPort.y + (junctionY - switchPort.y) * 51 / 122;
    const routerBendX = router.x + (junctionX - router.x) * 29 / 99;
    const routerRise = router.y - junctionY;
    const routerLowerY = router.y - routerRise * 14 / 106;
    const routerUpperY = junctionY + routerRise * 44 / 106;
    const serverEdgeY = Math.max(command.top + 16, Math.min(command.bottom - 16,
      server.y - (server.x - command.right) * 44 / 79));

    $('arenaSwitchBranch').setAttribute('d',
      `M${switchPort.x} ${switchPort.y} V${switchBendY} L${junctionX} ${junctionY}`);
    $('arenaRouterBranch').setAttribute('d',
      `M${router.x} ${router.y} L${routerBendX} ${routerLowerY} V${routerUpperY} L${junctionX} ${junctionY}`);
    $('arenaServerBranch').setAttribute('d',
      `M${junctionX} ${junctionY} L${command.right} ${serverEdgeY} L${server.x} ${server.y}`);

    function placeMarker(marker, art, x1, y1, x2, y2, fraction) {
      const size = anchor(art, 8, 0).x - anchor(art, 0, 0).x;
      marker.setAttribute('width', size);
      marker.setAttribute('height', size);
      marker.setAttribute('x', x1 + (x2 - x1) * fraction - size / 2);
      marker.setAttribute('y', y1 + (y2 - y1) * fraction - size / 2);
    }
    placeMarker(arenaMarkers[0], arenaLeftArt, switchPort.x, switchBendY, junctionX, junctionY, .24);
    placeMarker(arenaMarkers[1], arenaLeftArt, routerBendX, routerUpperY, junctionX, junctionY, .59);
    placeMarker(arenaMarkers[2], arenaRightArt, command.right, serverEdgeY, server.x, server.y, .33);
  }
  const arenaRouteObserver = new ResizeObserver(alignArenaRoute);
  [arenaField, arenaLeftArt, arenaRightArt, ...arenaPanels].forEach(node => arenaRouteObserver.observe(node));
}
function init(){
 const e=new TypingEngine();let view='lobby',best=0,wasPractice=false,lastJudgment='READY',anchor=0,wall=0;
  let officialRun=null, officialFailed=false, officialFinal=null, officialQueue=Promise.resolve();
  let rankedStarting=false, runGeneration=0;
 const now=()=>anchor+Math.max(performance.now()-anchor,Date.now()-wall);
 function dateKey(){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());return ['year','month','day'].map(type=>parts.find(p=>p.type===type).value).join('-')}
 let bestKey='';
 const todayBestKey=()=>`cli-speedrun-best-v1:${dateKey()}`;
 function readBest(key){
  try{const stored=Number(localStorage.getItem(key));if(Number.isFinite(stored)&&stored>0)return stored}catch{}
  return 0;
 }
 function loadBest(){bestKey=todayBestKey();best=readBest(bestKey);$('best').textContent=best?formatTime(best):'—'}
 const formatTime=value=>{const centis=Math.floor(Math.max(0,value)*100),minutes=Math.floor(centis/6000),seconds=Math.floor(centis/100)%60,cs=centis%100;return `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}.${String(cs).padStart(2,'0')}`};
 loadBest();
 function focus(){if(e.status==='running'&&!$('exitDialog').open&&!$('settingsDialog').open)$('typing').focus({preventScroll:true})}
 function theme(n){document.body.classList.toggle('night',n);$('light').setAttribute('aria-pressed',!n);$('night').setAttribute('aria-pressed',n);$('themeName').textContent=n?'NIGHT':'LIGHT';try{localStorage.setItem('cli-theme',n?'night':'light')}catch{}}
 try{theme(localStorage.getItem('cli-theme')==='night')}catch{}
 $('light').onclick=()=>theme(false);$('night').onclick=()=>theme(true);
 function show(name){if(name==='lobby')loadBest();view=name;document.body.dataset.view=name;$('screenLabel').textContent=name==='arena'?'TYPING ARENA':'NETWORK LOBBY';for(const id of ['lobby','arena','result'])$(id).hidden=id!==name;document.querySelector('nav').hidden=name==='arena';$('screenLabel').style.display=name==='arena'?'block':'none';$('exit').hidden=name!=='arena';window.scrollTo(0,0)}
 function target(){return bank[e.index]?.[1]||''}
 function wrong(){return [...e.value].some((c,i)=>c!==target()[i])}
 function drawTarget(){const frag=document.createDocumentFragment();[...target()].forEach((c,i)=>{const span=document.createElement('span');span.textContent=c;if(i<e.value.length)span.className=e.value[i]===c?'correct':'incorrect';frag.append(span)});if(e.value.length>target().length){const extra=document.createElement('span');extra.className='incorrect';extra.textContent=e.value.slice(target().length);frag.append(extra)}$('commandText').replaceChildren(frag)}
 function command(){if(e.index>=bank.length)return;const [level]=bank[e.index];$('commandLabel').textContent=`COMMAND ${String(e.index+1).padStart(2,'0')}/10 · ${level}`;$('typing').value='';drawTarget()}
 function judgment(text){const status=$('feedback');if(status.textContent!==text)status.textContent=text}
 function render(){const secs=e.seconds(now()),progress=e.index/bank.length*100;$('time').textContent=formatTime(secs);$('timeBar').style.width=`${progress}%`;$('timeBar').setAttribute('aria-valuenow',String(e.index));$('commandProgress').textContent=`${String(e.index).padStart(2,'0')} / 10`;$('score').textContent=Math.round(e.metrics().score);$('accuracy').textContent=(e.metrics().accuracy*100).toFixed(1)+'%';$('combo').textContent='×'+e.combo;$('youChars').textContent=`${e.index}/10`;$('youMarker').style.left=progress+'%';$('typing').disabled=e.status!=='running';$('practiceNotice').hidden=!e.practice;$('modeLabel').textContent=e.practice?'PRACTICE SPEEDRUN · MIXED':'DAILY SPEEDRUN · MIXED'}
 function start(practice=false){loadBest();wasPractice=practice;runGeneration++;officialRun=null;officialFailed=false;officialFinal=null;officialQueue=Promise.resolve();rankedStarting=false;
    anchor=performance.now();wall=Date.now();e.reset();e.practice=practice;e.status='countdown';e.started=anchor+3000;lastJudgment='READY';show('arena');command();judgment('READY');$('inputState').textContent='직접 입력 · Enter로 제출';$('countdown').hidden=false;$('countdownValue').textContent='3';render()}
  function enterRunning(){
    e.status='running';e.started=now();$('countdown').hidden=true;render();focus();
  }
  function beginOfficialOrLocal(){
    if(rankedStarting)return;
    rankedStarting=true;
    const generation=runGeneration;
    if(e.practice || !window.CLI_RANKED){enterRunning();return}
    $('countdownValue').textContent='VERIFYING';
    window.CLI_RANKED.start().then(id=>{
      if(generation!==runGeneration||e.status!=='countdown')return;
      officialRun=id;
      enterRunning();
      $('inputState').textContent=id?'서버 공식 기록 검증 진행 중':'로컬 플레이 · 공식 기록 미연결';
    }).catch(()=>{
      if(generation!==runGeneration||e.status!=='countdown')return;
      officialFailed=true;enterRunning();
      $('inputState').textContent='서버 연결 실패 · 로컬 기록으로만 진행';
    });
  }
 function finish(stopped=false,finishedAt=now()){e.finish(finishedAt);$('countdown').hidden=true;$('exitDialog').close();const m=e.metrics(),complete=!stopped&&e.index===bank.length,eligible=complete&&!e.practice;let newBest=false;if(eligible&&(!best||e.elapsed<best)){best=e.elapsed;newBest=true;try{localStorage.setItem(bestKey,String(best))}catch{}$('best').textContent=formatTime(best)}
  $('resultTitle').textContent=stopped?'SESSION ENDED':complete?(e.practice?'PRACTICE COMPLETE':'SPEEDRUN COMPLETE'):'RUN INCOMPLETE';
  $('resultDetail').textContent=complete?'10개 명령어 완료':`${e.index}/10개 완료 · 미완주 기록은 저장하지 않습니다.`;
  $('finalScore').textContent=complete?formatTime(e.elapsed):'—';
  const todayBest=readBest(todayBestKey());
  $('resultBest').textContent=todayBest?formatTime(todayBest):'—';
  $('resultStats').innerHTML=`<div><small>ACCURACY</small><b>${(m.accuracy*100).toFixed(1)}%</b></div><div><small>COMMANDS</small><b>${e.index}/10</b></div><div><small>BEST COMBO</small><b>×${e.maxCombo}</b></div>`;
  const recordStatus=$('recordStatus');
  recordStatus.dataset.newBest=String(newBest);
  recordStatus.textContent=stopped?'중도 종료 · 기록에 반영하지 않았습니다.':!complete?'미완주 · 기록에 반영하지 않았습니다.':e.practice?'연습 기록 · 오늘의 최고 기록에 반영하지 않았습니다.':newBest?'NEW PERSONAL BEST':'완주 · 오늘의 최고 기록 유지';
  show('result');
  $('resultMode').textContent='PLAYTEST RESULT';
  $('resultRank').textContent='—';
  $('resultRankStatus').textContent='친구 랭킹 미연결';
  $('resultDisclaimer').textContent='완주 기록은 로컬 검증용이며 서버 검증된 공식 랭킹이 아닙니다.';
  const completedRun=officialRun,generation=runGeneration;
  if(eligible&&completedRun){
    $('resultRankStatus').textContent='서버 확인 중…';
    officialQueue.then(async()=>{
      if(generation!==runGeneration || view!=='result')return;
      if(officialFailed || !officialFinal || !officialFinal.complete)throw new Error('not_verified');
      const verified=officialFinal;
      $('resultMode').textContent='SERVER VERIFIED RESULT';
      $('finalScore').textContent=formatTime(verified.elapsed_ms/1000);
      $('resultDisclaimer').textContent='공식 서버 기록 · 서버 수신 시각으로 측정하며 네트워크 지연이 포함될 수 있습니다.';
      $('resultRankStatus').textContent='초대 회원 공식 기록';
      try {
        const rank=await window.CLI_RANKED.rankFor(verified.seoul_day);
        if(generation!==runGeneration || view!=='result')return;
        if(rank){$('resultRank').textContent='#'+rank.rank;$('resultRankStatus').textContent='오늘의 친구 랭킹';}
        else {$('resultRankStatus').textContent='공식 기록 저장됨 · 순위 확인 필요';}
      } catch {
        if(generation!==runGeneration || view!=='result')return;
        $('resultRankStatus').textContent='공식 기록 저장됨 · 순위 조회 실패';
      }
    }).catch(()=>{
      if(generation!==runGeneration || view!=='result')return;
      $('resultRankStatus').textContent='서버 검증 실패 · 로컬 기록만 유지';
    });
  } else if(eligible && officialFailed){
    $('resultRankStatus').textContent='서버 검증 불가 · 로컬 기록만 유지';
  }
 }
 function requestExit(){if(view==='arena')$('exitDialog').showModal();else show('lobby')}
 $('start').onclick=()=>start();$('practice').onclick=()=>start(true);$('retry').onclick=()=>start(wasPractice);$('back').onclick=()=>show('lobby');$('home').onclick=requestExit;$('exit').onclick=requestExit;$('cancelExit').onclick=()=>{$('exitDialog').close();focus()};$('confirmExit').onclick=()=>finish(true);$('exitDialog').addEventListener('close',focus);
 $('typing').addEventListener('input',ev=>{if(e.status!=='running')return;e.input(ev.target.value,target());drawTarget();judgment(wrong()?'ERROR':lastJudgment);$('inputState').textContent=wrong()?'표시된 오류를 수정해주세요':'Enter로 제출';render()});
 $('typing').addEventListener('paste',ev=>{ev.preventDefault();$('inputState').textContent='붙여넣기 대신 직접 입력해주세요.'});$('typing').addEventListener('drop',ev=>ev.preventDefault());
 $('typing').addEventListener('keydown',ev=>{if(ev.key!=='Enter'||ev.isComposing)return;ev.preventDefault();if(e.status!=='running')return;
    const submittedAt=now(),submittedCommand=target(),result=e.submit(submittedCommand);
    if(!result){$('inputState').textContent='문구를 끝까지 정확하게 입력해주세요.';return}
    if(officialRun&&!e.practice&&!officialFailed){
      const runId=officialRun,step=e.index,generation=runGeneration;
      officialQueue=officialQueue.then(async()=>{
        if(generation!==runGeneration||officialFailed)return;
        const receipt=await window.CLI_RANKED.step(runId,step,submittedCommand);
        if(generation!==runGeneration)return;
        if(step===bank.length)officialFinal=receipt;
      }).catch(()=>{
        if(generation===runGeneration)officialFailed=true;
      });
    }
    lastJudgment=result.toUpperCase();judgment(lastJudgment);
    if(e.index===bank.length){finish(false,submittedAt);return}
    command();$('inputState').textContent='다음 문구를 입력하세요';render();
  });
 $('records').onclick=()=>window.location.assign('leaderboard.html');$('archive').onclick=()=>{$('recordText').textContent='Command Collection과 BOSS COMMAND는 현재 버전에 연결되어 있지 않습니다.';$('recordsDialog').showModal()};$('closeRecords').onclick=()=>$('recordsDialog').close();
 setInterval(()=>{if(view!=='arena')return;if(e.status==='countdown'){const left=e.started-now();$('countdownValue').textContent=Math.max(1,Math.ceil(left/1000));if(left<=0)beginOfficialOrLocal()}if(e.status==='running')render()},50);show('lobby');
}
