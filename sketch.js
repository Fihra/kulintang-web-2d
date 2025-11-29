let kulintang = [];
let kulintangTuning = ["C4", "C#4", "F4", "G4", "Ab4", "A4", "Bb4", "C5" ];

let ripples = [];

let beaters = {};
let vectorLines = [];

let startingX;
let startingY;

let kulintangStandColors;

let membranes = new Tone.MembraneSynth();
let metals = new Tone.PolySynth(Tone.MetalSynth).toDestination();
metals.set(
{
  detune: -6200
});

let synth = new Tone.PolySynth(Tone.MembraneSynth).toDestination();
synth.set(
{
  envelope:{
    attack: 0.1,
    decay: 0.3,
    sustain: 0.5,
    release: 0.4
  },
  detune: 700,
});

let reverb = new Tone.Reverb({
  decay: 1,
  predelay: 0.05
}).toDestination();

synth.connect(reverb);
metals.connect(reverb);

const vol = new Tone.Volume(-24).toDestination();

synth.connect(vol);
metals.connect(vol);
function setup() {
  createCanvas(windowWidth, windowHeight);
  
  Tone.Transport.start();
  
  // Tone.Master.volume = -45;
  
  console.log(Tone.Master.volume);
  for(let i = 0; i < 8; i++){
    const gong = new Gong(((width/3) + i * 155) - 190, height/2, 105 - (i * 5.5));
    kulintang.push(gong);
  }
  
  kulintangStandColors = [
    color(255, 255, 0),//yellow
    color(0, 155, 0),//green
    color(255, 0, 0),//red
    color(255, 255, 255)//whitie
]
  
  startingX = random(width);
  startingY = random(height);
  
}

function draw() {
  background(0);
  
  for(let i = 0; i < kulintang.length; i++){
    kulintang[i].display();
    kulintang[i].showText(i + 1);
  }
  
  for(let r = 0; r < ripples.length; r++){
    if(ripples[r].isDone){
      ripples.splice(r, 1);
    }
    
    ripples[r].display();
    ripples[r].update();  
  }
    
  if(vectorLines.length > 0){
      for(let sl = 0; sl < vectorLines.length; sl++){
        if(vectorLines[sl].isDone){
          vectorLines.splice(sl, 1);
        } else {
          vectorLines[sl].display();
          vectorLines[sl].update();
        }
      }
  }
    
}

function keyTyped(){
  if(key >= '0' && key <= '8'){
    kulintang[key - 1].hitGong();
    let newRipple = new Ripple(kulintang[key - 1].x, kulintang[key - 1].y, kulintang[key - 1].currentSize);
    ripples.push(newRipple);
    
    
    let x2 = random(width);
    let y2 = random(height);

    console.log(random(kulintangStandColors.length));
    
    let newColor = kulintangStandColors[Math.floor(random(kulintangStandColors.length))];
    
    let newLine = new ShockLine(startingX, startingY, x2, y2, newColor);
    vectorLines.push(newLine);
  
    startingX = x2;
    startingY = y2;
        
    synth.triggerAttackRelease(kulintangTuning[key - 1], "8n");
    metals.triggerAttackRelease(kulintangTuning[key - 1], "8n");
  }
}

function keyReleased(){
  for(let k of kulintang){
    k.defaultGong();
  }
}
