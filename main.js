import { getContext } from './utils'
// import { drawRect } from "./src/01-drawRect.js";
// import { drawPath } from "./src/02-drawPath.js";
// import { drawText } from './src/03-drawText.js'
import { drawImage } from './src/04-drawImage.js'
import { setStyle } from './src/05-setStyle.js'

function draw() {
  const ctx = getContext()
  if (ctx) {
    setStyle(ctx)
  }
}

draw()
