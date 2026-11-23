'use strict';
// One idempotent run id is shared by retries; only completed runs reach the API.
const SeenScores=(()=>{
 let client;
 const pending=new Map();
 const localRuns=new Map();
 function saveLocal({mode,answers,runId,nickname}){
  let records=[];try{const stored=JSON.parse(localStorage.getItem('seen03:quiz-runs')||'[]');if(Array.isArray(stored))records=stored.filter(r=>r&&typeof r.runId==='string'&&typeof r.nickname==='string'&&Number.isInteger(r.score)&&r.score>=0&&r.score<=10&&Number.isFinite(r.achieved));}catch{}
  for(const row of localRuns.values())if(!records.some(r=>r.runId===row.runId))records.push(row);
  if(!records.some(r=>r.runId===runId)){
   const questions=seenQuizQuestions.filter(q=>q.mode===mode);
   const row={mode,runId,nickname,score:answers.reduce((sum,a,i)=>sum+(a===questions[i]?.answer?1:0),0),achieved:Date.now()};records.push(row);localRuns.set(runId,row);
  }
  records=records.slice(-500);try{localStorage.setItem('seen03:quiz-runs',JSON.stringify(records))}catch{}
  const best=new Map();
  for(const row of records.filter(r=>r.mode===mode)){const key=row.nickname.toLowerCase(),prior=best.get(key);if(!prior||row.score>prior.score||row.score===prior.score&&row.achieved<prior.achieved)best.set(key,row)}
  const ranked=[...best.values()].sort((a,b)=>b.score-a.score||a.achieved-b.achieved).map((row,i)=>({rank:i+1,nickname:row.nickname,score:row.score,total:10,is_current:row.nickname.toLowerCase()===nickname.toLowerCase()}));
  return {entries:ranked.slice(0,10),current:ranked.find(row=>row.is_current)||null,total_players:ranked.length,scope:'device'};
 }
 function connection(){
  const shared=typeof SeenHub!=='undefined'&&SeenHub?.client;if(shared)return shared;
  const config=window.SEEN_COMMUNITY;
  if(!config?.url||!config.key||!window.supabase)throw Error('Score service unavailable');
  return client||(client=supabase.createClient(config.url,config.key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}}));
 }
 async function save({mode,answers,runId,nickname:submittedName}){
  if(!['all','eyes','films'].includes(mode)||!Array.isArray(answers)||answers.length!==10||answers.some(a=>!Number.isInteger(a)||a<0||a>3)||typeof runId!=='string')throw Error('Incomplete quiz run');
  const nickname=String(submittedName??(typeof SeenHub!=='undefined'?SeenHub.name:'')).trim().replace(/\s+/g,' ');
  if([...nickname].length<2||[...nickname].length>20||/[\u0000-\u001f\u007f<>]/.test(nickname))throw Error('Invalid nickname');
  if(window.SEEN_COMMUNITY?.mode==='local')return saveLocal({mode,answers,runId,nickname});
  const api=connection();
  const {error}=await api.from('seen_quiz_scores_v2').insert({id:runId,nickname,quiz_mode:mode,answers});
  if(error&&error.code!=='23505')throw error;
  const {data,error:readError}=await api.rpc('seen_quiz_leaderboard_v2',{p_mode:mode,p_run_id:runId});
  if(readError)throw readError;
  if(!data||!Array.isArray(data.entries)||!data.current)throw Error('Score record unavailable');
  return data;
 }
 function submit(run){
  if(pending.has(run.runId))return pending.get(run.runId);
  const request=save(run).catch(error=>{pending.delete(run.runId);throw error});
  if(pending.size>=50)pending.delete(pending.keys().next().value);
  pending.set(run.runId,request);return request;
 }
 return Object.freeze({submit});
})();
