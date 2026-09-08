const fs = require('fs');

const shards = 11;
let css = '';

for (let i = 0; i < shards; i++) {
  css += `.logo.isAnimating .shard${i + 1} { animation: shatter${i + 1} 5s cubic-bezier(0.25, 1, 0.5, 1) forwards; }\n`;
}
css += `
.iconWrapper {
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.iconDance, .iconGym, .iconZumba {
  position: absolute;
  opacity: 0;
  transform: scale(0.5);
  filter: drop-shadow(0 0 10px rgba(32, 201, 120, 0.8));
}

.logo.isAnimating .iconDance { animation: revealDance 5s forwards; }
.logo.isAnimating .iconGym { animation: revealGym 5s forwards; }
.logo.isAnimating .iconZumba { animation: revealZumba 5s forwards; }

@keyframes revealDance {
  0% { opacity: 0; transform: scale(0.5); }
  20% { opacity: 0; transform: scale(0.5); }
  24% { opacity: 1; transform: scale(1.2); }
  36% { opacity: 1; transform: scale(1.2); }
  40% { opacity: 0; transform: scale(0.5); }
  100% { opacity: 0; transform: scale(0.5); }
}

@keyframes revealGym {
  0% { opacity: 0; transform: scale(0.5); }
  40% { opacity: 0; transform: scale(0.5); }
  44% { opacity: 1; transform: scale(1.2); }
  56% { opacity: 1; transform: scale(1.2); }
  60% { opacity: 0; transform: scale(0.5); }
  100% { opacity: 0; transform: scale(0.5); }
}

@keyframes revealZumba {
  0% { opacity: 0; transform: scale(0.5); }
  60% { opacity: 0; transform: scale(0.5); }
  64% { opacity: 1; transform: scale(1.2); }
  76% { opacity: 1; transform: scale(1.2); }
  80% { opacity: 0; transform: scale(0.5); }
  100% { opacity: 0; transform: scale(0.5); }
}
\n`;

for (let i = 0; i < shards; i++) {
  const explodeX = (Math.random() * 120 - 60).toFixed(0);
  const explodeY = (Math.random() * 80 - 40).toFixed(0);
  const explodeRot = (Math.random() * 180 - 90).toFixed(0);
  const dropX = (Math.random() * 600 - 300).toFixed(0);
  const dropRot = (Math.random() * 720 - 360).toFixed(0);
  
  css += `@keyframes shatter${i + 1} {
  0%   { transform: translate(0, 0) rotate(0deg); opacity: 1; }
  8%   { transform: translate(${explodeX}px, ${explodeY}px) rotate(${explodeRot}deg); opacity: 1; filter: brightness(3); }
  20%  { transform: translate(${dropX}px, 900px) rotate(${dropRot}deg); opacity: 1; filter: brightness(1); }
  21%  { transform: translate(${dropX}px, 900px) rotate(${dropRot}deg); opacity: 0; }
  79%  { transform: translate(${dropX}px, 900px) rotate(${dropRot}deg); opacity: 0; }
  80%  { transform: translate(${dropX}px, 900px) rotate(${dropRot}deg); opacity: 1; }
  92%  { transform: translate(${explodeX}px, ${explodeY}px) rotate(${explodeRot}deg); opacity: 1; filter: brightness(3); }
  100% { transform: translate(0, 0) rotate(0deg); opacity: 1; filter: brightness(1); }
}\n\n`;
}

fs.writeFileSync('scratch.css', css);
