(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");
  const hero = document.getElementById("hero");
  const heroContent = document.getElementById("heroContent");

  if (hero && heroContent) {
    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      hero.style.setProperty("--x", `${x}px`);
      hero.style.setProperty("--y", `${y}px`);
    });

    hero.addEventListener("mouseleave", () => {
      hero.style.setProperty("--x", "50%");
      hero.style.setProperty("--y", "50%");
    });
  }

  function syncThemeIcon(theme) {
    if (!themeIcon) return;
    themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function isBlackColor(value) {
    if (!value) return false;
    const normalized = value.trim().toLowerCase().replace(/\s+/g, "");
    return (
      normalized === "#000000" ||
      normalized === "#000" ||
      normalized === "black" ||
      normalized === "rgb(0,0,0)"
    );
  }

  function syncLogoBlackToWhite(theme) {
    const isDark = theme === "dark";
    const svgElements = document.querySelectorAll(".brand-logo svg");

    svgElements.forEach(function (svg) {
      svg.querySelectorAll("*").forEach(function (el) {
        const fillAttr = el.getAttribute("fill");
        if (isDark && isBlackColor(fillAttr)) {
          el.dataset.origFill = fillAttr;
          el.setAttribute("fill", "#ffffff");
        } else if (!isDark && el.dataset.origFill) {
          el.setAttribute("fill", el.dataset.origFill);
        }
      });
    });
  }

  function applyTheme(theme) {
    const validTheme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", validTheme);
    syncThemeIcon(validTheme);
    syncLogoBlackToWhite(validTheme);
    try {
      localStorage.setItem("mc_theme", validTheme);
    } catch (e) {
      // Ignora erro de armazenamento em modo restrito
    }
  }

  const initialTheme = root.getAttribute("data-theme") || "light";
  syncThemeIcon(initialTheme);
  syncLogoBlackToWhite(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const currentTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const honeypot = document.getElementById("website");
      if (honeypot && honeypot.value.trim() !== "") {
        return;
      }

      const nomeInput = document.getElementById("nome");
      const emailInput = document.getElementById("email");
      const assuntoInput = document.getElementById("assunto");
      const mensagemInput = document.getElementById("mensagem");

      const nome = nomeInput ? nomeInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const assunto = assuntoInput ? assuntoInput.value : "Contato";
      const mensagem = mensagemInput ? mensagemInput.value.trim() : "";

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nome || nome.length < 2) {
        formFeedback.textContent = "Por favor, informe seu nome.";
        if (nomeInput) nomeInput.focus();
        return;
      }

      if (!email || !emailRegex.test(email)) {
        formFeedback.textContent = "Por favor, informe um e-mail profissional válido.";
        if (emailInput) emailInput.focus();
        return;
      }

      if (!mensagem || mensagem.length < 10) {
        formFeedback.textContent = "Escreva uma mensagem com pelo menos 10 caracteres.";
        if (mensagemInput) mensagemInput.focus();
        return;
      }

      formFeedback.textContent =
        "Mensagem validada para envio (" +
        assunto +
        "). Conecte este formulário ao seu endpoint de e-mail para recebimento automático.";
      contactForm.reset();
    });
  }
})();