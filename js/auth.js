/**
 * Login and registration page behavior.
 * Laravel counterpart: POST /api/login, POST /api/register and POST /api/logout.
 */
import {api,rememberDemoCredentials} from "./api.js";
import {getState} from "./state.js";
const login=document.querySelector("#loginForm"),signup=document.querySelector("#signupForm"),message=document.querySelector("#authMessage");
function say(text,kind="danger"){message.innerHTML=`<div class="alert alert-${kind} py-2 mb-0" role="alert">${text}</div>`;}
function valid(form){form.classList.add("was-validated");return form.checkValidity();}
login.addEventListener("submit",async e=>{e.preventDefault();if(!valid(login))return;const btn=login.querySelector("button[type=submit]");btn.disabled=true;btn.innerHTML='<span class="spinner-border spinner-border-sm me-2"></span>Authenticating';try{await api.login({email:login.loginEmail.value.trim(),password:login.loginPassword.value});location.href=getState().onboardingComplete?"dashboard.html":"onboarding.html";}catch(err){say(err.message);}finally{btn.disabled=false;btn.innerHTML='<span class="button-label">Access your quest</span>';}}); 
signup.addEventListener("submit",async e=>{e.preventDefault();const p=signup.signupPassword.value,c=signup.confirmPassword.value;signup.confirmPassword.setCustomValidity(p===c?"":"Passwords do not match.");if(!valid(signup)){signup.confirmPassword.reportValidity();return;}const btn=signup.querySelector("button[type=submit]");btn.disabled=true;btn.innerHTML='<span class="spinner-border spinner-border-sm me-2"></span>Creating account';try{const user={name:signup.signupName.value.trim(),email:signup.signupEmail.value.trim(),password:p};await api.signup(user);rememberDemoCredentials({...user,id:Date.now()});location.href="onboarding.html";}catch(err){say(err.message);}finally{btn.disabled=false;btn.innerHTML='<span class="button-label">Create my account</span>';}}); 
signup.confirmPassword.addEventListener("input",()=>signup.confirmPassword.setCustomValidity(signup.signupPassword.value===signup.confirmPassword.value?"":"Passwords do not match."));
