let SECONDS = document.getElementById('secs')
let MINUTES = document.getElementById('mins')
let MILI = document.getElementById('mili')

let START_BTN = document.getElementById('start')
let RESET_BTN = document.getElementById('reset')

START_BTN.onclick = start;
RESET_BTN.onclick = ()=>{
    window.location.href = "index.html";
};

let mins = 0
let secs = 0
let mili = 0
let startInterval

function start () {
  // let secs = 0
  secs = 0

  let startInterval = setInterval(() => {
    secs++
    SECONDS.innerText = String(secs).padStart(2,'0')
    if (secs == 59) {
      start()
      MINUTES.innerText = String(++mins).padStart(2,'0')
      clearInterval(startInterval)
    }
  }, 1000)
}


// /**
//  * Task: Once the seconds reaches 59 => 1) Timer should increase the mins 2) Seconds should restart
//  */
