/**
 * - createLinearGradient: 创建线性渐变
 * - createRadialGradient: 创建径向渐变
 * - createConicGradient: 创建锥形渐变
 *
 * @param {CanvasRenderingContext2D} ctx - Canvas 2D 上下文对象
 */
export function drawGradient(ctx) {
  // 创建线性渐变并填充矩形
  const linearGradient = ctx.createLinearGradient(20, 20, 220, 20)
  linearGradient.addColorStop(0, 'red')
  linearGradient.addColorStop(0.5, 'green')
  linearGradient.addColorStop(1, 'blue')
  ctx.fillStyle = linearGradient
  ctx.fillRect(20, 20, 200, 100)
  // 创建线性渐变并描边矩形
  const linearGradientStroke = ctx.createLinearGradient(20, 150, 220, 150)
  linearGradientStroke.addColorStop(0, 'red')
  linearGradientStroke.addColorStop(0.5, 'green')
  linearGradientStroke.addColorStop(1, 'blue')
  ctx.strokeStyle = linearGradientStroke
  ctx.lineWidth = 10
  ctx.strokeRect(20, 150, 200, 100)

  // 创建径向渐变并填充圆形
  const radialGradient = ctx.createRadialGradient(400, 100, 80, 400, 100, 20)
  radialGradient.addColorStop(0, 'red')
  radialGradient.addColorStop(0.5, 'green')
  radialGradient.addColorStop(1, 'blue')
  ctx.fillStyle = radialGradient
  ctx.beginPath()
  ctx.arc(400, 100, 80, 0, Math.PI * 2)
  ctx.fill()

  // 创建锥形渐变并填充矩形
  if (ctx.createConicGradient) {
    const conicGradient = ctx.createConicGradient(0, 600, 100)
    conicGradient.addColorStop(0, 'red')
    conicGradient.addColorStop(0.5, 'green')
    conicGradient.addColorStop(1, 'blue')
    ctx.fillStyle = conicGradient
    ctx.beginPath()
    ctx.rect(520, 20, 160, 160)
    ctx.fill()
  } else {
    console.warn('当前环境不支持 createConicGradient 方法')
  }
}
