/* Scroll meter and hero scene rotation (homepage only). */
'use strict';

/* Loads assets/my-pics/<name>.webp, .png or .jpg if you have added it. */
const picsRoot = new URL('../assets/my-pics/', document.currentScript.src).href;
window.Portfolio.findPic = (name, use, types = ['webp', 'png', 'jpg']) => {
  if (!types.length) return;
  const image = new Image();
  image.alt = '';
  image.onload = () => use(image);
  image.onerror = () => window.Portfolio.findPic(name, use, types.slice(1));
  image.src = `${picsRoot}${name}.${types[0]}`;
};

window.Portfolio.findPic('favicon', (image) => {
  const icon = document.querySelector('link[rel="icon"]');
  icon.removeAttribute('type');
  icon.href = image.src;
});

window.Portfolio.initSignature = () => {
  const frame = document.querySelector('#home .portrait-frame');
  if (!frame) return;

  const meter = document.createElement('div');
  meter.className = 'meter';
  meter.setAttribute('aria-hidden', 'true');
  document.body.append(meter);
  const count = document.createElement('span');
  meter.append(count);
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    meter.style.setProperty('--done', max > 0 ? Math.min(1, scrollY / max) : 0);
    count.textContent = `${Math.round(scrollY / 4)} ms`;
  };
  addEventListener('scroll', update, { passive: true });
  update();

  const caption = document.querySelector('#sceneCaption');
  const slides = [{ text: caption.textContent }];
  [['scene-terminal', 'At the terminal'], ['scene-design', 'Designing systems'], ['scene-community', 'In the community']]
    .forEach(([name, text]) => window.Portfolio.findPic(name, (image) => {
      image.className = 'scene';
      frame.append(image);
      slides.push({ image, text });
    }));
  window.Portfolio.findPic('profile', (image) => {
    image.className = 'scene on';
    frame.append(image);
    slides[0].image = image;
  });
  ['about', 'projects', 'contact'].forEach((id) => window.Portfolio.findPic(id, (image) => {
    image.className = 'section-pic';
    document.querySelector(`#${id} .section-heading`)?.before(image);
  }));
  const logos = ['amazonwebservices', 'googlecloud', 'kubernetes', 'docker', 'linux', 'python', 'java', 'html5', 'css3', 'javascript', 'github', 'vscode', 'terraform', 'postgresql'];
  const logoRoot = new URL('../tech/', picsRoot).href;
  logos.forEach((name, i) => {
    const tile = new Image();
    tile.src = `${logoRoot}${name}.svg`;
    tile.alt = '';
    tile.className = `floating floating-${name}`;
    tile.style.left = `${(i * 61.8 + 3) % 94}%`;
    tile.style.setProperty('--rest', `${(i * 38.2) % 90}vh`);
    tile.style.animationDuration = `${45 + (i % 5) * 7}s`;
    tile.style.animationDelay = `-${(i * 17) % 60}s`;
    document.body.append(tile);
  });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let current = 0;
  setInterval(() => {
    current = (current + 1) % slides.length;
    slides.forEach((slide, i) => slide.image?.classList.toggle('on', i === current));
    caption.textContent = slides[current].text;
  }, 4500);
};
