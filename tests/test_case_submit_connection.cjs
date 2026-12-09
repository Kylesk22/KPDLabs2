const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=path.join(__dirname,'..','src','front','js','component');
const auth=readFileSync(path.join(root,'AuthProvider.js'),'utf8')
  .split('\n').filter(line=>!line.startsWith('import ')).join('\n')
  .replaceAll('export ','').split('function SessionContent')[0]
  .replace(/return <AuthContext.Provider[^\n]*/, 'return {verifyForSave, check};');
const order=readFileSync(path.join(root,'CreateOrder.js'),'utf8')
  .split('    const uploadCase = ')[1].split('    // useEffect')[0].trim().replace(/;$/, '');
const good=(now)=>({ok:true,status:200,headers:{get:()=> 'application/json'},json:async()=>({
  identity:'practice-test',user_id:4242,role:'Client',expires_at:1900,server_time:now/1000,idle_seconds:1800
})});
const flush=()=>new Promise(setImmediate);
function harness(route='/account/4242'){
 let now=100000,tick,lock,fail,hold,puts=0,uploads=0,error,alerted;
 let phases=[],stateCalls=0, button={current:false},uncertain={current:false};
 const env={process:{env:{}},AbortController,AbortSignal,Date:{now:()=>now},setTimeout,clearTimeout,
  setInterval:f=>{tick=f},createContext(){},useState:v=>{let n=++stateCalls;return [v,x=>{if(n===2)lock=x;}];},
  useRef:current=>({current}),useCallback:f=>f,useEffect:f=>f(),
  document:{cookie:'csrf_access_token=synthetic',visibilityState:'visible',addEventListener(){}},
  window:{location:{pathname:route},addEventListener(){}},
  sessionStorage:{getItem:()=> '4242'},
  fetch:async (url)=>{
    if(url.endsWith('/new_case')){puts++;return new Promise(resolve=>{hold=resolve});}
    const next=fail;fail=null;
    if(next==='network')throw Error('Simulated transient connection error');
    if(next===401)return {status:401};
    if(next==='other')return {...good(now),json:async()=>({identity:'other',user_id:101,role:'Client',expires_at:1900,server_time:now/1000,idle_seconds:1800})};
    return route.startsWith('/admin')?{...good(now),json:async()=>({...await good(now).json(),role:'Admin'})}:good(now);
  },
  alert:s=>{alerted=s;},saveInFlight:button,saveUncertain:uncertain,
  patientName:'Fictional case',crownTooth:[14],type:'crown',product:'Test crown',
  showCaseErrors:e=>{error=e;},setCaseErrors:e=>{error=e;},setLoading:s=>phases.push(s),
  get logoutReason(){return lock;},
  uploadObject:async()=>{uploads++;},uploadPictures:async()=>{},fileName:['fictional.zip'],photoName:[],stlFile:[{}],photos:[],
  recordsMethod:null,caseNum:42,finish:'',shade:'',note:'',currentBridgeSummary:'',doctorDueDate:'',
  gumShade:'',finalPrice:1,shipping:'',production:'',model3D:false,scannerId:null,toothDesignations:{},
  props:{fname:'Demo',lname:'Practice',getCase(){},handleGetPage(){}},getCookie:()=>'',url:'/api/4242',id:4242,
  formLeave:{clear(){}},sentToSlack(){},
 };
 for(const key of ['CrownTooth','ToothInput','ToothInput2','PatientName','StlFile','FileName','Photos','CaseNum','Product','Finish','Bridge','BridgeTooth','Note','Type','GumShade','RecordsMethod','DoctorDueDate'])env['set'+key]=()=>{};
 vm.createContext(env);
 const provider=vm.runInContext(auth+'\nAuthProvider({});',env);
 env.verifyForSave=provider.verifyForSave;
 env.logout=reason=>{lock=reason;};
 return {submit:vm.runInContext('('+order+')',env),provider, fail:x=>{fail=x;},
  advance(ms){now+=ms;tick();},lock:()=>lock,puts:()=>puts,uploads:()=>uploads,
  finish(response=good(now)){hold(response);},alerted:()=>alerted,phases,error:()=>error};
}
(async()=>{
 const c=harness();await flush();
 const pending=c.submit();await flush();assert.equal(c.puts(),1);assert.equal(c.uploads(),1);
 assert.ok(c.phases.includes('Uploading case files…'));assert.ok(c.phases.includes('Saving your case…'));
 c.fail('network');c.advance(31000);await flush();assert.equal(c.lock(),null);
 await c.submit();assert.equal(c.puts(),1,'No second request during the original save');
 c.finish();await pending;assert.match(c.alerted(),/Case #42 submitted/);
 c.advance(31000);await flush();assert.equal(c.lock(),null);
 const two=harness();await flush();two.fail('network');two.advance(31000);await flush();assert.equal(two.lock(),null);
 two.fail('network');two.advance(31000);await flush();assert.equal(two.lock(),'offline');
 const before=harness();await flush();before.fail('network');await before.submit();assert.equal(before.lock(),'offline');assert.equal(before.puts(),0);assert.equal(before.uploads(),0);
 assert.equal(await before.provider.check(),true);assert.equal(before.puts(),0,'Retry connection does not submit');assert.equal(before.lock(),null);
 const uncertain=harness();await flush();
 const failed=uncertain.submit();await flush();uncertain.finish({status:503,ok:false});await failed;
 assert.match(uncertain.error().submission,/confirm whether KPD received/);await uncertain.submit();assert.equal(uncertain.puts(),1);
 for(const [failure,reason] of [[401,'expired'],['other','different-user']]){
  const h=harness();await flush();h.fail(failure);h.advance(31000);await flush();assert.equal(h.lock(),reason);
 }
 const expired=harness();await flush();expired.advance(1800001);assert.equal(expired.lock(),'expired');
 const admin=harness('/admin/4242');await flush();admin.fail('network');admin.advance(31000);await flush();assert.equal(admin.lock(),'offline');
 console.log('Case submit recovery: stages, in-flight failure, no duplicate, explicit retry, expiry and admin behavior passed');
})().catch(e=>{console.error(e);process.exitCode=1;});
