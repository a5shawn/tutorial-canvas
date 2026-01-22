/**
 * - fillRect(x, y, w, h) 填充矩形
 * - strokeRect(x, y, w, h)	描边矩形
 * - clearRect(x, y, w, h)	清除区域（变透明）
 *
 * @param {CanvasRenderingContext2D} ctx - Canvas 2D 上下文对象
 */
export function drawRect(ctx) {
  // 填充矩形
  ctx.fillStyle = 'skyblue'
  ctx.fillRect(10, 10, 100, 60)

  // 描边矩形
  ctx.strokeStyle = 'red'
  ctx.strokeRect(120, 10, 100, 60)

  // 擦除一个矩形区域
  // clearRect: 通过把像素设置为透明黑色以达到擦除一个矩形区域的目的。
  ctx.clearRect(60, 50, 100, 30)
}
