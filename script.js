
  const navSlide = () => {
    const burger = document.querySelector(".burger");
    const nav = document.querySelector(".nav-links");
    const navLinks = document.querySelectorAll(".nav-links li");

    // clique no hambúrguer
    burger.addEventListener("click", () => {
      nav.classList.toggle("nav-active");

      // animação dos links
      navLinks.forEach((link, index) => {
        if (link.style.animation) {
          link.style.animation = "";
        } else {
          link.style.animation = `navLinkFade 0.5s ease forwards ${
            index / 7 + 0.3
          }s`;
        }
      });

      // transformar o menu em X
      burger.classList.toggle("toggle");
    });
  };

  // scroll - muda a cor do menu
  window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");
    if (window.scrollY > 50) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });

  navSlide();



   const counters = document.querySelectorAll(".numero");
  const speed = 120; // menor = mais rápido

  const animateCounters = () => {
    counters.forEach(counter => {
      const update = () => {
        const target = +counter.getAttribute("data-num");
        const count = +counter.innerText;

        const increment = target / speed;

        if (count < target) {
          counter.innerText = Math.ceil(count + increment);
          setTimeout(update, 30);
        } else {
          counter.innerText = target;
        }
      };
      update();
    });
  };

  // dispara a animação ao rolar até a seção
  window.addEventListener("scroll", () => {
    const section = document.querySelector(".projetos-section");
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    const scrollY = window.scrollY + window.innerHeight;

    if (scrollY > sectionTop + sectionHeight / 4) {
      animateCounters();
    }
  });