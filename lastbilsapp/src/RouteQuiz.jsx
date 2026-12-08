import {useEffect,useReducer,useRef,useState} from 'react';
import {initial,play,routeBetween,summary,recordQuestion} from './route-game';
import {corridors,defaultCorridor,stopsFor} from './route-corridors';
import {levels} from './route-levels';
import {routeStories} from './route-stories';
import {allPlaceStories} from './route-stories-all';
import {placeFacts} from './route-place-facts';
import {withLandscape} from './route-journey';
import './RouteQuiz.css';

const historyKey=mode=>'bilsemester.quiz.seen.v1.'+(mode==='demo'?'demo':'ride');
function readHistory(mode){
 try{
   const value=JSON.parse(window.localStorage.getItem(historyKey(mode))??'{}');
   if(!value||typeof value!=='object'||Array.isArray(value))return {};
   return Object.fromEntries(Object.entries(value).filter(([key,ids])=>key.includes(':')&&Array.isArray(ids)));
 }catch{return {};}
}
const modes={demo:'SIMULERING',gps:'GPS PÅ',manual:'MANUELLT'};
const initials=['A','B','C'];
const inhabitants=new Intl.NumberFormat('sv-SE');
const canSpeak=()=>typeof window!=='undefined'&&'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
const silence=()=>{if(canSpeak())window.speechSynthesis.cancel()};
function speak(text){
 if(!canSpeak())return;
 silence();
 const speech=new SpeechSynthesisUtterance(text);speech.lang='sv-SE';speech.rate=.96;
 window.speechSynthesis.speak(speech);
}
const narrative=t=>t.q+' '+t.a.map((a,i)=>initials[i]+': '+a+'.').join(' ');

function PlaceFacts({placeId,name,children}){
 const place=placeFacts[placeId];
 if(!place&&!children)return null;
 return <aside className="quiz-place-facts" aria-labelledby="quiz-place-title">
   <h3 id="quiz-place-title">Om {name}</h3>
   {place&&<p>{inhabitants.format(place.population)} invånare i {place.historical?'dåvarande tätorten':'tätorten'} <span>(SCB {place.year})</span></p>}
   {place?.person&&<p>{place.person}</p>}
   {children}
 </aside>;
}

function Feedback({question,selection}){
 const {a,correct,fact,more,placeId,name,kind}=question;
 const inline=Boolean(more&&!more.includes('\n')&&[fact,more].filter(Boolean).join(' ').length<=175);
 const explanation=inline?[fact,more].filter(Boolean).join(' '):fact;
 const exactStory=routeStories[question.id];
 const longExplanation=inline?null:more;
 // Exakta frågeberättelser går först. Om frågan redan har en egen lång
 // förklaring ska ett allmänt ortsfaktum inte blandas in i samma svar.
 const story=exactStory??(!longExplanation?allPlaceStories[placeId]:null);
 const expanded=[longExplanation,story?.text].filter(Boolean).join('\n\n');
 const detail=expanded?<More text={expanded} story={Boolean(story)}/>:null;
 return <>
   <div className="quiz-feedback">
     <p role="status"><strong>{selection===correct?'Rätt! En poäng.':'Rätt svar: '+a[correct]+'.'}</strong> {explanation}</p>
     {inline&&canSpeak()&&<button type="button" className="quiz-voice quiz-feedback-read" aria-label="Läs upp förklaringen" onClick={()=>speak(explanation)}>Läs upp</button>}
   </div>
   {kind==='landscape'?detail:<PlaceFacts placeId={placeId} name={name}>{detail}</PlaceFacts>}
 </>;
}

