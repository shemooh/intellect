
function draw() {
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "rgb(243, 0, 0)";
  ctx.fillRect(20, 20, 50, 50);

  ctx.fillStyle = "rgb(99, 227, 60)";
  ctx.fillRect(40, 40, 50, 50);

  ctx.fillStyle = "rgba(0, 60, 255, 0.86)";
  ctx.fillRect(60, 60, 50, 50);




  

  
}
draw(); 






ctx.beginPath();
  ctx.moveTo(0, 50);
  ctx.quadraticCurveTo(0, 0, 50, 0);
  ctx.quadraticCurveTo(100, 0, 100, 50);
  ctx.quadraticCurveTo(100, 100, 50, 100);
  ctx.quadraticCurveTo(0, 100, 0, 50);
  ctx.stroke();
  


ctx.beginPath();
ctx.moveTo(x+0,50);
ctx.quadraticCurveTo(x+0,0,x+50,0);
ctx.quadraticCurveTo(x+100,0,x+100,50);
ctx.quadraticCurveTo(x+100,100,x+50,100);
ctx.quadraticCurveTo(x+0,100,x+0,50);
ctx.stroke();

