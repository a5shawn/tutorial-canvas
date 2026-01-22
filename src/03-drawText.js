/**
 * - fillText: 绘制填充文本
 * - strokeText: 绘制描边文本
 * - font: 设置字体样式
 * - textAlign: 设置文本对齐方式
 * - textBaseline: 设置文本基线对齐方式
 * - measureText: 测量文本尺寸
 *
 * @param {CanvasRenderingContext2D} ctx - Canvas 2D 上下文对象
 */
export function drawText(ctx) {
  // 绘制文本1填充
  ctx.font = '40px serif'
  ctx.fillStyle = 'green'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.fillText('Hello, Canvas!', 50, 50)
  ctx.fillStyle = 'green'

  // 绘制文本2描边
  ctx.font = '30px Arial'
  ctx.fillStyle = 'blue'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.strokeText('Hello, Canvas!', 320, 150)

  // 测量文本尺寸
  const textMetrics = ctx.measureText('Hello, Canvas!')
  console.log('Text Width:', textMetrics.width)
}
