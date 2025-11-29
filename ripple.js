class Ripple{
  constructor(x, y, size){
    this.x = x;
    this.y = y;
    this.size = size;
    this.currentAlpha = 255;
    this.mainColor = color(128, 125, 38);
    this.isDone = false;
  }
  
  update(){
    if(!this.isDone){
      this.size += 5;
      this.currentAlpha -= 0.01;
    }
    
    
    if(this.currentAlpha <= 0){
      this.isDone = true;
    }
  }
  
  display(){
    noFill();
    // stroke(this.mainColor, this);
    // noStroke();
    stroke(this.mainColor, this.currentAlpha);
    circle(this.x, this.y, this.size);
  }
}