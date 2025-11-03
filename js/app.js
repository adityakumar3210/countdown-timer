const endDate = "04 November 2025 09:00 AM";

document.getElementById("end-date").innerHTML = endDate;

const inputs = document.querySelectorAll("input");



function clock() {

    const end = new Date(endDate);
    const now = new Date();
    console.log(end);
    console.log(now);
    // 1000 se divide karne ke baad second ban jayega
    const diff = (end - now) / 1000;

    if(diff < 0)  return;
    // convert into days
    inputs[0].value = Math.floor(diff / 3600 / 24);
    // convert into hrs
    inputs[1].value = Math.floor(diff / 3600) % 24; 
    // convert into minute
    inputs[2].value = Math.floor(diff / 60) % 60;
    // covert into seconds
    inputs[3].value = Math.floor(diff) % 60; 

   
}

// intial calls
clock()

/***
 * 1 day = 24 hrs
 * 1 hr = 60 min
 * 60 min = 3600s
 */

setInterval(
    () => {
        clock()
    },
    1000
)