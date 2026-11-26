const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const drawBtn = document.getElementById("drawBtn");
const eraseBtn = document.getElementById("eraseBtn");
const stampBtn = document.getElementById("stampBtn");
const undoBtn = document.getElementById("undoBtn");
const clearBtn = document.getElementById("clearBtn");
const sizeRange = document.getElementById("range");
const colorPicker = document.getElementById("color");

let tool = "draw";      
let drawing = false;   
let history = [];    


function fillWhite() {
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

fillWhite();
ctx.lineCap = "round";

function saveState() {
  history.push(canvas.toDataURL());
}

function undo() {
  if (history.length === 0) {
    return;
  }
  let img = new Image();
  img.src = history.pop();
  img.onload = function () {
    ctx.drawImage(img, 0, 0);
  };
}

function setTool(name) {
  tool = name;
  drawBtn.classList.remove("active");
  eraseBtn.classList.remove("active");
  stampBtn.classList.remove("active");

  if (name === "draw") drawBtn.classList.add("active");
  if (name === "erase") eraseBtn.classList.add("active");
  if (name === "stamp") stampBtn.classList.add("active");
}

function getPos(e) {
  let rect = canvas.getBoundingClientRect();
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
  };
}

function drawStamp(x, y) {
  let size = Number(sizeRange.value) * 2 + 10;
  ctx.fillStyle = colorPicker.value;
  ctx.beginPath();
  ctx.arc(x, y, size / 2, 0, Math.PI * 2);
  ctx.fill();
}

function setBrush() {
  ctx.lineWidth = sizeRange.value;
  if (tool === "erase") {
    ctx.strokeStyle = "white";
  } else {
    ctx.strokeStyle = colorPicker.value;
  }
}

canvas.addEventListener("mousedown", function (e) {
  let pos = getPos(e);
  saveState();

  if (tool === "stamp") {
    drawStamp(pos.x, pos.y);
    return;
  }

  drawing = true;
  setBrush();
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
  ctx.lineTo(pos.x, pos.y); 
  ctx.stroke();
});

canvas.addEventListener("mousemove", function (e) {
  if (!drawing) {
    return;
  }
  let pos = getPos(e);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
});

canvas.addEventListener("mouseup", function () {
  drawing = false;
});
canvas.addEventListener("mouseleave", function () {
  drawing = false;
});

drawBtn.addEventListener("click", function () {
  setTool("draw");
});
eraseBtn.addEventListener("click", function () {
  setTool("erase");
});
stampBtn.addEventListener("click", function () {
  setTool("stamp");
});
undoBtn.addEventListener("click", undo);

clearBtn.addEventListener("click", function () {
  saveState();
  fillWhite();
});