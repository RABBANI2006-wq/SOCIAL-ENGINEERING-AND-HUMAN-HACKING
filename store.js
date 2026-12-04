// MongoDB when available, otherwise in-memory so the demo always runs
const mongoose=require('mongoose');
const Alert=mongoose.model('Alert',new mongoose.Schema({type:String,msg:String,sev:String,src:String,at:String}));
const Report=mongoose.model('Report',new mongoose.Schema({type:String,text:String,at:String}));
const mem={alerts:[],reports:[]};let db=false;
const keep=(arr,x)=>{arr.unshift(x);if(arr.length>50)arr.length=50;};
exports.connect=async uri=>{try{await mongoose.connect(uri,{serverSelectionTimeoutMS:2500});db=true;console.log('MongoDB connected');}catch(e){console.log('MongoDB not reachable, using in-memory storage');}};
exports.saveAlert=async a=>{keep(mem.alerts,a);if(db)await Alert.create(a);};
exports.listAlerts=async()=>db?Alert.find().sort({_id:-1}).limit(25).lean():mem.alerts.slice(0,25);
exports.saveReport=async r=>{keep(mem.reports,r);if(db)await Report.create(r);};
exports.listReports=async()=>db?Report.find().sort({_id:-1}).limit(25).lean():mem.reports.slice(0,25);
