const screen = document.getElementById("screen");

function appendValue(value){
  screen.value += value;
}

function clearScreen(){
  screen.value = "";
}

function deleteLast(){
  screen.value = screen.value.slice(0,-1);
}

function calculate(){
  try{
    screen.value = eval(screen.value);
  }
  catch{
    screen.value = "Error";
  }
}

/* Keyboard Support */

/* REPLACE YOUR OLD KEYBOARD SUPPORT CODE WITH THIS */

document.addEventListener("keydown", (e) => {

  if (
    (e.key >= "0" && e.key <= "9") ||
    ["+", "-", "*", "/", ".", "%"].includes(e.key)
  ) {
    appendValue(e.key);
  }

  // ENTER or = key
  else if (e.key === "Enter" || e.key === "=") {
    calculate();
  }

  // BACKSPACE
  else if (e.key === "Backspace") {
    deleteLast();
  }

  // ESC KEY
  else if (e.key === "Escape") {
    clearScreen();
  }

});