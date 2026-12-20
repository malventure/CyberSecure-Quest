/**
 * Shared authenticated UI: navbar, score meter, toast and route guards.
 * Laravel counterpart: shared authenticated layout fed by /api/user and /api/progress.
 */
import {getState,isAuthenticated} from "./state.js";
export function requireAuth(){if(!isAuthenticated()){location.replace("index.html");return false;}return true;}
export function renderNav(){const host=document.querySelector("#appNav");if(!host)return;const s=getState(),user=s.user;host.innerHTML=`<nav class="navbar app-navbar mb-5"><a class="brand" href="dashboard.html"><span class="brand-mark"><i class="bi bi-shield-lock-fill"></i></span> CYBER<span>QUEST</span></a><div class="d-flex align-items-center gap-3"><div class="score-chip d-none d-sm-flex"><i class="bi bi-stars accent"></i><span><strong id="navScore">${s.onlineSafetyScore}</strong><small> / 100</small></span></div><span class="small muted-copy d-none d-md-inline">${user?.name||"Agent"}</span><button class="btn btn-outline-light btn-sm" id="logoutBtn" aria-label="Log out"><i class="bi bi-box-arrow-right"></i><span class="d-none d-sm-inline ms-1">Logout</span></button></div></nav>`;document.querySelector("#logoutBtn")?.addEventListener("click",async()=>{const {api}=await import("./api.js");await api.logout();location.href="index.html";});}
export function toast(message){const el=document.querySelector("#appToast");if(!el)return;el.querySelector(".toast-body").textContent=message;bootstrap.Toast.getOrCreateInstance(el,{delay:2800}).show();}
export function loading(button,active,label="Please wait…"){if(!button)return;button.disabled=active;button.innerHTML=active?`<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>${label}`:button.dataset.original||button.textContent;}
window.addEventListener("csq:statechange",()=>{const score=document.querySelector("#navScore");if(score)score.textContent=getState().onlineSafetyScore;});
