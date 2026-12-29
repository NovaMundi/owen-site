import jokes from './jokes.js';
import illusies from './illusions.js';

// Dag van het jaar — basis voor alle "van de dag" secties
const nu = new Date();
const dagVanHetJaar = Math.floor((nu - new Date(nu.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));

// ═══════════════════════════════
//  GRAPJE VAN DE DAG
// ═══════════════════════════════
// Stappen van 37, zodat opeenvolgende dagen niet hetzelfde soort mop geven
let grapIndex = (dagVanHetJaar * 37) % jokes.length;

function laadGrapje(index) {
  const grapje = jokes[index];
  document.getElementById('grapje-teller').textContent = `Grap #${index + 1} van de ${jokes.length}`;
  document.getElementById('grapje-vraag').textContent = grapje.setup;
  document.getElementById('grapje-antwoord').textContent = grapje.punchline;
  document.getElementById('grapje-antwoord').classList.add('verborgen');
  document.getElementById('willekeurig-knop').classList.add('verborgen');
  document.getElementById('onthul-knop').classList.remove('verborgen');
}

document.getElementById('onthul-knop').addEventListener('click', () => {
  document.getElementById('grapje-antwoord').classList.remove('verborgen');
  document.getElementById('willekeurig-knop').classList.remove('verborgen');
  document.getElementById('onthul-knop').classList.add('verborgen');
});

document.getElementById('willekeurig-knop').addEventListener('click', () => {
  let nieuw;
  do { nieuw = Math.floor(Math.random() * jokes.length); } while (nieuw === grapIndex);
  grapIndex = nieuw;
  laadGrapje(grapIndex);
});

laadGrapje(grapIndex);

// ═══════════════════════════════
//  ILLUSIE VAN DE DAG
// ═══════════════════════════════
let illusieIndex = dagVanHetJaar % illusies.length;

async function haalIllusieAfbeelding(wikipedia) {
  try {
    const resp = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikipedia)}`
    );
    const data = await resp.json();
    return data.thumbnail?.source ?? null;
  } catch {
    return null;
  }
}

async function laadIllusie(index) {
  const illusie = illusies[index];

  document.getElementById('illusie-naam').textContent = illusie.naam;
  document.getElementById('illusie-beschrijving').textContent = illusie.beschrijving;
  document.getElementById('illusie-uitleg').textContent = illusie.uitleg;
  document.getElementById('illusie-emoji').textContent = illusie.emoji;

  document.getElementById('illusie-uitleg').classList.add('verborgen');
  document.getElementById('illusie-willekeurig-knop').classList.add('verborgen');
  document.getElementById('illusie-onthul-knop').classList.remove('verborgen');

  // Afbeelding ophalen
  const imgEl = document.getElementById('illusie-afbeelding');
  const emojiEl = document.getElementById('illusie-emoji');
  imgEl.classList.add('verborgen');
  emojiEl.classList.remove('verborgen');

  const url = await haalIllusieAfbeelding(illusie.wikipedia);
  if (url) {
    imgEl.src = url;
    imgEl.alt = illusie.naam;
    imgEl.onload = () => {
      emojiEl.classList.add('verborgen');
      imgEl.classList.remove('verborgen');
    };
  }
}

document.getElementById('illusie-onthul-knop').addEventListener('click', () => {
  document.getElementById('illusie-uitleg').classList.remove('verborgen');
  document.getElementById('illusie-willekeurig-knop').classList.remove('verborgen');
  document.getElementById('illusie-onthul-knop').classList.add('verborgen');
});

document.getElementById('illusie-willekeurig-knop').addEventListener('click', () => {
  let nieuw;
  do { nieuw = Math.floor(Math.random() * illusies.length); } while (nieuw === illusieIndex);
  illusieIndex = nieuw;
  laadIllusie(illusieIndex);
});

laadIllusie(illusieIndex);

// ═══════════════════════════════
//  VIDEO'S: grote startknop
// ═══════════════════════════════
for (const scherm of document.querySelectorAll('.scherm')) {
  const video = scherm.querySelector('video');
  const knop = scherm.querySelector('.start');
  knop.addEventListener('click', () => { video.play(); video.focus(); });
  video.addEventListener('play', () => {
    knop.classList.add('verborgen');
    // Nooit twee video's door elkaar
    for (const ander of document.querySelectorAll('.scherm video')) if (ander !== video) ander.pause();
  });
  video.addEventListener('ended', () => { video.load(); knop.classList.remove('verborgen'); });
}

// ═══════════════════════════════
//  JUNGLE: vuurvliegjes en slangen
// ═══════════════════════════════
const rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const kies = lijst => lijst[Math.floor(Math.random() * lijst.length)];

const vliegjes = document.getElementById('vuurvliegjes');
for (let i = 0; i < 16; i++) {
  const v = document.createElement('i');
  v.style.cssText = `left:${Math.random() * 96}%;top:${15 + Math.random() * 75}%;animation-delay:-${Math.random() * 9}s,-${Math.random() * 3}s`;
  vliegjes.append(v);
}

// De moppenslang lacht mee als je het antwoord bekijkt
const mopslang = document.getElementById('mopslang');
document.getElementById('onthul-knop').addEventListener('click', () => {
  mopslang.classList.remove('lacht');
  void mopslang.offsetWidth;
  mopslang.classList.add('lacht');
});

// De grote slang praat terug
const praatjes = [
  'Ssssst, ik slaap!', 'Hé, dat kietelt!', 'Sssstop met aaien. Of nee, ga door.',
  'Heb jij toevallig een muis bij je?', 'Ik ben niet dik, ik heb net gegeten.',
  'Sssspeel jij al een game?', 'Er zitten vijf kleintjes verstopt. Ssssst!',
];
const grote = document.getElementById('grote-slang');
const sis = document.getElementById('sis');
let sisTijd, laatste;
grote.addEventListener('click', () => {
  let p; do { p = kies(praatjes); } while (p === laatste);
  laatste = p;
  sis.textContent = p;
  sis.classList.add('aan');
  grote.classList.remove('schrik'); void grote.offsetWidth; grote.classList.add('schrik');
  clearTimeout(sisTijd);
  sisTijd = setTimeout(() => sis.classList.remove('aan'), 2600);
});
grote.addEventListener('animationend', () => grote.classList.remove('schrik'));

// ═══════════════════════════════
//  SLANGENJACHT: vind er vijf
// ═══════════════════════════════
const SLEUTEL = 'owen-slangenjacht';
const slangetjes = [...document.querySelectorAll('[data-slang]')];
const melding = document.getElementById('melding');
let gevonden = new Set();
try { gevonden = new Set(JSON.parse(localStorage.getItem(SLEUTEL)) || []); } catch { /* geen opslag, dan gewoon opnieuw */ }

let meldTijd;
function meld(tekst) {
  melding.textContent = tekst;
  melding.classList.add('aan');
  clearTimeout(meldTijd);
  meldTijd = setTimeout(() => melding.classList.remove('aan'), 4200);
}

function toonStand() {
  document.getElementById('jacht-teller').textContent = `${gevonden.size} / ${slangetjes.length}`;
  for (const s of slangetjes) s.classList.toggle('gevonden', gevonden.has(s.dataset.slang));
  try { localStorage.setItem(SLEUTEL, JSON.stringify([...gevonden])); } catch { /* mag mislukken */ }
}

function slangenregen() {
  if (rustig) return;
  for (let i = 0; i < 28; i++) {
    const r = document.createElement('img');
    r.src = 'beeld/babyslang.webp';
    r.alt = '';
    r.className = 'regen';
    r.style.cssText = `left:${Math.random() * 94}vw;animation-duration:${2.4 + Math.random() * 2}s;animation-delay:${Math.random() * 1.6}s`;
    r.addEventListener('animationend', () => r.remove());
    document.body.append(r);
  }
}

for (const s of slangetjes) {
  s.addEventListener('click', () => {
    if (gevonden.has(s.dataset.slang)) return meld('Die had je al. Zoek verder!');
    gevonden.add(s.dataset.slang);
    toonStand();
    const nog = slangetjes.length - gevonden.size;
    if (nog) meld(`Ssssuper! Nog ${nog} te gaan.`);
    else { meld('Alle vijf gevonden! Jij bent een echte slangenbaas!'); slangenregen(); }
  });
}

document.getElementById('jacht').addEventListener('click', () => {
  if (gevonden.size === slangetjes.length) {
    gevonden.clear();
    toonStand();
    slangenregen();
    meld('De slangen zijn weer verstopt. Nog een keer!');
  } else {
    meld('Er zitten vijf kleine slangetjes verstopt op deze site. Vind jij ze allemaal?');
  }
});
toonStand();

// ═══════════════════════════════
//  LEEFTIJD: telt vanzelf door
// ═══════════════════════════════
export function leeftijdOp(d) {
  const alGeweest = d.getMonth() > 4 || (d.getMonth() === 4 && d.getDate() >= 25);
  return d.getFullYear() - 2018 - (alGeweest ? 0 : 1);
}
document.getElementById('leeftijd').textContent = leeftijdOp(new Date());
