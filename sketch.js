var bg, background_img, bow, bow_img, redBalloon, redBalloon_img, pinkBalloon, pinkBalloon_img, greenBalloon, greenBalloon_img, 
blueBalloon, blueBalloon_img, arrow, arrow_img, gameState = "start", randNum, endBoundary, lives = 3, score = 0;

function preload() {
    background_img = loadImage("background0.png");
    bow_img = loadImage("bow0.png")
    redBalloon_img = loadImage("red_balloon0.png");
    pinkBalloon_img = loadImage("pink_balloon0.png");
    greenBalloon_img = loadImage("green_balloon0.png");
    blueBalloon_img = loadImage("blue_balloon0.png");
    arrow_img = loadImage("arrow0.png");
}

function setup() {
    createCanvas(400, 400);

    bg = createSprite(0, 0, 400, 400);
    bg.addImage("background", background_img);
    bg.scale = 2.1;
    bg.velocityX = -4;

    bow = createSprite(360, 200, 10, 10);
    bow.addImage("bow", bow_img);

    redBalloonsGroup = new Group();
    pinkBalloonsGroup = new Group();
    greenBalloonsGroup = new Group();
    blueBalloonsGroup = new Group();
    arrowsGroup = new Group();

    endBoundary = createSprite(400, 200, 10, 400);
    endBoundary.visible = false;
}

function draw() {
    drawSprites();

    textSize(12);
    fill("black");
    text("Lives: " + lives, 345, 20);
    text("Score: " + score, 345, 40);

    if (gameState == "start") {
        pinkBalloonsGroup.destroyEach();
        greenBalloonsGroup.destroyEach();
        redBalloonsGroup.destroyEach();
        blueBalloonsGroup.destroyEach();
        bg.velocityX = 0;

        textSize(24);
        text("Press ENTER to start the game", 30, 200);

        if (keyWentDown("enter")) {
            gameState = "play";
        }

    } else if (gameState == "play") {
        
        if (keyWentDown("space")) {
            arrow = createSprite(340, bow.y, 40, 40);
            arrow.debug = false;
            arrow.setCollider("rectangle", 0, 0, 250, 50);
            arrowsGroup.add(arrow);
            arrow.addImage("arrow", arrow_img);
            arrow.scale = 0.2;
            arrow.velocityX = -6
        }
        bg.velocityX = -4;

        bow.y = mouseY;
        
        if (bg.x < 0) {
            bg.x = bg.width / 2;
        }

        spawnBalloons();

        if (redBalloonsGroup.isTouching(endBoundary)) {
            lives -= 1;
            if (lives > 0) {
                gameState = "start";
            } else {
                gameState = "end";
            }

        }

        if (blueBalloonsGroup.isTouching(endBoundary)) {
            lives -= 1;
            if (lives > 0) {
                gameState = "start";
            } else {
                gameState = "end";
            }
        }

        if (greenBalloonsGroup.isTouching(endBoundary)) {
            lives -= 1;
            if (lives > 0) {
                gameState = "start";
            } else {
                gameState = "end";
            }
        }

        if (pinkBalloonsGroup.isTouching(endBoundary)) {
            lives -= 1;
            if (lives > 0) {
                gameState = "start";
            } else {
                gameState = "end";
            }
        }

        for (var i = 0; i < redBalloonsGroup.length; i++) {
            if (arrowsGroup.isTouching(redBalloonsGroup[i])) {
                redBalloonsGroup[i].destroy();
                arrowsGroup.destroyEach();
                score += 1;
            }
        }

        for (var i = 0; i < pinkBalloonsGroup.length; i++) {
            if (arrowsGroup.isTouching(pinkBalloonsGroup[i])) {
                pinkBalloonsGroup[i].destroy();
                arrowsGroup.destroyEach();
                score += 1;
            }
        }

        for (var i = 0; i < blueBalloonsGroup.length; i++) {
            if (arrowsGroup.isTouching(blueBalloonsGroup[i])) {
                blueBalloonsGroup[i].destroy();
                arrowsGroup.destroyEach();
                score += 1;
            }
        }

        for (var i = 0; i < greenBalloonsGroup.length; i++) {
            if (arrowsGroup.isTouching(greenBalloonsGroup[i])) {
                greenBalloonsGroup[i].destroy();
                arrowsGroup.destroyEach();
                score += 1;
            }
        }

        

    } else if (gameState = "end") {
        bg.velocityX = 0;
        textSize(24);
        text("You Lost", 30, 200);
        greenBalloonsGroup.destroyEach();
        blueBalloonsGroup.destroyEach();
        pinkBalloonsGroup.destroyEach();
        redBalloonsGroup.destroyEach();
    }
}

function spawnRedBalloon() {
    if (frameCount % 60 == 0) {
        redBalloon = createSprite(20, 100, 40, 40);
        redBalloonsGroup.add(redBalloon);
        redBalloon.velocityX = 4;
        redBalloon.addImage("red_balloon", redBalloon_img);
        redBalloon.scale = 0.1;
        redBalloon.y = Math.round(random(30, 360));
    }
}

function spawnPinkBalloon() {
    if (frameCount % 60 == 0) {
        pinkBalloon = createSprite(20, 100, 40, 40);
        pinkBalloonsGroup.add(pinkBalloon);
        pinkBalloon.velocityX = 4;
        pinkBalloon.addImage("pink_balloon", pinkBalloon_img);
        pinkBalloon.scale = 1.4;
        pinkBalloon.y = Math.round(random(30, 360));
    }
}

    

function spawnBlueBalloon() {
    if (frameCount % 60 == 0) {
        blueBalloon = createSprite(20, 100, 40, 40);
        blueBalloonsGroup.add(blueBalloon);
        blueBalloon.velocityX = 4;
        blueBalloon.addImage("blue_balloon", blueBalloon_img);
        blueBalloon.scale = 0.1
        blueBalloon.y = Math.round(random(30, 360));
    }
}

function spawnGreenBalloon() {
    if (frameCount % 60 == 0) {
        greenBalloon = createSprite(20, 100, 40, 40);
        greenBalloonsGroup.add(greenBalloon);
        greenBalloon.velocityX = 4;
        greenBalloon.addImage("green_balloon", greenBalloon_img);
        greenBalloon.scale = 0.1
        greenBalloon.y = Math.round(random(30, 360));
    }
}

function spawnBalloons() {
    randNum = Math.round(random(1, 4));
    if (randNum == 1) {
        spawnRedBalloon();
    } else if (randNum == 2) {
        spawnPinkBalloon();
    } else if (randNum == 3) {
        spawnGreenBalloon();
    } else {
        spawnBlueBalloon();
    }
}