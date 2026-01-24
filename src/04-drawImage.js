/**
 * - drawImage(image, dx, dy)
 * - drawImage(image, dx, dy, dWidth, dHeight)
 * - drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight)
 *
 * @param {CanvasRenderingContext2D} ctx - Canvas 2D 上下文对象
 */
export function drawImage(ctx) {
  const img = new Image()
  img.src =
    'https://fastly.picsum.photos/id/454/400/300.jpg?hmac=1bl3dwhodO9L67DJhDEo6zThbt-xMAIIYkWx3oX2zrI'
  img.onload = function () {
    // 3参数版本 - 简单绘制
    // 在对应位置按照全尺寸进行绘制
    // ctx.drawImage(img, 50, 50)

    // 5参数版本 - 指定目标位置和尺寸
    // 在对应位置按照给定的尺寸进行绘制
    // ctx.drawImage(img, 50, 50, 200, 150)

    // 9参数版本 - 精确控制源区域和目标区域
    // 从原图片中的某个位置裁切给定尺寸的大小，然后在对应位置按照给定的尺寸进行绘制
    ctx.drawImage(img, 50, 50, 200, 150, 50, 50, 400, 300)
  }
}
