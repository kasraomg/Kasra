// Test game: move the paddle with the arrow keys and keep the apple bouncing.
var paddle = createSprite(200, 375, 80, 12);
paddle.shapeColor = "green";
var apple = createSprite(200, 50);
apple.setAnimation("apple");
apple.scale = 0.05;
apple.velocityX = randomNumber(-3, 3);
apple.velocityY = 4;
createEdgeSprites();
var score = 0;

function draw() {
  background("lightblue");
  if (keyDown("left")) { paddle.x = paddle.x - 6; }
  if (keyDown("right")) { paddle.x = paddle.x + 6; }
  apple.bounceOff(leftEdge);
  apple.bounceOff(rightEdge);
  apple.bounceOff(topEdge);
  if (apple.isTouching(paddle)) { score = score + 1; }
  apple.bounceOff(paddle);
  if (apple.y > 420) {
    // The apple fell past the paddle: start again at the top
    apple.x = 200;
    apple.y = 50;
    score = 0;
  }
  drawSprites();
  fill("black");
  textSize(20);
  text("Score: " + score, 20, 30);
}
