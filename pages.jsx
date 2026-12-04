import {useEffect,useState} from 'react';
import {AreaChart,Area,LineChart,Line,XAxis,YAxis,Tooltip,CartesianGrid,ResponsiveContainer} from 'recharts';

export function Tilt({children,className='',style}){
  const move=e=>{const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;e.currentTarget.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateZ(8px)`;};
  return <div className={className+' tilt'} style={style} onMouseMove={move} onMouseLeave={e=>{e.currentTarget.style.transform='';}}>{children}</div>;
}
const post=(url,body)=>fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(r=>r.json());
const flow=[['Capture','Sensor and user input'],['Analyze','ML and rules'],['Detect','Suspicious activity'],['Alert','Admin and user'],['Protect','Block and educate']];
const axis={stroke:'#93a3d4',fontSize:11},tip={contentStyle:{background:'#0e1738',border:'1px solid #3b82f6',borderRadius:8}};

export function AlertList({alerts}){
  if(!alerts.length)return <p className="sub">No alerts yet. They appear here live.</p>;
  return <ul className="alerts">{alerts.map((a,i)=><li key={a.at+i} className={a.sev}><div><b>{a.type}</b><small>{a.msg}</small><small>{a.src}</small></div><time>{new Date(a.at).toLocaleTimeString()}</time></li>)}</ul>;
}

export function Dashboard({stats,alerts,series}){
  const [on,setOn]=useState(0);
  useEffect(()=>{const i=setInterval(()=>setOn(o=>(o+1)%5),1300);return()=>clearInterval(i);},[]);
  const cards=[['Phishing attempts',stats.attempts,'#ef4444'],['Attacks blocked',stats.blocked,'#22c55e'],['Users trained',stats.trained,'#3b82f6'],['Awareness score',stats.score+'%','#8b5cf6'],['Incidents reported',stats.incidents,'#f59e0b']];
  return <>
    <div className="flow">{flow.map((f,i)=><div key={f[0]} className={'step'+(i===on?' on':'')}><b>{i+1}. {f[0]}</b><small>{f[1]}</small></div>)}</div>
    <div className="stats">{cards.map(c=><Tilt key={c[0]} className="stat" style={{borderTop:'4px solid '+c[2]}}><b>{c[1]}</b><span>{c[0]}</span></Tilt>)}</div>
    <div className="grid">
      <Tilt className="card"><h3>Threat activity (running total)</h3>
        <ResponsiveContainer width="100%" height={280}><AreaChart data={series}><CartesianGrid stroke="rgba(120,160,255,.15)"/><XAxis dataKey="t" {...axis}/><YAxis domain={['dataMin-2','dataMax+2']} {...axis}/><Tooltip {...tip}/>
          <Area dataKey="attempts" name="Attempts" stroke="#ef4444" fill="#ef444455"/><Area dataKey="blocked" name="Blocked" stroke="#22c55e" fill="#22c55e44"/></AreaChart></ResponsiveContainer></Tilt>
      <Tilt className="card"><h3>Recent alerts</h3><AlertList alerts={alerts}/></Tilt>
    </div></>;
}

export function Analyzer(){
  const [text,setText]=useState(''),[res,setRes]=useState(null),[err,setErr]=useState('');
  const run=async()=>{setErr('');try{const r=await fetch('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})});const d=await r.json();if(!r.ok)throw new Error(d.error);setRes(d);}catch(e){setErr(e.message||'Server not reachable');}};
  const col=!res?'#3b82f6':res.score>=60?'#ef4444':res.score>=30?'#f59e0b':'#22c55e';
  return <div className="card"><h2>Message analyzer</h2><p className="sub">Paste an email, SMS or call script. The server scores it for social engineering tricks.</p>
    <textarea rows={6} value={text} onChange={e=>setText(e.target.value)} placeholder="Urgent! Your account will be suspended. Verify your password at http://bit.ly/abc"/>
    <button className="btn" onClick={run}>Analyze message</button>{err&&<p className="err">{err}</p>}
    {res&&<div className="result"><div className="meter"><div style={{width:res.score+'%',background:col}}/></div><h3 style={{color:col}}>{res.verdict} ({res.score}/100)</h3>
      {res.reasons.length?<ul>{res.reasons.map(r=><li key={r}>{r}</li>)}</ul>:<p className="sub">No warning signs found. Still verify unexpected requests.</p>}</div>}</div>;
}

const SC=[
{from:'Caller claiming to be IT',say:"Hey, I'm from IT. Can you share your login details? We need it urgently.",opts:[['Share the password',0,'Real IT teams never ask for your password.'],['Think, then verify with IT on the official number',1,'Correct. A second channel breaks the attack.'],['Report it to the security team',1,'Correct. Reporting protects your colleagues too.']]},
{from:'Email from "the CEO"',say:'I am in a meeting. Buy 5 gift cards now and send me the codes. Keep this confidential.',opts:[['Buy them quickly',0,'Urgency plus secrecy is a classic fraud sign.'],['Call the CEO on a known number to verify',1,'Correct. Always confirm payment requests.'],['Reply asking for more details',0,'Replying keeps you talking to the attacker. Verify elsewhere.']]},
{from:'USB drive found in the car park',say:'Label: "Salary Report 2026". You are curious what is on it.',opts:[['Plug it in to find the owner',0,'Baiting. The drive may install malware.'],['Hand it to IT without plugging it in',1,'Correct. Let IT inspect it safely.'],['Take it home to check',0,'That brings the risk to your home network too.']]}];
export function Simulation(){
  const [i,setI]=useState(0),[pick,setPick]=useState(null),[score,setScore]=useState(0),[rot,setRot]=useState([-8,12]);
  const s=SC[i],done=i>=SC.length;
  const move=e=>{const r=e.currentTarget.getBoundingClientRect();setRot([-((e.clientY-r.top)/r.height-.5)*16,((e.clientX-r.left)/r.width-.5)*24]);};
  const choose=k=>{if(pick!==null)return;setPick(k);if(s.opts[k][1])setScore(x=>x+1);};
  const next=()=>{setPick(null);setI(x=>x+1);};
  if(done)return <div className="card"><h2>Simulation complete</h2><p>You handled {score} of {SC.length} scenarios safely.</p><button className="btn" onClick={()=>{setI(0);setScore(0);setPick(null);}}>Play again</button></div>;
  return <div className="sim"><div className="stage" onMouseMove={move}><div className="scene" style={{transform:`rotateX(${rot[0]}deg) rotateY(${rot[1]}deg)`}}>
      <div className="cube">{[1,2,3,4,5,6].map(n=><i key={n}/>)}</div>
      <div className="bubble"><small>{s.from}</small><p>{s.say}</p></div><div className="floor"/></div></div>
    <div className="card"><h3>Scenario {i+1} of {SC.length}. What do you do?</h3>
      {s.opts.map((o,k)=><button key={k} className={'opt'+(pick!==null?(o[1]?' ok':k===pick?' bad':''):'')} onClick={()=>choose(k)}>{o[0]}</button>)}
      {pick!==null&&<><p className="sub">{s.opts[pick][2]}</p><button className="btn" onClick={next}>{i+1<SC.length?'Next scenario':'See result'}</button></>}</div></div>;
}

function Gauge({label,value,max,unit,warn}){
  const f=Math.min(1,value/max),c=2*Math.PI*52;
  return <Tilt className="card gauge"><svg viewBox="0 0 130 130" width="150"><circle cx="65" cy="65" r="52" fill="none" stroke="rgba(120,160,255,.2)" strokeWidth="12"/>
    <circle cx="65" cy="65" r="52" fill="none" stroke={warn?'#ef4444':'#22c55e'} strokeWidth="12" strokeLinecap="round" strokeDasharray={`${c*f} ${c}`} transform="rotate(-90 65 65)" style={{transition:'stroke-dasharray .6s'}}/>
    <text x="65" y="68" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="700">{value}</text><text x="65" y="86" textAnchor="middle" fill="#93a3d4" fontSize="11">{unit}</text></svg><span>{label}</span></Tilt>;
}
export function Sensors({data}){
  const last=data[data.length-1]||{temperature:0,vibration:0,status:'Waiting'},warn=last.status==='Warning';
  return <><div className="sensors">
    <Tilt className="card machine"><h3>Machine 1 live data</h3><div className={'cube big'+(warn?' warn':'')}>{[1,2,3,4,5,6].map(n=><i key={n}/>)}</div><span className={'badge'+(warn?' warn':'')}>{last.status}</span></Tilt>
    <Gauge label="Temperature" value={last.temperature} max={100} unit="°C" warn={last.temperature>80}/>
    <Gauge label="Vibration" value={last.vibration} max={6} unit="mm/s" warn={last.vibration>4}/></div>
    <div className="card"><h3>Sensor history</h3><ResponsiveContainer width="100%" height={260}><LineChart data={data}><CartesianGrid stroke="rgba(120,160,255,.15)"/><XAxis dataKey="t" {...axis}/><YAxis yAxisId="a" {...axis}/><YAxis yAxisId="b" orientation="right" {...axis}/><Tooltip {...tip}/>
      <Line yAxisId="a" dataKey="temperature" name="Temp °C" stroke="#f59e0b" dot={false} strokeWidth={2}/><Line yAxisId="b" dataKey="vibration" name="Vibration mm/s" stroke="#06b6d4" dot={false} strokeWidth={2}/></LineChart></ResponsiveContainer>
      <p className="sub">Real hardware can send readings with POST /api/sensor and a JSON body like {'{"temperature":70,"vibration":2.5}'}.</p></div></>;
}

const Q=[['An email from "IT" says your account will be suspended unless you click a link. What do you do?',['Click quickly','Check the sender and report it','Forward it to friends'],1],['A caller asks for the OTP sent to your phone. What is right?',['Share it, they sound official','Hang up and call the official number','Share half of it'],1],['Someone without a badge asks you to hold the door. You should…',['Hold it','Ask them to badge in or call security','Ignore them'],1],['You find a USB drive in the car park. You should…',['Plug it in to find the owner','Hand it to IT','Take it home'],1],['Which helps most against stolen passwords?',['Multi-factor authentication','A longer email signature','Clearing cookies'],0]];
export function Quiz(){
  const [qi,setQi]=useState(0),[sc,setSc]=useState(0),[pick,setPick]=useState(null);
  useEffect(()=>{if(qi===Q.length)post('/api/quiz',{score:sc,total:Q.length}).catch(()=>{});},[qi]);
  if(qi>=Q.length)return <div className="card"><h2>You scored {sc} out of {Q.length}</h2><p className="sub">{sc>=4?'Strong awareness. Keep reporting anything odd.':'Review the Simulation tab and try again.'}</p><button className="btn" onClick={()=>{setQi(0);setSc(0);}}>Try again</button></div>;
  const q=Q[qi];
  const choose=k=>{if(pick!==null)return;setPick(k);if(k===q[2])setSc(x=>x+1);setTimeout(()=>{setPick(null);setQi(x=>x+1);},1100);};
  return <div className="card"><p className="sub">Question {qi+1} of {Q.length}</p><h3>{q[0]}</h3>{q[1].map((o,k)=><button key={k} className={'opt'+(pick!==null?(k===q[2]?' ok':k===pick?' bad':''):'')} onClick={()=>choose(k)}>{o}</button>)}</div>;
}

const TYPES=['Phishing','Vishing','Smishing','Pretexting','Baiting','Tailgating','Business Email Compromise','Other'];
export function Reports(){
  const [type,setType]=useState(TYPES[0]),[text,setText]=useState(''),[msg,setMsg]=useState(''),[list,setList]=useState([]);
  const load=()=>fetch('/api/reports').then(r=>r.json()).then(setList).catch(()=>{});
  useEffect(()=>{load();},[]);
  const send=async()=>{try{const r=await fetch('/api/reports',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type,text})});const d=await r.json();if(!r.ok)throw new Error(d.error);setText('');setMsg('Report sent. Thank you for helping protect your team.');load();}catch(e){setMsg(e.message||'Server not reachable');}};
  return <div className="grid"><div className="card"><h2>Report something suspicious</h2>
    <label>Type of attack<select value={type} onChange={e=>setType(e.target.value)}>{TYPES.map(t=><option key={t}>{t}</option>)}</select></label>
    <label>What happened?<textarea rows={5} value={text} onChange={e=>setText(e.target.value)} placeholder="Example: Email from 'IT Support' asking me to verify my password."/></label>
    <button className="btn" onClick={send}>Send report</button><p className="sub">{msg}</p></div>
    <div className="card"><h3>Submitted reports</h3>{list.length?<ul className="alerts">{list.map((r,i)=><li key={r.at+i} className="low"><div><b>{r.type}</b><small>{r.text}</small></div><time>{new Date(r.at).toLocaleTimeString()}</time></li>)}</ul>:<p className="sub">No reports yet.</p>}</div></div>;
}
