/**
 * State repository: owns the local demo state and persistence.
 * Laravel counterpart: authenticated user resource + user_progress / quiz_attempts tables.
 */
const KEY = "csq_state";
const freshState = () => ({ user: null, onlineSafetyScore: 0, onboardingComplete: false, roomProgress: {1:{completed:false,bestPercent:0,scoreAwarded:0},2:{completed:false,bestPercent:0,scoreAwarded:0},3:{completed:false,bestPercent:0,scoreAwarded:0},4:{completed:false,bestPercent:0,scoreAwarded:0}}, quizHistory: [], createdAt: new Date().toISOString() });
let state = load();
function load(){ try { const parsed = JSON.parse(localStorage.getItem(KEY)); return parsed ? {...freshState(),...parsed,roomProgress:{...freshState().roomProgress,...parsed.roomProgress}} : freshState(); } catch { return freshState(); } }
function persist(){ localStorage.setItem(KEY, JSON.stringify(state)); window.dispatchEvent(new CustomEvent("csq:statechange",{detail:getState()})); }
export function getState(){ return structuredClone(state); }
export function getUser(){ return state.user ? {...state.user} : null; }
export function isAuthenticated(){ return Boolean(state.user); }
export function setUser(user){ state.user = user ? {...user} : null; persist(); }
export function clearSession(){ state.user = null; persist(); }
export function setOnboardingScore(score, answers=[]){ state.onlineSafetyScore=Math.max(0,Math.min(100,Math.round(score))); state.onboardingComplete=true; state.quizHistory.push({type:"onboarding",score:state.onlineSafetyScore,answers,at:new Date().toISOString()}); persist(); }
export function canAccessRoom(id){ id=Number(id); if(id===1)return true; return Boolean(state.roomProgress[id-1]?.completed); }
export function recordRoomAttempt(id, percent, answers, baseScore){ id=Number(id); const room=state.roomProgress[id]; if(!room)throw new Error("Unknown room."); const passed=percent>=70; const previousBest=room.bestPercent||0; const improvement=Math.max(0,percent-previousBest); const weights={1:8,2:10,3:12,4:15}; const gain=passed && !room.completed ? Math.round(weights[id]*percent/100) : (room.completed ? Math.round(weights[id]*improvement/100) : 0); const applied=Math.min(gain,100-state.onlineSafetyScore); state.onlineSafetyScore=Math.min(100,state.onlineSafetyScore+applied); room.bestPercent=Math.max(previousBest,percent); room.completed=room.completed||passed; room.scoreAwarded=(room.scoreAwarded||0)+applied; state.quizHistory.push({type:"room",roomId:id,percent,passed,answers,scoreIncrease:applied,at:new Date().toISOString()}); persist(); return {passed,scoreIncrease:applied,newScore:state.onlineSafetyScore,completed:room.completed}; }
export function resetDemo(){ state=freshState(); persist(); }
