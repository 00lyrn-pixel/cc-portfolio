// 玩家的位置
let x = 300;
let y = 320;

// 对话状态
let talking = false;
let message = "";
let backgroundImg;

async function setup() {
  createCanvas(600, 400).parent("sketch");
  backgroundImg = await loadImage("images/factory-top-view.png");
}

function draw() {
  image(backgroundImg, 0, 0, 600, 400);

  // 三个 NPC
  fill(100);
  rect(100, 150, 30, 50);
  rect(285, 150, 30, 50);
  rect(470, 150, 30, 50);

  // NPC 的名字
  fill(0);
  textSize(12);
  text("Bodyguard", 90, 140);
  text("Worker", 280, 140);
  text("Rat", 475, 140);

  // 没有对话时，允许玩家移动
  if (talking == false) {
    if (keyIsDown(LEFT_ARROW)) x = x - 2;
    if (keyIsDown(RIGHT_ARROW)) x = x + 2;
    if (keyIsDown(UP_ARROW)) y = y - 2;
    if (keyIsDown(DOWN_ARROW)) y = y + 2;
  }

  // 不让玩家走出画布
  x = constrain(x, 0, width - 30);
  y = constrain(y, 0, height - 50);

  // 黄色方块代表玩家
  fill(220, 190, 80);
  rect(x, y, 30, 50);

  // 靠近 NPC 时，显示提示
  fill(0);
  textSize(12);

  if (talking == false) {
    text("Arrow keys to move. Approach an NPC and click their square.", 20, 25);

    if (dist(x + 15, y + 25, 115, 175) < 80) {
      text("Click to talk", 85, 220);
    }

    if (dist(x + 15, y + 25, 300, 175) < 80) {
      text("Click to talk", 270, 220);
    }

    if (dist(x + 15, y + 25, 485, 175) < 80) {
      text("Click to talk", 455, 220);
    }
  }

  // 对话框最后画，显示在人物上方
  if (talking == true) {
    fill(245);
    rect(20, 280, 560, 100);

    fill(0);
    textSize(16);
    text(message, 35, 295, 530, 55);

    textSize(12);
    text("Click anywhere to close", 35, 365);
  }
}

// 点击鼠标时，检查是否交谈
function mousePressed() {
  // 正在对话，就关闭
  if (talking == true) {
    talking = false;
    return;
  }

  // 靠近保镖，并点击他的方块
  if (
    dist(x + 15, y + 25, 115, 175) < 80 &&
    mouseX > 100 && mouseX < 130 &&
    mouseY > 150 && mouseY < 200
  ) {
    message =
      "Bodyguard: The company closed and everyone left. I used to guard the director.";
    talking = true;
  }

  // 靠近维修工，并点击他的方块
  if (
    dist(x + 15, y + 25, 300, 175) < 80 &&
    mouseX > 285 && mouseX < 315 &&
    mouseY > 150 && mouseY < 200
  ) {
    message =
      "Worker: They recorded how I fixed machines to train an AI. Once it learned, they let me go. The fan here still needs me. It breaks every Tuesday.";
    talking = true;
  }

  // 靠近老鼠，并点击它的方块
  if (
    dist(x + 15, y + 25, 485, 175) < 80 &&
    mouseX > 470 && mouseX < 500 &&
    mouseY > 150 && mouseY < 200
  ) {
    message =
      "Rat: When the factory closed, the canteen closed too. That was my food supply.";
    talking = true;
  }
}

// 放在网页里时，按方向键不要让整个网页上下滚动
function keyPressed() {
  if (keyCode == LEFT_ARROW || keyCode == RIGHT_ARROW ||
      keyCode == UP_ARROW || keyCode == DOWN_ARROW) {
    return false;
  }
}
