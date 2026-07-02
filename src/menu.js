// Armazena as referências dos elementos que serão preenchidos na função init
let menuBtn;
let menu;

function menuToggle() {
  if (menu) {
    menu.classList.toggle('show');
  }
}

// Criamos uma função init que será chamada pelo index.js quando a página carregar
export function init() {
  menuBtn = document.getElementById('menu-toggle');
  menu = document.getElementById('menu');

  if (menuBtn) {
    menuBtn.onclick = function(e) {
      e.preventDefault();
      menuToggle();
    };
  }

  document.addEventListener('click', function (e) {
    if (!e.target.matches('.menu-links')) return;
    menuToggle();
  }, false);
}

// Exporta o objeto padrão contendo a função init para o Vite encontrar
export default {
  init
};