class ShockLine{
  constructor(x, y, x2, y2, newColor){
    this.x = x;
    this.y = y;
    this.x2 = x2;
    this.y2 = y2;
    this.currentX = x;
    this.currentY = y;
    this.currentAlpha = 255;
    this.mainColor = newColor;
    this.isDone = false;
    this.isDrawing = true;
  }
  
  update(){
    if(!this.isDone){
      this.currentAlpha -= 5;
    }
    
    // if(this.isDrawing){
    //   if(this.currentX >= this.x2 && this.currentY >= this.y2){
    //     this.isDrawing = false;
    //   } else {
    //     this.currentX+=20;
    //     this.currentY+=20;
    //   }
    // }
    
    
    if(this.currentAlpha <= 0){
      this.isDone = true;
    }
  }
  
  display(){
    // noFill();
    stroke(this.mainColor, this.currentAlpha);
    line(this.x, this.y, this.x2, this.y2);
  }
}