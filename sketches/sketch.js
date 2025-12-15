
let colors = [];
let myCanvas;

function setup() {
  myCanvas = createCanvas(285, 110);
  //myCanvas = createCanvas(windowWidth, windowHeight);
  myCanvas.parent('p5-canvas');
  myCanvas.doubleClicked(() => {
    console.log('double clicked');
    background(255);
  });
  
  // Set the size of the canvas
  colors[0] = color(45, 244, 0); // Initialize colors
  colors[1] = color(0, 0, 255);
  colors[2] = color(255,0,0);


}



function draw() {

 drawWithMouse();

  
}

function drawWithMouse() {
    if (mouseIsPressed) {
       
        background(255,255,255,5);
        
        // Draw a circle at the mouse position
        fill(random(colors),70); // Set color to black
     
     line(mouseX, mouseY,pmouseX, pmouseY)
      strokeWeight(5);

    }
}

//double click screen to clear
// function doubleClicked() {
//     console.log("double clicked");
//     background(255,255,255);
// }