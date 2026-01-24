/**
 * 离屏Canvas主要用于性能优化。
 * 有两种实现方式：
 * - 基于 document.createElement('canvas') 的“伪离屏 Canvas”
 * - 基于 OffscreenCanvas API（配合 Web Worker）实现真正的“离屏 Canvas”
 *
 * @param {CanvasRenderingContext2D} ctx - Canvas 2D 上下文对象
 */
export function offscreen(ctx) {
  // 基于 document.createElement('canvas') 的“伪离屏 Canvas”
  const offscreenCanvas = document.createElement('canvas')
  offscreenCanvas.width = 200
  offscreenCanvas.height = 200
  const offscreenCtx = offscreenCanvas.getContext('2d')
  if (offscreenCtx) {
    offscreenCtx.fillStyle = 'orange'
    offscreenCtx.fillRect(0, 0, offscreenCanvas.width, offscreenCanvas.height)
    // 将“伪离屏 Canvas”绘制到主 Canvas 上
    ctx.drawImage(offscreenCanvas, 0, 0)
  }

  // 基于 OffscreenCanvas API 的“离屏 Canvas”

  // // 主线程
  // const offscreen = new OffscreenCanvas(width, height)
  // const worker = new Worker('worker.js')
  // // 将 OffscreenCanvas 传递给 Worker
  // worker.postMessage({ canvas: offscreen }, [offscreen])

  // // worker.js
  // self.onmessage = (event) => {
  //   const { canvas } = event.data
  //   const ctx = canvas.getContext('2d')

  //   // 执行绘制操作
  //   ctx.fillStyle = 'red'
  //   ctx.fillRect(0, 0, canvas.width, canvas.height)

  //   // 如果需要将结果传回主线程显示：
  //   const bitmap = canvas.transferToImageBitmap()
  //   self.postMessage({ bitmap }, [bitmap])
  // }

  // // 主线程接收并显示
  // worker.onmessage = (e) => {
  //   const { bitmap } = e.data
  //   const canvas = document.getElementById('display-canvas')
  //   const ctx = canvas.getContext('2d')
  //   ctx.drawImage(bitmap, 0, 0)
  // }
}
