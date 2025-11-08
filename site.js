// Movimento das estrelas com o mouse
const stars = document.querySelector('.stars');
document.addEventListener('mousemove', e => {
  const dx = (e.clientX / window.innerWidth - 0.5) * 10;
  const dy = (e.clientY / window.innerHeight - 0.5) * 10;
  
});

// Formulário de contato
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Mensagem enviada! Obrigada por entrar em contato.');
  e.target.reset();
});
// ======== Alternar modo claro / escuro ========
// ======== Alternar modo claro / escuro ========
const toggleTheme = document.getElementById("toggle-theme");

// Verifica se o usuário já tinha o modo escuro ativado
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleTheme.src = "img/forma-de-meia-lua.png"; // ícone da lua
  toggleTheme.alt = "Modo claro";
}

// Evento de clique para alternar o tema
toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const darkMode = document.body.classList.contains("dark");

  // Troca o ícone conforme o modo
  toggleTheme.src = darkMode
    ? "img/forma-de-meia-lua.png"
    : "img/sol.png";
  toggleTheme.alt = darkMode ? "Modo claro" : "Modo escuro";

  // Salva a preferência no navegador
  localStorage.setItem("theme", darkMode ? "dark" : "light");
});


function startTypingAnimation() {
  const texto = document.getElementById('texto');
  const textoPosition = texto.getBoundingClientRect().top;
  const screenPosition = window.innerHeight * 0.8; // inicia um pouco antes de aparecer totalmente

  // Verifica se o elemento está visível na tela
  if (textoPosition < screenPosition) {
    texto.style.opacity = '1'; // torna visível
    texto.style.animation = 'typing 2s steps(20) forwards, blink 0.75s step-end infinite';
    window.removeEventListener('scroll', startTypingAnimation); // evita repetir
  }
}

// Detecta rolagem
window.addEventListener('scroll', startTypingAnimation);

// Caso já esteja visível ao carregar
startTypingAnimation();


const typingTargets = document.querySelectorAll('.type-on-scroll');

function activateTyping(el) {
  // Evita re-disparar
  if (!el.classList.contains('is-visible')) {
    el.classList.add('is-visible');
  }
}

// Se o navegador suportar IntersectionObserver, usamos:
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activateTyping(entry.target);
        obs.unobserve(entry.target); // anima uma vez só
      }
    });
  }, { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

  typingTargets.forEach(el => io.observe(el));
} else {
  // Fallback simples via scroll (para navegadores antigos)
  function onScrollTyping() {
    typingTargets.forEach(el => {
      const top = el.getBoundingClientRect().top;
      const screen = window.innerHeight * 0.85;
      if (top < screen) activateTyping(el);
    });
  }
  window.addEventListener('scroll', onScrollTyping);
  onScrollTyping(); // checa ao carregar
}
// Efeito de digitação para TODOS com .type-on-scroll
document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll('.type-on-scroll');

  function ativar(el) {
    if (!el.classList.contains('is-visible')) {
      el.classList.add('is-visible');
    }
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          ativar(entry.target);
          obs.unobserve(entry.target); // anima só uma vez
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -10% 0px' });

    targets.forEach(el => io.observe(el));
  } else {
    // fallback simples
    function onScroll() {
      const limite = window.innerHeight * 0.85;
      targets.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < limite) ativar(el);
      });
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
  }
});

  // pega o elemento
  const titulo = document.querySelector('.titulo-animado');

  // define a quantidade de caracteres para os "steps"
  const texto = titulo.textContent.trim();
  titulo.style.setProperty('--n', texto.length);

  // opcional: ajuste de duração (ex.: 2.5s)
  // titulo.style.setProperty('--dur', '2.5s');

  // dispara o efeito quando o título aparecer na viewport
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      titulo.classList.add('digitando');
      io.disconnect(); // roda só uma vez
    }
  }, { threshold: 0.6 });

  io.observe(titulo);

  

document.getElementById('btnBaixar').addEventListener('click', function () {
    const link = document.createElement('a');
    link.href = 'Bianca-Curriculo.pdf';              // caminho do seu PDF
    link.download = 'Bianca-Curriculo.pdf';        // nome sugerido
    document.body.appendChild(link);
    link.click();
    link.remove();                                      // limpeza
  });
  
document.addEventListener('DOMContentLoaded', () => {
  const titulo = document.querySelector('.titulo-animado');
  if (!titulo) return; // evita erro se a classe não existir no HTML

  // calcula --n para o efeito por steps no CSS
  const texto = (titulo.textContent || '').trim();
  titulo.style.setProperty('--n', Math.max(texto.length, 1));
  // opcional: duração -> titulo.style.setProperty('--dur', '2.5s');

  // ativa .digitando quando entrar na viewport
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      titulo.classList.add('digitando');
      io.disconnect(); // roda só uma vez
    }
  }, { threshold: 0.6 });

  io.observe(titulo);
});

 document.addEventListener("DOMContentLoaded", function () {
    const tituloProjetos = document.querySelector(".digita");
    if (!tituloProjetos) return;

    const textoTitulo = tituloProjetos.textContent.trim(); // "Projetos"
    tituloProjetos.textContent = ""; // começa vazio

    function digitarTexto() {
      let indice = 0;
      const velocidade = 120; // ms

      tituloProjetos.classList.add("digitando");

      function adicionarCaractere() {
        if (indice <= textoTitulo.length) {
          tituloProjetos.textContent = textoTitulo.slice(0, indice);
          indice++;
          setTimeout(adicionarCaractere, velocidade);
        }
      }

      adicionarCaractere();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            digitarTexto();
            observer.disconnect(); // roda só uma vez
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(tituloProjetos);
  });