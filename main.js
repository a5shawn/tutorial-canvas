import { getContext } from './utils/index.js'
// import { drawRect } from "./src/01-drawRect.js";
// import { drawPath } from "./src/02-drawPath.js";
// import { drawText } from './src/03-drawText.js'
// import { drawImage } from './src/04-drawImage.js'
// import { setStyle } from './src/05-setStyle.js'
// import { drawGradient } from './src/06-drawGradient.js'
// import { transform } from './src/07-transform.js'
import { offscreen } from './src/08-offscreen.js'

function draw() {
  const ctx = getContext()
  if (ctx) {
    offscreen(ctx)
  }
}

draw()
