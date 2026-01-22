/**
 * 获取 canvas上下文
 * @param {string} contextType - 上下文类型，默认为"2d"
 * @returns {CanvasRenderingContext2D | WebGLRenderingContext | null}
 */
export function getContext(contextType = '2d') {
  const canvas = document.getElementById('myCanvas')
  if (canvas.getContext) {
    return canvas.getContext(contextType)
  }
  return null
}
