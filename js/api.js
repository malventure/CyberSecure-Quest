/**
 * Mock HTTP service. UI calls these Promise-based methods, never localStorage directly.
 * Laravel counterpart: replace method bodies with fetch() calls to the mapped REST endpoints.
 */
import {getState,setUser,setOnboardingScore,recordRoomAttempt} from "./state.js";
const delay=(ms=350)=>new Promise(resolve=>setTimeout(resolve,ms));
const demoUser={id:1,name:"Quest Agent",email:"agent@cyberquest.test",password:"Quest123!"};
function safeUser(user){const {password,...publicUser}=user;return publicUser;}
export const api={
  async signup({name,email,password}){ // POST /api/register
    await delay(); if(!name||!email||!password)throw new Error("Please complete every field.");
    const user={id:Date.now(),name,email,password}; setUser(safeUser(user)); return {user:safeUser(user),needsOnboarding:true};
  },
  async login({email,password}){ // POST /api/login
    await delay(); const saved=JSON.parse(localStorage.getItem("csq_demo_user")||"null");
    const candidate=saved||demoUser;
    if(email.toLowerCase()!==candidate.email.toLowerCase()||password!==candidate.password)throw new Error("Email or password is incorrect.");
    setUser(safeUser(candidate)); return {user:safeUser(candidate)};
  },
  async logout(){ // POST /api/logout
    await delay(120); const {clearSession}=await import("./state.js"); clearSession(); return {ok:true};
  },
  async getUser(){ // GET /api/user
    await delay(100); return getState().user;
  },
  async submitQuiz(payload){ // POST /api/scores (onboarding) or POST /api/rooms/{id}/attempts
    await delay(450);
    if(payload.type==="onboarding"){setOnboardingScore(payload.score,payload.answers);return {score:payload.score};}
    return recordRoomAttempt(payload.roomId,payload.percent,payload.answers,payload.baseScore);
  },
  async getRoom(id){ // GET /api/rooms/{id}
    await delay(100); const {rooms}=await import("./rooms.js"); return rooms[Number(id)]||null;
  }
};
export function rememberDemoCredentials(user){localStorage.setItem("csq_demo_user",JSON.stringify(user));}
