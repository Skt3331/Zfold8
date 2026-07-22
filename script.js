// ===============================
// Galaxy Campaign Studio
// script.js - Part 1
// ===============================

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const upload = document.getElementById("upload");

const zoomIn = document.getElementById("zoomIn");
const zoomOut = document.getElementById("zoomOut");

const rotateLeft = document.getElementById("rotateLeft");
const rotateRight = document.getElementById("rotateRight");

const resetBtn = document.getElementById("reset");
const fitBtn = document.getElementById("fit");

const downloadBtn = document.getElementById("download");

const bg = new Image();
bg.src = "assets/background.png";

let userImage = new Image();

let hasImage = false;

let scale = 1;
let rotation = 0;

let posX = 540;
let posY = 675;

let dragging = false;

let startX = 0;
let startY = 0;

function drawCanvas(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    if(bg.complete){

        ctx.drawImage(bg,0,0,canvas.width,canvas.height);

    }

    if(hasImage){

        ctx.save();

        ctx.translate(posX,posY);

        ctx.rotate(rotation*Math.PI/180);

        ctx.scale(scale,scale);

        ctx.drawImage(
            userImage,
            -userImage.width/2,
            -userImage.height/2
        );

        ctx.restore();

    }

}

bg.onload = drawCanvas;

upload.addEventListener("change",(e)=>{

    const file=e.target.files[0];

    if(!file) return;

    const reader=new FileReader();

    reader.onload=function(event){

        userImage.onload=function(){

            hasImage=true;

            autoFit();

            drawCanvas();

        }

        userImage.src=event.target.result;

    }

    reader.readAsDataURL(file);

});

function autoFit(){

    if(!hasImage) return;

    scale=Math.min(
        canvas.width/userImage.width,
        canvas.height/userImage.height
    )*0.45;

    posX=canvas.width/2;

    posY=canvas.height/2;

}

zoomIn.onclick=function(){

    scale+=0.05;

    drawCanvas();

}

zoomOut.onclick=function(){

    scale=Math.max(0.1,scale-0.05);

    drawCanvas();

}

rotateLeft.onclick=function(){

    rotation-=5;

    drawCanvas();

}

rotateRight.onclick=function(){

    rotation+=5;

    drawCanvas();

}

resetBtn.onclick=function(){

    rotation=0;

    scale=1;

    posX=canvas.width/2;

    posY=canvas.height/2;

    drawCanvas();

}

fitBtn.onclick=function(){

    autoFit();

    drawCanvas();

}