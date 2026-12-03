// Reference: Iconify API (https://iconify.design). Pictures: Twemoji by Twitter, Inc and other contributors (CC-BY 4.0).

const ICON_API = 'https://api.iconify.design/twemoji/'

const NAMES = ['banana', 'red-apple', 'watermelon', 'grapes', 'tangerine', 'bomb', 'basket']

const images = {} 

export function loadImages() {
  for (const name of NAMES) {
    if (images[name]) continue
    const img = new Image()
    img.src = ICON_API + name + '.svg?width=64&height=64'
    images[name] = img
  }
}

export function drawIcon(ctx, name, x, y, size) {
  const img = images[name]
  if (!img || !img.complete) return

  if (img.naturalWidth > 0) {
    ctx.drawImage(img, x - size / 2, y - size / 2, size, size)
  } else {

    ctx.fillStyle = '#d1d5db'
    ctx.beginPath()
    ctx.arc(x, y, size / 2, 0, Math.PI * 2)
    ctx.fill()
  }
}