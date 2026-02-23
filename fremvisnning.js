  //keyIsPressed (enter) for at forsætte dialog

  //Brug arrays til at calle den dialog der skal bruges og knapper frem igen
  //lav functions om til knapper der kan klikkes
  //lav så dialogue skrives ud over tid og brug sound effects for snakkelyd (undertale style ts)
  //lav soundloops så når enter (next dialogue) calles, så stopper den nuværende lyd og starter ny


let skov;
//Buttons
let button1;
let button2;
let button3;

//Arrays for dialogue being called
let introT = ['oi','cunt', 'what ya doing'];

function preload() {
  skov = loadImage('nature.png');
    
}


function setup() {

//placeholder just same size as png.
 createCanvas(1080, 840);
 background(185);

 //Buttons for dialog options:
 //Current issue calls the function as a dialogue
 button1 = createButton('oi');
 button1.position(100, 100);

 button1.style('width', '200px');
 button1.style('height', '80px');

 button1.style('background-color', '#52342B');
 button1.style('border', '8px solid #765D1A');

 button1.style('color', '#ffffff'); // White text
 button1.style('padding', '10px');

 

 //Test for making dialogueboxes being called automatically
 if (introT === 3) {
  textBox(700, 400), textBox(700, 500);
  }
}

function draw() {

  //Skal erstattes for gif baggrund
  image(skov, 0, 0);

  dialogueBox(0, 700, "bwah")
  


}

//Just need to enter coordinates, and message in ""
function textBox(x, y, message) {
    push();
    translate(x, y);
      
      //textbox
      strokeWeight(2);
      fill(85, 52, 43);
      rect(0, 0, 200, 80);

      //lines inbetween
      strokeWeight(5);
      stroke(118, 93, 26);
      //vertical lines
      line(0, 0, 200, 0);
      line(0, 80, 200, 80);
      //horizontal lines
      line(200, 0, 200, 80);
      line(0, 0, 0, 80);

      //border squares
      strokeWeight(2);
      fill(212, 182, 35);
      rect(-10, -10, 20, 20);
      rect(190, -10, 20, 20);
      rect(-10, 70, 20, 20);
      rect(190, 70, 20, 20);

      //text
      textAlign(CENTER, CENTER);
      textSize(14);
      fill(255);
      noStroke();
      text(message, 100, 40);

      pop();
  }
function dialogueBox(x, y, message) {
    push();
    translate(x, y);
      
      //textbox
      strokeWeight(2);
      fill(85, 52, 43);
      rect(0, 0, 1080, 140);

      //lines inbetween
      strokeWeight(5);
      stroke(118, 93, 26);
      //vertical lines
      line(0, 0, 1080, 0);
      line(0, 135, 1080, 135);
      //horizontal lines
      line(0, 0, 0, 140);
      line(1078, 0, 1078, 140);

      //border squares
      strokeWeight(2);
      fill(212, 182, 35);
      rect(0, -5, 20, 20);
      rect(1060, -5, 20, 20);
      rect(0, 120, 20, 20);
      rect(1060, 120, 20, 20);

      //text
      textAlign(CENTER, CENTER);
      textSize(14);
      fill(255);
      noStroke();
      text(message, 540, 70);

      pop();
  }
