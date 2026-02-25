var gameStart = true;
var canvas = document.getElementById('canvas');
var ctx = canvas.getContext('2d');

canvas.width = window.innerWidth - 100;
canvas.height = window.innerHeight - 100;

//배경 사진
var bgImg = new Image();
bgImg.src = 'bgpic.png';
var bgX = 0;

function drawBackground() {
    var bgSpeed = 2 + score/2000;
    bgX -= bgSpeed;

    if(bgX <= -canvas.width) {
        bgX = 0;
    }

    ctx.drawImage(bgImg,bgX,-70,canvas.width,canvas.height);
    ctx.drawImage(bgImg, bgX + canvas.width, -70, canvas.width, canvas.height);
}

var image2 = new Image();
image2.src = 'dino.png';

//공룡 이미지, 히트박스
var dino = {
    x : 10,
    y : 200,
    width : 80,
    height : 80,  
    draw(){

        const hx = this.x + this.width * 0.18;
        const hy = this.y + this.height * 0.18;
        const hw = this.width * 0.64;
        const hh = this.height * 0.64;
      
        ctx.fillStyle = 'yellow';
        // ctx.fillRect(hx, hy, hw, hh); // debug hitbox
        ctx.drawImage(image2, this.x, this.y, this.width, this.height);
    }
}

var image1 = new Image();
image1.src = 'cactus.png';

//장애물 클래스
class Cactus {
    constructor(){
        this.x = canvas.width + 50;
        this.y = 200;
        this.width = 80;
        this.height = 80;
    }
    draw(){
        
        const hx = this.x + this.width * 0.18;
        const hy = this.y + this.height * 0.18;
        const hw = this.width * 0.64;
        const hh = this.height * 0.64;

        ctx.fillStyle = 'red';
        // ctx.fillRect(hx, hy, hw, hh); // debug hitbox
        ctx.drawImage(image1, this.x, this.y, this.width, this.height);
    }
}
var cactus = new Cactus();
cactus.draw();

//변수
var timer = 0;
var cactusArray = [];
var jumpTimer = 0;
var animation;
var score = 0;
var nextSpawn = 80;
var basespeed = 3;

//프레임 애니메이션
function frameAction() {
    if(!gameStart) return;

    var gameSpeed = basespeed + score /200;

    animation = requestAnimationFrame(frameAction);
    timer++;
    if(timer % 6 === 0 ) {
        score++;
    }

    ctx.clearRect(0,0, canvas.width, canvas.height);

    // draw moving background first
    drawBackground();

    var time = randomTime();

    if(timer === nextSpawn){
        var cactus = new Cactus();
        cactusArray.push(cactus);
        nextSpawn = timer + randomTime();
    }

    cactusArray.forEach((a, i, o)=>{
        if(a.x < 0) {
            o.splice(i,1)
        }

        a.x -= gameSpeed;
        //핵
        // var distance = a.x - (dino.x + dino.width);
         // if(distance > 0 && distance < 35 && dino.y >= 200) {
        //     jump = true;
        // }

        collision(dino, a);

        a.draw();
    })

    if(jump == true) {
        dino.y -= 6;
        jumpTimer ++;
    }
    if(jump == false) {
        if(dino.y < 200){
            dino.y += 5;
        }
    }
    if(jumpTimer > 24) {
        jump = false;
        jumpTimer = 0;
    }

    dino.draw()

    ctx.fillStyle = 'black';
    ctx.font = '20px Arial';
    ctx.fillText('Score: ' + score, 20,30);

}


frameAction();


// 충돌 확인

function collision(dino, cactus) {
    const d = {
        x: dino.x + dino.width * 0.18,
        y: dino.y + dino.height * 0.18,
        w: dino.width * 0.64,
        h: dino.height * 0.64
    };
    
    const c = {
    x: cactus.x + cactus.width * 0.12,
    y: cactus.y + cactus.height * 0.12,
    w: cactus.width * 0.76,
    h: cactus.height * 0.76
    };

    if (
    d.x < c.x + c.w &&
    d.x + d.w > c.x &&
    d.y < c.y + c.h &&
    d.y + d.h > c.y
    ) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    cancelAnimationFrame(animation);
    gameStart = false;
    }
}

//점프 코드

var jump = false;

document.addEventListener('keydown', function(e){
    if(e.code === 'Space' && dino.y >=120){ 
        jump = true;
    }
})

//랜덤 장애물
function randomTime() {
    var randTime = Math.floor(Math.random() * 120 + 60);
    return randTime;
}

//버튼 만들기
function restart() {
    const btn1 = document.getElementById("one");

    btn1.addEventListener('click', function(){
        cancelAnimationFrame(animation)
        // 상태 초기화
        gameStart = true;
        timer = 0;
        score = 0;
        jump = false;
        jumpTimer = 0;
        cactusArray = [];
        nextSpawn = 80;
        bgX = 0;
        dino.y = 200;

        // 다시 시작
        frameAction();
    })

}
restart();
