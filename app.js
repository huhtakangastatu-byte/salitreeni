const exercises=[
  {name:"Pakaran nostot",image:"assets/glute.png",sets:3,reps:"12–15 toistoa"},
  {name:"Lantion nosto",image:"assets/bridge.png",sets:3,reps:"12–15 toistoa"},
  {name:"RDL",image:"assets/rdl.png",sets:3,reps:"10–15 toistoa"},
  {name:"Kyykky",image:"assets/squat.png",sets:3,reps:"10–15 toistoa"},
  {name:"Jalka prässi",image:"assets/press.png",sets:3,reps:"10–15 toistoa"}
];
const completed=new Set();
let activeIndex=0,activeSet=0;
const list=document.getElementById("exerciseList");
function renderExercises(){
  list.innerHTML=exercises.map((e,i)=>`
    <button class="exercise-card ${completed.has(i)?"done":""}" type="button" data-index="${i}">
      <div class="exercise-image"><img src="${e.image}" alt="${e.name}"><span class="exercise-number">${i+1}</span><span class="exercise-check">✓</span></div>
      <div class="exercise-info"><h3>${e.name}</h3><p>${e.sets} sarjaa · ${e.reps}</p></div>
    </button>`).join("");
  const count=completed.size;
  document.getElementById("progressText").textContent=`${count}/5`;
  document.querySelector(".ring-value").style.strokeDashoffset=String(113-(113*count/5));
  document.querySelectorAll(".exercise-card").forEach(card=>card.addEventListener("click",()=>openExercise(Number(card.dataset.index))));
}
const modal=document.getElementById("workoutModal");
function openExercise(index){
  activeIndex=index; activeSet=0;
  document.getElementById("modalTitle").textContent=exercises[index].name;
  document.getElementById("modalImage").src=exercises[index].image;
  document.getElementById("modalImage").alt=exercises[index].name;
  renderSetTrack();
  modal.classList.add("open"); modal.setAttribute("aria-hidden","false");
}
function renderSetTrack(){
  const exercise=exercises[activeIndex];
  document.getElementById("setTrack").innerHTML=Array.from({length:exercise.sets},(_,i)=>`<span class="set-dot ${i<activeSet?"done":""}"></span>`).join("");
  document.getElementById("completeSet").textContent=activeSet>=exercise.sets-1?"Valmis liike":"Merkitse sarja";
}
function closeModal(){ modal.classList.remove("open"); modal.setAttribute("aria-hidden","true"); }
document.getElementById("startWorkout").addEventListener("click",()=>openExercise(0));
document.getElementById("closeModal").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.getElementById("completeSet").addEventListener("click",()=>{
  activeSet++;
  const exercise=exercises[activeIndex];
  if(activeSet>=exercise.sets){
    completed.add(activeIndex); renderExercises();
    if(activeIndex<exercises.length-1)openExercise(activeIndex+1); else closeModal();
  }else renderSetTrack();
});
document.getElementById("prevExercise").addEventListener("click",()=>{if(activeIndex>0)openExercise(activeIndex-1);});
document.querySelectorAll(".nav-item").forEach(item=>item.addEventListener("click",()=>{
  document.querySelectorAll(".nav-item").forEach(nav=>nav.classList.remove("active")); item.classList.add("active");
}));
renderExercises();
