var coin = createSprite(200,10);
coin.setAnimation("coin_gold_1");

var bunny = createSprite(200,350);
bunny.setAnimation("bunny1_ready_1");


var score = 0;
var score;
setCoin();
function draw() {
  background("gold");
  
  if (coin.isTouching(bunny)) {
    score = score + 1;
  }
  if(keyDown("left")){
    bunny.x = bunny.x - 4;
  }
  
  if(keyDown("right")){
    bunny.x = bunny.x + 4;
  }
  
  if (coin.isTouching(bunny)) {
    coin.x = randomNumber(1, 400);
    coin.y = 10;
  }
  
  if(coin.y > 400){
    setCoin();
  }
  
  if (400 < coin.y) {
    bunny.setAnimation("emoji_12_1");
    bunny.scale = 0.5;
    background("red");
    fill("yellow");
    textSize(40);
    text("game over", 100, 200);
  }
  
  textSize(20);
  text("Score: " + score, 10, 10, 100, 100);
  drawSprites();
}
function setCoin(){
coin.velocityY = 9;
}