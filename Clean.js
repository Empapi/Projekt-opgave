//TDL
///keyIsPressed/mouseClicked (enter) for at forsætte dialog
//lav så dialogue skrives ud over tid og brug sound effects for snakkelyd (undertale style ts)
//lav soundloops så når enter (next dialogue) calles, så stopper den nuværende lyd og starter ny
//eventuelt flere områder per major område (bare add flere bagrunde med mindre transitions)


//Camera som scanner og laver en karakter i pixelart

  
//Major TDL
//Find ud af hvordan vi skifter baggrunden naturligt og integrer hinandens kode uden at det hele kollapser

//Ide liste


// =============================
// BACKGROUND
// =============================
let autumn;

// =============================
// Asset loading / PRELOAD
// =============================
function preload() {
  autumn = createVideo('autumn.mp4');
}

// =============================
// DIALOGUE STATE AND OTHER BUTTONS
// =============================
let currentNode = "start";
let buttons = [];
let showControls = false;
let helpButton;

// =============================
// SETUP
// =============================
function setup() {

createCanvas(1080, 840);

loadNode("start");

helpButton = controlButton("Help", controlMenu);

//Video
  autumn.size(1080, 840);
  autumn.volume(0);
  autumn.loop();
  autumn.hide();
  
}


// =============================
// DRAW LOOP
// =============================
function draw() {

  let img = autumn.get();
  image(img, 0, 0);
  
  
  dialogueBox(0, 700, displayedText);

  if (showControls) {
    push();
    fill(40, 25, 20);
    stroke(118, 93, 26);
    strokeWeight(4);
    rect(100, 100, 300, 300);
  
    noStroke();
    fill(255);
    textAlign(LEFT, TOP);
    textSize(18);
    text("Enter - finishes text\nR - restarts the level\n123 selects level manually", 120, 120);
    pop();
  }

  
}

function dialogueBox() {
  let boxHeight = 140;
  let y = height - boxHeight;

    push();
    translate(0, y);
      
      //Main Box
      strokeWeight(2);
      fill(85, 52, 43);
      rect(0, 0, width, boxHeight);

      //Gold Lines
      strokeWeight(5);
      stroke(118, 93, 26);
      line(0, 0, width, 0);
      line(0, boxHeight - 5, width, boxHeight - 5);
      line(0, 0, 0, boxHeight);
      line(width - 2, 0, width - 2, boxHeight);

      //Corner Squares
      strokeWeight(2);
      fill(212, 182, 35);
      rect(0, -5, 20, 20);
      rect(width - 20, -5, 20, 20);
      rect(0, boxHeight - 20, 20, 20);
      rect(width - 20, boxHeight - 20, 20, 20);

      //text
      textAlign(CENTER, CENTER);
      textSize(16);
      noStroke(); //If removed the text will gain the same golde border as the dialogue boxes????
      fill(255);
      text(displayedText, width / 2, boxHeight / 2);

      pop();
  }

function choiceBox(choice, x, y, onClickFunction) {
  
  //Creation and location
  let btn = createButton(choice);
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

  btn.mouseOver(() => {
  btn.style('box-shadow', `
    0 0 10px #D4B623,
    0 0 20px #D4B623`
  );
  });

  btn.mouseOut(() => {
  btn.style('box-shadow', 'none');
  });
  
  //Click behaviour
  if (onClickFunction) {
    btn.mousePressed(onClickFunction);
  }

  return btn;
  } 
  
//Controls option boxes and positioning
function loadNode(nodeName) {
  currentNode = nodeName;

  let node = dialogue[nodeName];

  displayedText = node.text;

  //Removes old button
  buttons.forEach(btn => btn.remove());
  buttons = [];

  // Create new buttons
  for (let i = 0; i < node.options.length; i++) {
    let option = node.options[i];

    let btn = choiceBox(
      option.choice,
      width * 0.75,
      height * 0.25 + i * 125,
      () => loadNode(option.next)
    );

    buttons.push(btn);
  }

}

//Menu for controls
function controlButton(text, onClickFunction) {
  let btn1 = createButton(text);

  btn1.position(100, 20);
  
  //minimum size of button
  btn1.style('min-width', '100px');
  btn1.style('min-height', '50px');  

  //Background and border
  btn1.style('background-color', '#52342B');
  btn1.style('border', '8px solid #765D1A');

  //Text style
  btn1.style('color', '#ffffff'); // White text

  // Set margin and cursor style
  btn1.style('margin', '10px');
  btn1.style('cursor', 'pointer');

  btn1.style('white-space', 'normal');   // allows wrapping
  btn1.style('text-align', 'center');
  btn1.style('word-wrap', 'break-word');
  btn1.style('max-width', '250px'); //Prevents text from becoming to long

  btn1.mouseOver(() => {
  btn1.style('box-shadow', `
    0 0 10px #D4B623,
    0 0 20px #D4B623`
  );
  });

  btn1.mouseOut(() => {
  btn1.style('box-shadow', 'none');
  });

  if (onClickFunction) {
    btn1.mousePressed(onClickFunction);
  }

  return btn1;
}

function controlMenu() {
  showControls = !showControls; //Toggle visibility
}