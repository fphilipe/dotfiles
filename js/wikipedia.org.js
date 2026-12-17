// Replace all SVGs that are rendered as PNGs with the original SVG file.
var imgs = [].slice.apply(document.getElementsByTagName('img'))
imgs.forEach(function(img) {
  // Thumbnails can come from `thumb.wikimedia.org`, but originals only from `upload.wikimedia.org`.
  img.src = img.src.replace(
    /^https?:\/\/[^/]+(\/.+)\/thumb(\/.+\.svg)\/\d+px-[^/]+\.svg\.png(\?.*)?$/,
    'https://upload.wikimedia.org$1$2'
  )
  img.removeAttribute('srcset')
})