function More({text,story}){
 const [open,setOpen]=useState(false);
 return <div className="quiz-more">
   <button type="button" aria-expanded={open} aria-controls="quiz-extra-story" onClick={()=>setOpen(!open)}>{open?'Dölj förklaringen':'Berätta mer'}</button>
   <div id="quiz-extra-story" hidden={!open}>
     {text.split('\n\n').map((paragraph,i)=><p key={i}>{paragraph}</p>)}
     {canSpeak()&&<button type="button" className="quiz-voice" onClick={()=>speak(text)}>{story?'Läs upp berättelsen':'Läs upp förklaringen'}</button>}
   </div>
 </div>;
}

export default function RouteQuiz({onClose}){
 const [corridorId,setCorridorId]=useState(defaultCorridor);
 const towns=stopsFor(corridorId);
 const [from,setFrom]=useState(0),[to,setTo]=useState(towns.length-1);
 function selectCorridor(id){
   setCorridorId(id);setFrom(0);setTo(stopsFor(id).length-1);
 }
 const [team,setTeam]=useState(''),[voice,setVoice]=useState(false);
 const [level,setLevel]=useState('family'),[pace,setPace]=useState('all');
 const [game,dispatch]=useReducer(play,initial);
 const latestFix=useRef(null),history=useRef({}),historyMode=useRef(null),marked=useRef(null);
 const possible=routeBetween(from,to,corridorId);
 const previews=withLandscape(possible,corridorId);
 const totals=summary(game);
 const active=game.active===null?null:game.route[game.active];
 const useGps=game.phase==='ride'&&game.mode==='gps';
 const end=()=>{silence();dispatch({type:'finish'})};
 useEffect(()=>{
   if(!useGps)return undefined;
   if(!window.isSecureContext||!navigator.geolocation){dispatch({type:'gps-error',code:'unsupported'});return undefined;}
   let handle, generation=0, seenAt=0;
   const stop=()=>{
     generation++;latestFix.current=null;
     if(handle!==undefined){navigator.geolocation.clearWatch(handle);handle=undefined;}
   };
   const watch=(resumed=false)=>{
     const token=++generation;
     const startedAt=Date.now();
     const isCurrent=()=>token===generation&&document.visibilityState==='visible';
     if(resumed)dispatch({type:'gps-resumed'});
     try{
       handle=navigator.geolocation.watchPosition(
         position=>{
           if(!isCurrent())return;
           const now=Date.now(),at=position.timestamp;
           if(!Number.isFinite(at)||at<=seenAt||at<startedAt-1000||now-at>12000)return;
           seenAt=at;
           const {latitude,longitude,accuracy}=position.coords;
           const fix={latitude,longitude,accuracy};
           latestFix.current={position:fix,at};
           dispatch({type:'position',position:fix,at});
         },
         err=>{if(isCurrent()){latestFix.current=null;dispatch({type:'gps-error',code:err?.code});}},
         {enableHighAccuracy:true,maximumAge:0,timeout:14000});
     }catch{dispatch({type:'gps-error',code:'unsupported'});}
   };
   const sync=()=>{
     stop();
     if(document.visibilityState==='visible')watch(true);
     else dispatch({type:'gps-paused'});
   };
   document.addEventListener('visibilitychange',sync);
   if(document.visibilityState==='visible')watch();
   else dispatch({type:'gps-paused'});
   return()=>{document.removeEventListener('visibilitychange',sync);stop();};
 },[useGps]);
 useEffect(()=>()=>silence(),[]);
 useEffect(()=>{if(active&&voice)speak(narrative(active));},[active,voice]);
 useEffect(()=>{
   if(!active||active.id===marked.current)return;
   marked.current=active.id;
   const next=recordQuestion(history.current,active,game.level);
   if(next===history.current)return;
   history.current=next;
   try{window.localStorage.setItem(historyKey(historyMode.current),JSON.stringify(next));}catch{/* Resan fungerar även utan sparad historik. */}
 },[active,game.level]);
 function start(mode){
   if(!possible.length)return;
   if(voice)speak('Frågesporten är igång.');
   historyMode.current=mode;history.current=readHistory(mode);marked.current=null;
   dispatch({type:'start',mode,from,to,level,corridorId,pace,player:team,seen:history.current});
 }
 const stops=(list,results)=>(
   <ol className="quiz-stops">{list.map((t,i)=>{
     const flag=results?.[i];const label=flag==='passed'?'Passerad':flag==='correct'?'Rätt svar':flag==='incorrect'?'Besvarad':null;
     return <li key={t.name}><span>{t.name}</span>{label&&<small>{label}</small>}{t.kind==='landscape'&&<small>Bonus</small>}</li>;
   })}</ol>
 );
 return <div className="quiz-shell">
   <main className="quiz-main">
     <header className="quiz-top">
       {game.phase==='ride'?<span className="quiz-kicker">BILSEMESTER / FRÅGESPORT</span>:<button className="quiz-back" type="button" onClick={onClose}>Till Bilsemester</button>}
       <span className="quiz-tag">{game.phase==='ride'?modes[game.mode]:'RUTTPILOT'}</span>
     </header>
     {game.phase==='setup'&&<>
       <section className="quiz-hero">
         <p className="quiz-kicker">SVENSKA ORTER · FASTA RUTTER</p>
         <h1>Frågesport på vägen</h1>
         <p>En fråga om platsen när ni närmar er. Tre svar och en poäng om ni har rätt.</p>
         <div className="quiz-safety">Bara för passagerare. Med GPS, håll sidan öppen.</div>
       </section>
       <section className="quiz-card">
         <h2>Välj er rutt</h2>
         <label>Sträcka<select value={corridorId} onChange={e=>selectCorridor(e.target.value)}>
           {Object.entries(corridors).map(([id,c])=><option key={id} value={id}>{c.label} ({c.roads})</option>)}
         </select></label>
         <p className="quiz-subtle">Välj den väg ni tänker köra. Appen navigerar inte. Startort och slutort kan vara en delsträcka.</p>
         <div className="quiz-fields">
           <label>Startort<select value={from} onChange={e=>setFrom(Number(e.target.value))}>{towns.map((t,i)=><option key={t.name} value={i}>{t.name}</option>)}</select></label>
           <label>Slutort<select value={to} onChange={e=>setTo(Number(e.target.value))}>{towns.map((t,i)=><option key={t.name} value={i}>{t.name}</option>)}</select></label>
         </div>
         <button type="button" className="quiz-swap" onClick={()=>{setFrom(to);setTo(from);}}>Vänd riktning</button>
         <p className="quiz-subtle" role="status">{possible.length?possible.length+' frågor längs rutten.'+(previews.length>possible.length?' Dessutom en landskapsbonus.':''):'Välj två olika orter.'}</p>
         <fieldset className="quiz-levels"><legend>Svårighetsnivå</legend><div className="quiz-level-grid">
           {Object.entries(levels).map(([key,{label,description}])=><button type="button" aria-pressed={key===level} key={key} onClick={()=>setLevel(key)}>
             <strong>{label}</strong><small>{description}</small>
           </button>)}
         </div></fieldset>
         <label>Frågetakt med GPS<select value={pace} onChange={e=>setPace(e.target.value)}>
           <option value="all">Alla frågestopp</option><option value="quiet">Lugnt tempo · minst 15 min</option>
         </select></label>
         {pace==='quiet'&&<p className="quiz-subtle">Vissa orter hoppas över. I simuleringen kan ni ändå prova alla stopp.</p>}
         <label>Lagets namn (valfritt)<input value={team} maxLength={24} placeholder="Familjen" onChange={e=>setTeam(e.target.value)}/></label>
         {canSpeak()&&<label className="quiz-toggle"><input type="checkbox" checked={voice} onChange={e=>setVoice(e.target.checked)}/> Läs upp frågorna på svenska</label>}
         <div className="quiz-actions">
           <button className="quiz-solid" type="button" disabled={!possible.length} onClick={()=>start('gps')}>Starta med GPS</button>
           <button type="button" disabled={!possible.length} onClick={()=>start('demo')}>Prova hemma</button>
         </div>
         <p className="quiz-subtle">Prova hemma simulerar en ort i taget. GPS-data stannar i webbläsaren.</p>
         {possible.length>0&&<details><summary>Se frågestoppen</summary>{stops(previews)}</details>}
       </section>
     </>}
     {game.phase==='ride'&&<>
       <section className="quiz-card quiz-track">
         <h1>{game.route[0].name} till {game.route.at(-1).name}</h1>
         <div className="quiz-metrics"><span><strong>{totals.score}</strong> poäng</span><span>{totals.answered} av {game.route.length} besvarade</span></div>
         <progress aria-label="Besvarade frågor" max={game.route.length} value={totals.answered}/>
         <p className="quiz-subtle" role="status">{game.status}</p><p className="quiz-subtle quiz-level-now">Nivå: {levels[game.level]?.label}</p>
       </section>
       {active?<section key={active.id} className="quiz-card question-card" aria-label="Aktuell fråga">
         <div className="quiz-kicker">{active.kind==='landscape'?'Landskapsbonus · '+active.name:active.name}</div>
         <h2>{active.q}</h2>
         {canSpeak()&&game.selection===null&&<button type="button" className="quiz-voice" onClick={()=>speak(narrative(active))}>Läs upp frågan</button>}
         <div className="quiz-answers">
           {active.a.map((answer,i)=>{
             const result=game.selection===null?'':i===active.correct?'correct':i===game.selection?'incorrect':'';
             return <button type="button" key={answer} data-result={result} disabled={game.selection!==null} onClick={()=>dispatch({type:'answer',choice:i})}>
               <b>{initials[i]}</b><span>{answer}</span>{result&&<small>{result==='correct'?'Rätt':'Fel'}</small>}
             </button>;
           })}
         </div>
         {game.selection!==null&&<>
           <Feedback question={active} selection={game.selection}/>
           <button type="button" className="quiz-solid" onClick={()=>{silence();dispatch({type:'continue'});const fix=latestFix.current;if(useGps&&document.visibilityState==='visible'&&fix&&Date.now()-fix.at<12000)dispatch({type:'position',position:fix.position,at:fix.at});}}>Fortsätt</button>
         </>}
       </section>:<section className="quiz-card quiz-next">
         {game.mode==='gps'?<p>Nästa fråga öppnas när ni närmar er ett frågestopp på rutten.</p>:
           <button type="button" className="quiz-solid" onClick={()=>dispatch({type:'next'})}>{game.mode==='demo'?'Simulera nästa ort':'Öppna nästa ort manuellt'}</button>}
         {game.mode==='gps'&&<button type="button" onClick={()=>dispatch({type:'manual'})}>Fortsätt manuellt</button>}
         {game.mode==='manual'&&<button type="button" onClick={()=>dispatch({type:'gps-retry'})}>Försök med GPS igen</button>}
       </section>}
       <section className="quiz-card quiz-bottom">
         <details><summary>Orterna på rutten</summary>{stops(game.route,game.results)}</details>
         <button type="button" onClick={end}>Avsluta och visa resultat</button>
       </section>
     </>}
     {game.phase==='finish'&&<section className="quiz-card quiz-finish">
       <p className="quiz-kicker">RESAN ÄR SLUT</p><h1>{game.player}</h1>
       <p className="quiz-score">{totals.score} / {game.route.length}</p>
       <p>{totals.answered} besvarade frågor{totals.passed?' · '+totals.passed+' frågestopp passerades utan fråga':''}.</p>
       <button className="quiz-solid" type="button" onClick={()=>dispatch({type:'reset'})}>Spela igen</button>
       <button type="button" onClick={onClose}>Tillbaka till Bilsemester</button>
     </section>}
   </main>
 </div>;
}
