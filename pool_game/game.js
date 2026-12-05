var back = createSprite(200, 200);
var kk = createSprite(360, 360);
kk.setAnimation("coin_gold_1");
var ball = createSprite(100, 200);
var ball2 = createSprite(150, 100);
var ball3 = createSprite(200, 300);
var ball4 = createSprite(300, 100);
var black_adam = createSprite(200, 200);
black_adam.setAnimation("pieceBlack_multi04_1");
back.setAnimation("sports_billards_1");
ball.setAnimation("eightball_1");
ball2.setAnimation("eightball_2");
ball3.setAnimation("eightball_3");
ball3.setAnimation("eightball_4");
ball4.setAnimation("eightball_5");
ball.scale = 0.1;
ball2.scale = 0.1;
ball3.scale = 0.1;
ball4.scale = 0.1;
black_adam.scale = 1;
black_adam.debug = false;
black_adam.setCollider("circle");
function draw() {
  background("white");
  if (keyDown("down")) {
    black_adam.y = black_adam.y + 4;
  }
  if (keyDown("left")) {
    black_adam.x = black_adam.x - 4;
  }
  if (keyDown("right")) {
    black_adam.x = black_adam.x + 4;
  }
  if (keyWentUp("up")) {
    black_adam.y = black_adam.y - 30;
  }
  if (ball.isTouching(kk)) {
    ball.scale = 0;
  }
  if (black_adam.isTouching(ball)) {
    black_adam.displace(ball);
  }
  if (black_adam.isTouching(ball2)) {
    black_adam.displace(ball2);
  }
  if (black_adam.isTouching(ball3)) {
    black_adam.displace(ball3);
  }
  if (black_adam.isTouching(ball4)) {
    black_adam.displace(ball4);
  }
  if (ball2.isTouching(kk)) {
    ball2.scale = 0;
  }
  if (ball3.isTouching(kk)) {
    ball3.scale = 0;
  }
  if (ball4.isTouching(kk)) {
    ball4.scale = 0;
  }
  drawSprites();
}