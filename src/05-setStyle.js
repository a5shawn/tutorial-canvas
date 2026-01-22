/**
 * - fillStyle: 设置填充颜色或样式
 * - strokeStyle: 设置描边颜色或样式
 * - lineWidth: 设置线条宽度
 * - lineCap: 设置线条端点样式
 * - lineJoin: 设置线条连接样式
 * - miterLimit: 设置斜接长度限制
 * - setLineDash: 设置虚线样式
 * - shadowColor: 设置阴影颜色
 * - shadowBlur: 设置阴影模糊半径
 * - shadowOffsetX: 设置阴影水平偏移
 * - shadowOffsetY: 设置阴影垂直偏移
 * - globalAlpha: 设置全局透明度
 *
 * @param {CanvasRenderingContext2D} ctx - Canvas 2D 上下文对象
 */
export function setStyle(ctx) {
  // 设置填充样式 - fillStyle
  ctx.fillStyle = '#FF6B6B'  // 十六进制颜色
  ctx.fillRect(10, 10, 100, 50)

  // 使用rgb颜色
  ctx.fillStyle = 'rgb(100, 150, 200)'
  ctx.fillRect(120, 10, 100, 50)

  // 使用rgba颜色（带透明度）
  ctx.fillStyle = 'rgba(50, 200, 90, 0.7)'
  ctx.fillRect(230, 10, 100, 50)

  // 使用hsl颜色
  ctx.fillStyle = 'hsl(280, 50%, 60%)'
  ctx.fillRect(340, 10, 100, 50)

  // 设置描边样式 - strokeStyle
  ctx.strokeStyle = '#FF6B6B'
  ctx.lineWidth = 3
  ctx.strokeRect(450, 10, 100, 50)

  // 使用不同线宽
  ctx.strokeStyle = 'rgba(0, 150, 200, 0.8)'
  ctx.lineWidth = 6
  ctx.beginPath()
  ctx.moveTo(10, 160)
  ctx.lineTo(110, 160)
  ctx.stroke()

  // 设置线帽样式 - lineCap
  ctx.strokeStyle = '#000000'
  ctx.lineWidth = 10
  ctx.lineCap = 'butt'  // 默认值
  ctx.beginPath()
  ctx.moveTo(130, 160)
  ctx.lineTo(180, 160)
  ctx.stroke()

  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(200, 160)
  ctx.lineTo(250, 160)
  ctx.stroke()

  ctx.lineCap = 'square'
  ctx.beginPath()
  ctx.moveTo(270, 160)
  ctx.lineTo(320, 160)
  ctx.stroke()

  // 设置线条连接样式 - lineJoin
  ctx.strokeStyle = '#FF0000'
  ctx.lineWidth = 10
  ctx.lineJoin = 'bevel'
  ctx.beginPath()
  ctx.moveTo(10, 190)
  ctx.lineTo(40, 220)
  ctx.lineTo(10, 250)
  ctx.stroke()

  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(60, 190)
  ctx.lineTo(90, 220)
  ctx.lineTo(60, 250)
  ctx.stroke()

  ctx.lineJoin = 'miter'
  ctx.beginPath()
  ctx.moveTo(110, 190)
  ctx.lineTo(140, 220)
  ctx.lineTo(110, 250)
  ctx.stroke()

  // 设置斜接长度限制 - miterLimit
  ctx.strokeStyle = '#00AA00'
  ctx.lineWidth = 10
  ctx.lineJoin = 'miter'
  ctx.miterLimit = 2  // 设置较小的斜接限制
  ctx.beginPath()
  ctx.moveTo(160, 190)
  ctx.lineTo(190, 220)
  ctx.lineTo(160, 250)
  ctx.stroke()

  // 设置阴影效果
  ctx.fillStyle = '#0000FF'
  ctx.shadowColor = 'rgba(0, 0, 0, 0.5)'
  ctx.shadowBlur = 10
  ctx.shadowOffsetX = 5
  ctx.shadowOffsetY = 5
  ctx.fillRect(220, 180, 80, 60)

  // 清除阴影效果
  ctx.shadowColor = 'transparent'
  ctx.fillStyle = '#FFA500'
  ctx.fillRect(320, 180, 80, 60)

  // 设置全局alpha - globalAlpha
  ctx.globalAlpha = 0.5
  ctx.fillStyle = '#FF00FF'
  ctx.fillRect(10, 270, 100, 50)

  ctx.globalAlpha = 1.0  // 恢复不透明
  ctx.fillStyle = '#00FFFF'
  ctx.fillRect(120, 270, 100, 50)
}
