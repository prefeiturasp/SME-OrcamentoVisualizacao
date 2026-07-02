import './style/main.css';

// Importação das funções e dependências locais (com as extensões .js incluídas)
import slides from './slides.js';
import scroll from './scroll.js';
import treemap from './treemap.js';
import menu from './menu.js';

// Importação nativa de arquivos JSON suportada pelo Vite
import dataSME from './data/budget.json';
import dataPMSP from './data/pmsp_budget.json';

function isMobile() {
   if(window.devicePixelRatio > 1) {
     return true;
   } else {
     return false;
   }
}

window.onload = function() {
  init();
};

export function init() {
  treemap.create("chart-wrapper-sme", "chart-sme", dataSME, true);
  treemap.create("chart-wrapper-pmsp", "chart-pmsp", dataPMSP, false);
  slides.setSlideText();
  // trigger slides to begin
  scroll.triggerSlides(true);
}

window.addEventListener("resize", function () {
  // HACK:
  slides.slides['i04'].prevWidth = undefined;
  slides.slides['i04'].prevHeight = undefined;

  init();
});