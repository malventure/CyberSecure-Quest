/**
 * Reusable one-question-at-a-time quiz renderer and controller.
 * Laravel counterpart: quiz attempt resource + question/answer submission endpoints.
 */
export function mountQuiz({root,questions,onComplete,mode="assessment",title="Knowledge check",submitLabel="Submit quiz"}){
  let index=0,answers=Array(questions.length).fill(null),submitted=false;
  const render=()=>{
    const q=questions[index],progress=(index/questions.length)*100;
    root.innerHTML=`<div class="panel quiz-panel"><div class="d-flex justify-content-between align-items-center mb-3"><span class="eyebrow">${title}</span><span class="small muted-copy">Question ${index+1} of ${questions.length}</span></div><div class="progress mb-4" role="progressbar" aria-label="Quiz progress" aria-valuenow="${Math.round(progress)}" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:${progress}%"></div></div><h2 class="h4 mb-4">${q.question}</h2><div class="d-grid gap-2">${q.options.map((o,i)=>`<button type="button" class="answer-option ${answers[index]===i?"selected":""}" data-answer="${i}" aria-pressed="${answers[index]===i}"><span class="answer-letter">${String.fromCharCode(65+i)}</span>${o}</button>`).join("")}</div><div class="d-flex justify-content-between align-items-center mt-4 gap-2"><button class="btn btn-outline-light btn-sm" id="prevQuestion" ${index===0?"disabled":""}><i class="bi bi-arrow-left"></i> Back</button><button class="btn btn-primary" id="nextQuestion" ${answers[index]===null?"disabled":""}>${index===questions.length-1?submitLabel:"Next question"} <i class="bi bi-arrow-right"></i></button></div></div>`;
    root.querySelectorAll("[data-answer]").forEach(btn=>btn.addEventListener("click",()=>{answers[index]=Number(btn.dataset.answer);render();}));
    root.querySelector("#prevQuestion").addEventListener("click",()=>{index--;render();});
    root.querySelector("#nextQuestion").addEventListener("click",()=>{if(answers[index]===null)return;if(index<questions.length-1){index++;render();}else finish();});
  };
  const finish=()=>{if(submitted)return;submitted=true;const correct=answers.reduce((n,a,i)=>n+(a===questions[i].correct?1:0),0);onComplete({correct,total:questions.length,percent:Math.round(correct/questions.length*100),answers:answers.map((answer,i)=>({question:questions[i].question,selected:answer,correct:questions[i].correct,isCorrect:answer===questions[i].correct}))});};
  render();return {reset(){index=0;answers=Array(questions.length).fill(null);submitted=false;render();}};
}
