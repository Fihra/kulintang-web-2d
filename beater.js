class Beater{
  constructor(x, y, sizeWidth, sizeHeight){
    this.x = x;
    this.y = y;
    this.sizeWidth = sizeWidth;
    this.sizeHeight = sizeHeight;
  }
  
  display(){
    rect(this.x, this.y, this.sizeWidth, this.sizeHeight);
  }
  
}