/**
 * - beginPath: 开始一条新路径。
 * - moveTo: 将路径的当前点移动到指定坐标。
 * - lineTo: 从当前点绘制一条直线到指定坐标。
 * - arc(x, y, radius, startAngle, endAngle, counterclockwise): 绘制圆弧。
 * - arcTo(x1, y1, x2, y2, radius): 绘制两条切线之间的圆弧。
 * - quadraticCurveTo(cpx, cpy, x, y): 绘制二次贝塞尔曲线。
 * - bezierCurveTo: 绘制三次贝塞尔曲线。
 * - closePath: 闭合路径，连接当前点和起始点。
 * - fill: 填充路径。
 * - stroke: 描边路径。
 *
 * @param {CanvasRenderingContext2D} ctx - Canvas 2D 上下文对象
 */
export function drawPath(ctx) {
  // 绘制三角形并填充
  ctx.beginPath();
  ctx.moveTo(50, 50);
  ctx.lineTo(150, 50);
  ctx.lineTo(100, 150);
  ctx.closePath();
  ctx.fillStyle = "lightgreen";
  ctx.fill();

  // 绘制菱形并描边
  ctx.beginPath();
  ctx.moveTo(250, 100);
  ctx.lineTo(300, 50);
  ctx.lineTo(350, 100);
  ctx.lineTo(300, 150);
  ctx.closePath();
  ctx.strokeStyle = "orange";
  ctx.lineWidth = 4;
  ctx.stroke();

  // 绘制圆形并填充
  ctx.beginPath();
  ctx.arc(500, 100, 50, 0, Math.PI * 2);
  ctx.fillStyle = "purple";
  ctx.fill();

  // 绘制圆弧并描边(arcTo)
  ctx.beginPath();
  ctx.moveTo(600, 100);
  ctx.lineTo(700, 100);
  ctx.arcTo(750, 150, 700, 200, 50);
  ctx.strokeStyle = "blue";
  ctx.lineWidth = 2;
  ctx.stroke();

  // 绘制二次贝塞尔曲线
  ctx.beginPath();
  ctx.moveTo(100, 300);
  ctx.quadraticCurveTo(200, 200, 300, 300);
  ctx.strokeStyle = "brown";
  ctx.lineWidth = 3;
  ctx.stroke();

  // 绘制三次贝塞尔曲线
  ctx.beginPath();
  ctx.moveTo(400, 300);
  ctx.bezierCurveTo(450, 200, 550, 400, 600, 300);
  ctx.strokeStyle = "red";
  ctx.lineWidth = 3;
  ctx.stroke();
}
