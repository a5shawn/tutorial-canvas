/**
 * - translate: 平移变换
 * - rotate: 旋转变换
 * - scale: 缩放变换
 * - save: 保存当前状态
 * - restore: 恢复到上一个保存的状态
 *
 * @param {CanvasRenderingContext2D} ctx - Canvas 2D 上下文对象
 */
export function transform(ctx) {
  // 平移变换
  ctx.fillStyle = 'blue'
  ctx.fillRect(20, 20, 100, 100)
  ctx.translate(20, 20)
  ctx.fillStyle = 'red'
  ctx.fillRect(20, 20, 100, 100)

  // 旋转变换
  ctx.save()
  ctx.translate(200, 70) // 移动到旋转中心
  ctx.rotate((45 * Math.PI) / 180) // 旋转45度
  ctx.fillStyle = 'green'
  ctx.fillRect(-50, -50, 100, 100) // 围绕中心绘制矩形
  ctx.restore()

  // 缩放变换
  ctx.save()
  ctx.translate(450, 70) // 移动到缩放中心
  ctx.scale(1.5, 0.5) // x轴放大1.5倍，y轴缩小为0.5倍
  ctx.fillStyle = 'orange'
  ctx.fillRect(-50, -50, 100, 100) // 围绕中心绘制矩形
  ctx.restore()
}
