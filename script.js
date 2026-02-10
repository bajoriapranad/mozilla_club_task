// FORM ELEMENTS
const form = document.getElementById("regForm");
const inputs = form.querySelectorAll("input, select");
const progressBar = document.getElementById("progressBar");
const successMsg = document.getElementById("successMsg");

// VALIDATION
function validate(input){
  if(input.value.trim() === ""){
    showError(input,"Required");
    return false;
  }else{
    showSuccess(input);
    return true;
  }
}

function showError(input,msg){
  const small = input.nextElementSibling;
  small.innerText = msg;
  small.style.visibility="visible";
}

function showSuccess(input){
  const small = input.nextElementSibling;
  small.style.visibility="hidden";
}

inputs.forEach(input=>{
  input.addEventListener("input",()=>{
    validate(input);
    updateProgress();
  });
});

// PROGRESS BAR
function updateProgress(){
  let valid=0;
  inputs.forEach(i=>{
    if(i.value.trim()!=="") valid++;
  });
  progressBar.style.width = (valid/inputs.length)*100 + "%";
}

// SUBMIT
form.addEventListener("submit",(e)=>{
  e.preventDefault();

  let ok=true;
  inputs.forEach(i=>{
    if(!validate(i)) ok=false;
  });

  if(ok){
    successMsg.innerText="🎉 Registration Successful!";
    form.reset();
    progressBar.style.width="0%";
  }
});

// COUNTDOWN TIMER
const eventDate = new Date("March 20, 2026 10:00:00").getTime();

setInterval(()=>{
  const now = new Date().getTime();
  const diff = eventDate - now;

  const days = Math.floor(diff/(1000*60*60*24));
  const hours = Math.floor((diff%(1000*60*60*24))/(1000*60*60));
  const mins = Math.floor((diff%(1000*60*60))/(1000*60));
  const secs = Math.floor((diff%(1000*60))/1000);

  document.getElementById("countdown").innerText =
   `Event starts in ${days}d ${hours}h ${mins}m ${secs}s`;
},1000);
