class Gong{
  constructor(x, y, size){
    this.x = x;
    this.y = y;
    this.currentSize = size;
    this.defaultSize = size;
    this.hitSize = size + 15;
    // this.gongNote = gongNote;
    this.gongColor = color(128, 125, 38);
    this.gongTip = color(209, 204, 67);
  }
  
  defaultGong(){
    this.currentSize = this.defaultSize;
  }
  
  hitGong(){
    this.currentSize = this.hitSize;
  }
  
  showText(num){
    fill("white");
    textSize(28);
    text(num, this.x - 10, this.y - 105);
  }
  
  display(){
    fill(this.gongColor);
    circle(this.x, this.y, this.currentSize);
    
    fill(this.gongTip);
    circle(this.x, this.y, this.currentSize/2);
    
  }
  

}