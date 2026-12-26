import React from 'react';

const imageWidths = {
  'pomerania-collage.webp': [640, 960, 1237],
  'dog-brown-rug.webp': [480, 768, 1118],
  'dog-brown-gravel.webp': [480, 768, 1164],
  'dog-black-blanket.webp': [480, 768, 1149],
  'pomerania-running.webp': [480, 768, 1190],
  'story-kennel.webp': [480, 768, 1083],
  'story-garden.webp': [480, 768, 1254],
  // Keep these values in sync with public/assets/images/optimized.
  // The largest generated variant is 1200w (not 1211w).
  'breed-gravel.webp': [480, 768, 1200],
  'breed-chestnut.webp': [320, 480, 768],
  'breed-running.webp': [320, 480, 768],
  'footer-logo.png': [480, 768, 1500],
};

const dimensions = {
  'pomerania-collage.webp': [1237, 1272], 'dog-brown-rug.webp': [1118, 1407],
  'dog-brown-gravel.webp': [1164, 1351], 'dog-black-blanket.webp': [1149, 1369],
  'pomerania-running.webp': [1190, 1322], 'story-kennel.webp': [1083, 1452],
  'story-garden.webp': [1254, 1254], 'breed-gravel.webp': [1211, 1299],
  'breed-chestnut.webp': [1211, 1299], 'breed-running.webp': [1211, 1299],
  'footer-logo.png': [1500, 1049],
};

function optimizedPath(src, width, format) {
  const file = src.split('/').pop();
  return `/assets/images/optimized/${file.replace(/\.[^.]+$/, '')}-${width}w.${format}`;
}

export default function ResponsiveImage({src, alt, priority = false, sizes = '100vw', ...props}) {
  const file = src.split('/').pop();
  const recoverOriginal = event => {
    const image = event.currentTarget;
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = 'true';
    image.removeAttribute('srcset');
    image.src = src;
  };
  const widths = imageWidths[file];
  // Keep the above-the-fold mobile hero independent from generated variants.
  if (file === 'pomerania-collage.webp') {
    return <img src={src} alt={alt} onError={recoverOriginal} loading="eager" decoding="sync" fetchPriority="high" {...props}/>;
  }
  if (!widths || !src.startsWith('/assets/images/')) {
    return <img src={src} alt={alt} onError={recoverOriginal} loading={priority ? 'eager' : 'lazy'} decoding={priority ? 'sync' : 'async'} fetchPriority={priority ? 'high' : undefined} {...props}/>;
  }
  const [width, height] = dimensions[file];
  const webp = widths.map(value => `${optimizedPath(src, value, 'webp')} ${value}w`).join(', ');
  const avif = widths.map(value => `${optimizedPath(src, value, 'avif')} ${value}w`).join(', ');
  return <picture>
    <source type="image/avif" srcSet={avif} sizes={sizes}/>
    <source type="image/webp" srcSet={webp} sizes={sizes}/>
    <img src={optimizedPath(src, widths[0], 'webp')} srcSet={webp} sizes={sizes} width={width} height={height} alt={alt} onError={recoverOriginal} loading={priority ? 'eager' : 'lazy'} decoding={priority ? 'sync' : 'async'} fetchPriority={priority ? 'high' : undefined} {...props}/>
  </picture>;
}
