import * as d3 from 'd3v4';
import { slides } from './slides.js';
import { configs as slidesConfigs } from './slides_configs.js';

// No escopo global do módulo, definimos a variável de controle do slide ativo
let activeSlideId = 's01';

// Atribui o evento de scroll diretamente na inicialização do módulo
window.onscroll = function() {
  triggerSlides(false);
};

export function triggerSlides(reset) {
  if (reset) {
    activeSlideId = undefined;
  }
  
  const slideIds = Object.keys(slides);
  for (let i = 0; i < slideIds.length; i++) {
      const slideId = slideIds[i];
      if (isElementOnScreen(slideId)) {
          setActiveSlide(slideId);
          break;
      }
  }
}

function setActiveSlide(slideId) {
    if (slideId === activeSlideId) return;

    let slide = slides[slideId];

    if (slide.animation) {
      slide.animation();
    }

    activeSlideId = slideId;
}

function isElementOnScreen(id) {
    const element = document.getElementById(id);
    if (!element) return false; // Evita quebras caso o ID não exista no DOM ainda
    
    const bounds = element.getBoundingClientRect();
    const check = bounds.top < (window.innerHeight / 1) && bounds.bottom > 0;
    return check;
}

// Exportação padrão do módulo contendo as funções públicas para o index.js
export default {
  triggerSlides
};