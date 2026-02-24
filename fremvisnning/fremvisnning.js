//Til dem som læser, det her burde være grundstrukturen i vores kode som vi kan lave en prototype herfra.
//Det eneste struktur som vi mangler står nedenunder, og derefter burde det bare være visuelle/artisctic elementer som vi skal incorporate for at gøre det immersive. 
//Hvis i har nogen ideer til hvad der kunne være fedt at lave så smid det ind i idelisten :)


  //TDL
  //keyIsPressed/mouseClicked (enter) for at forsætte dialog
  //Find ud af at integrer en GIF som baggrund
  //lav så dialogue skrives ud over tid og brug sound effects for snakkelyd (undertale style ts)
  //lav soundloops så når enter (next dialogue) calles, så stopper den nuværende lyd og starter ny

  //Major TDL
  //Find ud af hvordan vi skifter baggrunden naturligt og integrer hinandens kode uden at det hele kollapser

  //Ide liste

//Background
let skov;

//Asset Loading area
function preload() {
  skov = loadImage('nature.png');
    
}


//For the dialogue box to control/show text
let currentText = "";


//Think of node as an object which represents a certain part of a document 
//In this instance we use it to control the dialogue displayed in the dialogueBox
let currentNode = "start";

//Array for buttons and retrieves the amount from the amount of dialogue options just under
let buttons = [];

//This is the textpath script
//Each key (start, Yespath, noPath) is a dialogue node which we can track and use to call the corresponding dialogue based on the options selected
// the text is what appears in the dialogue box, options are the array of choices which we can make.
//The label is what appears on the button and next is the node which it will move on to when selected
let dialogue = {
  start: {
    text: "Do you trust me?",
    options: [
      {label:"Yes", next: "yesPath" },
      {label: "No", next: "noPath" }
    ]
  },

  yesPath: {
    text: "Good.",
    options: [
      {label: "So where am i, and who are you?", next: "CuriousPath"},
      {label: "So what do we do now", next: "confusedPath"}
    ]
  },

  noPath: {
    text: "That is unfortunate.",
    options: [
      {label: "Im sorry, i just don't know you", next: "apologeticPath"},
      {label: "Can you just tell me where i am?", next: "annoyedPath"}
    ]
  },

  annoyedPath: {
    text: "Idk mate somewhere in the future"
  }
};


//Setup
function setup() {

 //placeholder just same size as png.
 createCanvas(1080, 840);

 loadNode("start");

for (let i = 0; i < dialogue.length; i++) {
  let btn = createDO(
    dialogue[i],    //Text from array
    800,           // X location
    200 + i * 100,  // Y location (stacked vertically)
    () => loadNode(option.next)
  );
  buttons.push(btn);
 }
}


//Draw
function draw() {

  //Skal erstattes for gif baggrund
  image(skov, 0, 0);

  dialogueBox(0, 700, currentText);
  


}


//Functions for buttons and text boxes

//Just need to enter coordinates, and message in ''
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

function createDO(label, x, y, onClickFunction) {
  
  //Creation and location
  let btn = createButton(label);
  btn.position(x, y);

  //minimum size of button
  btn.style('min-width', '200px');
  btn.style('min-height', '80px');

  //Control for text so it doesn't touch borders (padding) and 15px top and bottom, and 25px left and right
  btn.style('padding', '15px 25px');
  

  //Background and border
  btn.style('background-color', '#52342B');
  btn.style('border', '8px solid #765D1A');

  //Text style
  btn.style('color', '#ffffff'); // White text

  // Set margin and cursor style
  btn.style('margin', '10px');
  btn.style('cursor', 'pointer');

  btn.style('white-space', 'normal');   // allows wrapping
  btn.style('text-align', 'center');
  btn.style('word-wrap', 'break-word');
  btn.style('max-width', '250px'); //Prevents text from becoming to long
  
  //Click behaviour
  if (onClickFunction) {
    btn.mousePressed(onClickFunction);
  }

  return btn;
  } 
  

//loadNode updates currentNode, then it looks up the dialogue data.(The first instance being dialogue['start'])
//Then it sets the currentText in our dialogueBox to the correct text and deletes all old buttons.
//And then it creates new buttons based on the node's options
function loadNode(nodeName) {
  currentNode = nodeName;

  let node = dialogue[nodeName];

  currentText = node.text;

  //Removes old button
  buttons.forEach(btn => btn.remove());
  buttons = [];

  // Create new buttons
  for (let i = 0; i < node.options.length; i++) {
    let option = node.options[i];

    let btn = createDO(
      option.label,
      800,
      200 + i * 100,
      () => loadNode(option.next)
    );

    buttons.push(btn);
  }

}