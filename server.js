require('dotenv').config();
const express=require('express'),cors=require('cors'),http=require('http'),{Server}=require('socket.io');
const store=require('./store'),{analyze}=require('./detector');
const app=express();app.use(cors(),express.json());
const server=http.createServer(app),io=new Server(server,{cors:{origin:'*'}});
const stats={attempts:42,blocked:37,trained:128,score:98,incidents:2};
let sensor={temperature:68,vibration:2.4,status:'Normal'},lastExternal=0;
const pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
async function push(a){const alert={...a,at:new Date().toISOString()};await store.saveAlert(alert);io.emit('alert',alert);io.emit('stats',stats);}

app.get('/api/stats',(q,r)=>r.json(stats));
app.get('/api/alerts',async(q,r)=>r.json(await store.listAlerts()));
app.get('/api/reports',async(q,r)=>r.json(await store.listReports()));
app.get('/api/sensor',(q,r)=>r.json(sensor));
app.post('/api/analyze',async(q,r)=>{
  const text=String(q.body.text||'').slice(0,5000);if(!text.trim())return r.status(400).json({error:'Text is required'});
  const res=analyze(text);
  if(res.score>=30){stats.attempts++;if(res.score>=60)stats.blocked++;await push({type:'Analyzer',msg:`${res.verdict} (${res.score}/100): ${res.reasons.slice(0,2).join(', ')}`,sev:res.score>=60?'high':'med',src:'Message checker'});}
  r.json(res);});
app.post('/api/reports',async(q,r)=>{
  const {type,text}=q.body;if(!text||!String(text).trim())return r.status(400).json({error:'Describe what happened'});
  stats.incidents++;await store.saveReport({type:String(type||'Other'),text:String(text).slice(0,1000),at:new Date().toISOString()});
  await push({type:String(type||'Other'),msg:'User report: '+String(text).slice(0,80),sev:'low',src:'Reported by user'});r.status(201).json({ok:true});});
app.post('/api/quiz',(q,r)=>{const {score,total}=q.body;stats.trained++;stats.score=clamp(Math.round(stats.score*.9+(score/total)*100*.1),0,100);io.emit('stats',stats);r.json(stats);});
// Real hardware (ESP32 / Arduino / Raspberry Pi) can POST {temperature, vibration} here
app.post('/api/sensor',(q,r)=>{const {temperature,vibration}=q.body;if(isNaN(temperature)||isNaN(vibration))return r.status(400).json({error:'temperature and vibration must be numbers'});lastExternal=Date.now();updateSensor(+temperature,+vibration);r.json(sensor);});

function updateSensor(temperature,vibration){
  const status=vibration>4||temperature>80?'Warning':'Normal',changed=status!==sensor.status;
  sensor={temperature:+temperature.toFixed(1),vibration:+vibration.toFixed(2),status};io.emit('sensor',sensor);
  if(changed&&status==='Warning')push({type:'IoT Sensor',msg:`Machine 1 anomaly: ${sensor.temperature}°C, ${sensor.vibration} mm/s`,sev:'med',src:'Sensor gateway'});}
setInterval(()=>{if(Date.now()-lastExternal<5000)return;const spike=Math.random()<.04;
  updateSensor(clamp(sensor.temperature+(Math.random()-.5)*3+(spike?12:(68-sensor.temperature)*.08),55,95),clamp(sensor.vibration+(Math.random()-.5)*.5+(spike?2.5:(2.4-sensor.vibration)*.2),.5,6));},1000);

const T=[['Phishing','Fake "Office Update" email quarantined','high'],['Phishing','Suspicious login link blocked','high'],['Vishing','Caller asked for an OTP, user hung up','med'],['Smishing','Fake delivery SMS link blocked','med'],['Business Email Compromise','Spoofed CEO payment request flagged','high'],['Baiting','Unknown USB device blocked','med'],['Tailgating','Door held open without badge','low'],['Pretexting','Unverified "auditor" request flagged','med']];
const doms=['company-secure.com','hr-portal.net','it-helpdesk.co','payroll-update.org'];
function simulate(){const [type,msg,sev]=pick(T);stats.attempts++;if(Math.random()<.8)stats.blocked++;if(Math.random()<.3)stats.trained++;
  stats.score=clamp(stats.score+(sev==='high'?-1:Math.random()<.5?1:0),90,99);
  push({type,msg,sev,src:`${pick(['hr','it','ceo','payroll'])}@${pick(doms)}`});setTimeout(simulate,4000+Math.random()*5000);}

const PORT=process.env.PORT||5000;
store.connect(process.env.MONGO_URI||'mongodb://127.0.0.1:27017/social_engineering').then(()=>server.listen(PORT,()=>{console.log('API on http://localhost:'+PORT);setTimeout(simulate,2500);}));
