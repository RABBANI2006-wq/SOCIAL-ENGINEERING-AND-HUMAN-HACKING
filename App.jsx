import {useEffect,useState} from 'react';
import {io} from 'socket.io-client';
import {Dashboard,Analyzer,Simulation,Sensors,Quiz,Reports} from './pages.jsx';
import './styles.css';
const socket=io();
const TABS=['Dashboard','Analyzer','Simulation','IoT Sensors','Quiz','Reports'];
const now=()=>new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'});

export default function App(){
  const [tab,setTab]=useState('Dashboard'),[online,setOnline]=useState(socket.connected);
  const [stats,setStats]=useState({attempts:0,blocked:0,trained:0,score:0,incidents:0});
  const [alerts,setAlerts]=useState([]),[series,setSeries]=useState([]),[sensors,setSensors]=useState([]),[toasts,setToasts]=useState([]);
  useEffect(()=>{
    fetch('/api/stats').then(r=>r.json()).then(s=>{setStats(s);setSeries([{t:now(),attempts:s.attempts,blocked:s.blocked}]);}).catch(()=>{});
    fetch('/api/alerts').then(r=>r.json()).then(setAlerts).catch(()=>{});
    socket.on('connect',()=>setOnline(true));socket.on('disconnect',()=>setOnline(false));
    socket.on('stats',s=>{setStats(s);setSeries(a=>[...a.slice(-19),{t:now(),attempts:s.attempts,blocked:s.blocked}]);});
    socket.on('alert',a=>{setAlerts(x=>[a,...x].slice(0,25));const id=Math.random();setToasts(x=>[...x.slice(-2),{...a,id}]);setTimeout(()=>setToasts(x=>x.filter(y=>y.id!==id)),5000);});
    socket.on('sensor',s=>setSensors(a=>[...a.slice(-29),{...s,t:now()}]));
    return()=>{socket.removeAllListeners();};
  },[]);
  return <>
    <div className="bggrid"/>
    <div className="toasts">{toasts.map(t=><div key={t.id} className={'toast '+t.sev}><b>{t.type}</b><span>{t.msg}</span></div>)}</div>
    <header className="top">
      <div className="brand"><div className="logo">SE</div><div><h1>Social Engineering &amp; Human Hacking</h1><p>Detection and Awareness System</p></div></div>
      <nav>{TABS.map(t=><button key={t} className={t===tab?'on':''} onClick={()=>setTab(t)}>{t}</button>)}</nav>
      <div className="live"><span className={'dot'+(online?'':' off')}/>{online?'Live':'Offline: start the server'}</div>
    </header>
    <main>
      {tab==='Dashboard'&&<Dashboard stats={stats} alerts={alerts} series={series}/>}
      {tab==='Analyzer'&&<Analyzer/>}
      {tab==='Simulation'&&<Simulation/>}
      {tab==='IoT Sensors'&&<Sensors data={sensors}/>}
      {tab==='Quiz'&&<Quiz/>}
      {tab==='Reports'&&<Reports/>}
    </main>
    <footer>Educational project. Alerts and sensor values are simulated unless real devices post to the API.</footer>
  </>;
}
