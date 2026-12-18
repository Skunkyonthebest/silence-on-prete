// Chargeur d'illustrations Pixel Art HD (compatible mode modulaire et bundle autonome HTML)
export const ART_SRCS = {
  titleBanner: 'assets/art/title-banner.jpg',
  l1Day: 'assets/art/l1-day.jpg',
  l1Night: 'assets/art/l1-night.jpg',
  l2Day: 'assets/art/l2-day.jpg',
  l2Night: 'assets/art/l2-night.jpg',
  l4Day: 'assets/art/l4-day.jpg',
  l4Night: 'assets/art/l4-night.jpg',
  l5Crypt: 'assets/art/l5-crypt.jpg',
  l5Psyche: 'assets/art/l5-psyche.jpg',
  l6Day: 'assets/art/l6-day.jpg',
  l6Night: 'assets/art/l6-night.jpg',
  cs1: 'assets/art/cs-l1.jpg',
  cs2: 'assets/art/cs-l2.jpg',
  cs3: 'assets/art/cs-l3.jpg',
  cs4: 'assets/art/cs-l4.jpg',
  cs5: 'assets/art/cs-l5.jpg',
  cs6: 'assets/art/cs-l6.jpg'
};

const artCache = {};
const artReady = {};
let artCallbacks = [];

export function resolveArtSrc(rel){
  if (!rel) return rel;
  if (typeof document !== 'undefined'){
    const tag = document.querySelector(`script[data-art="${rel}"]`);
    if (tag){
      const mime = tag.getAttribute('data-mime') || 'image/jpeg';
      const b64 = (tag.textContent || '').replace(/\s+/g, '');
      if (b64) return `data:${mime};base64,${b64}`;
    }
  }
  return rel;
}

export function getArt(key){
  return artReady[key] ? artCache[key] : null;
}

export function initArt(onLoad){
  if (onLoad) artCallbacks.push(onLoad);
  for (const [key, rel] of Object.entries(ART_SRCS)){
    if (artCache[key]) continue;
    const src = resolveArtSrc(rel);
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      artReady[key] = true;
      for (const cb of artCallbacks) try { cb(key, img); } catch {}
    };
    img.src = src;
    artCache[key] = img;
  }
  const tb = typeof document !== 'undefined' ? document.getElementById('titleBannerImg') : null;
  if (tb && ART_SRCS.titleBanner){
    const src = resolveArtSrc(ART_SRCS.titleBanner);
    if (tb.getAttribute('src') !== src) tb.src = src;
  }
}
