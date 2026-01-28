
function fetchProgress(){
document.querySelector('#output').classList.add('loading');
window.setTimeout(()=>{
document.querySelector('#output').classList.remove('loading');
},5000)
}
function starThis(starred){
const labels = document.querySelectorAll('div.stars>label')
let iterationIndex=0;
for (const label of labels) {
  label.classList.remove('enabled');
  if((starred-1)===iterationIndex){
    label.classList.add('chosen');
    label.setAttribute('title',`Ваша оценка: ${starred} звезд${(starred>1)?((starred===5)?"":"ы"):"а"}.`);
  }
  iterationIndex++;
}
document.querySelector('div.stars').setAttribute('title','Вы уже оценили');
const starInputs = document.querySelectorAll('div.iceberg-bottom>input[type="radio"]');
for (const starInput of starInputs) {
    starInput.setAttribute('disabled','disabled');
}
fetchProgress();
}
function voting(){
if(!localStorage.length){ // onclick
  const votedRating = Number((document.querySelector('input[name="star-rating"]:checked')?.value));
  if(!!votedRating){
    localStorage.setItem('rating', votedRating);
    starThis(votedRating);
  }
}else{ // from localstorage
  const untouchedOptions=document.querySelectorAll('form > fieldset > div.rating > div > label.enabled');
  if(untouchedOptions.length>0){
    const votedRating = Number(localStorage.getItem('rating'));
    starThis(votedRating);
  }
}
}
voting();