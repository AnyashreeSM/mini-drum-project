const pads = document.querySelectorAll(".drum-pad");

// MOUSE FUNCTION
pads.forEach(pad => {
  pad.addEventListener("click", function () {
    
    let audio = this.querySelector("audio");  // 

    audio.currentTime = 0;
    audio.play();

    document.getElementById("display").textContent = this.id;  

  });
});

// KEYBOARD FUNCTION

//when where a key is down event should happen , here event contains the key which is pressed 
document.addEventListener("keydown",function(event){

    //ex: event.key=q we convert that into Q
  let key=event.key.toUpperCase();

  //here we get a element of Q
  let audio = document.getElementById(key);

  // if wrong key is pressed then ntg
  if(!audio) return
  audio.currentTime = 0;
    audio.play();

    //this takes to the div of any key -Q,W,E where there is a drum-pad class and id name
    let pad=audio.parentElement;

    //inside display we display the parent element id name i.e what song is playing ex:heater1
   document.getElementById("display").textContent = pad.id;

})