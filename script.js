const intro = document.getElementById("intro");
    const site = document.getElementById("site");
    const animatedName = document.getElementById("animatedName");
    const skipIntro = document.getElementById("skipIntro");

    const name = "wagiha";

    const motionMap = [
      { x: -260, y: -120, r: -42 },
      { x: -110, y: 160, r: 36 },
      { x: 40, y: -180, r: 24 },
      { x: 185, y: 125, r: -30 },
      { x: 280, y: -80, r: 38 },
      { x: 80, y: 210, r: -18 }
    ];

    function buildAnimatedName() {
      animatedName.innerHTML = [...name].map((letter, index) => {
        const motion = motionMap[index];

        return `
          <span
            class="name-letter"
            style="
              --i:${index};
              --x:${motion.x};
              --y:${motion.y};
              --r:${motion.r};
            "
          >
            ${letter}
          </span>
        `;
      }).join("");
    }

    let introFinished = false;

    function finishIntro() {
      if (introFinished) return;
      introFinished = true;

      site.classList.remove("hidden");
      site.classList.add("show");

      intro.classList.add("exit");

      setTimeout(() => {
        intro.style.display = "none";
        document.body.classList.remove("no-scroll");
      }, 950);
    }

    function startIntro() {
      buildAnimatedName();
      setTimeout(finishIntro, 5100);
    }

    skipIntro.addEventListener("click", finishIntro);
    startIntro();

    /* Typing text */

    const messages = [
      "I like solving problems with programming.",
      "I enjoy continuous learning.",
      "I'm always looking for creative projects.",
      "I turn messy systems into clearer interfaces."
    ];

    const typingElement = document.getElementById("typing");
    let messageIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeLoop() {
      const current = messages[messageIndex];

      if (!isDeleting) {
        typingElement.textContent = current.slice(0, charIndex + 1);
        charIndex++;

        if (charIndex === current.length) {
          isDeleting = true;
          setTimeout(typeLoop, 1600);
          return;
        }
      } else {
        typingElement.textContent = current.slice(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
          isDeleting = false;
          messageIndex = (messageIndex + 1) % messages.length;
        }
      }

      setTimeout(typeLoop, isDeleting ? 28 : 48);
    }

    typeLoop();

    /* Reveal on scroll */

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      revealObserver.observe(element);
    });

    /* Active nav */

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        });
      },
      { threshold: 0.45 }
    );

    sections.forEach((section) => navObserver.observe(section));

    /* Project filters */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        projectCards.forEach((card) => {
          const categories = card.dataset.category || "";
          const shouldShow = filter === "all" || categories.includes(filter);

          card.classList.toggle("hide", !shouldShow);
        });
      });
    });

    /* Cursor glow */

    const cursorGlow = document.getElementById("cursorGlow");

    window.addEventListener("mousemove", (event) => {
      cursorGlow.style.transform = `translate(${event.clientX - 11}px, ${event.clientY - 11}px)`;
    });

    document.querySelectorAll("a, button, .project-card, .skill").forEach((item) => {
      item.addEventListener("mouseenter", () => cursorGlow.classList.add("cursor-big"));
      item.addEventListener("mouseleave", () => cursorGlow.classList.remove("cursor-big"));
    });

    /* Cursor trail particles */

    let lastParticleTime = 0;

    window.addEventListener("mousemove", (event) => {
      const now = Date.now();

      if (now - lastParticleTime < 45) return;
      lastParticleTime = now;

      if (window.innerWidth < 760) return;

      const particle = document.createElement("span");
      particle.className = "cursor-particle";

      const offsetX = Math.random() * 12 - 6;
      const offsetY = Math.random() * 12 - 6;

      particle.style.left = `${event.clientX + offsetX}px`;
      particle.style.top = `${event.clientY + offsetY}px`;

      document.body.appendChild(particle);

      setTimeout(() => {
        particle.remove();
      }, 720);
    });

    /* Card spotlight + tilt */

    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -4;
        const rotateY = ((x - centerX) / centerX) * 4;

        card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
        card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
      });
    });

    /* Magnetic buttons */

    document.querySelectorAll(".magnetic").forEach((button) => {
      button.addEventListener("mousemove", (event) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        button.style.transform = `translate(${x * 0.12}px, ${y * 0.18}px)`;
      });

      button.addEventListener("mouseleave", () => {
        button.style.transform = "translate(0, 0)";
      });
    });

    /* Tiny doodle notes */

    const doodles = document.querySelectorAll(".doodle");
    const fieldNotePopover = document.getElementById("fieldNotePopover");

    doodles.forEach((doodle) => {
      doodle.addEventListener("mouseenter", () => {
        const note = doodle.dataset.note;
        fieldNotePopover.textContent = note;
        fieldNotePopover.classList.add("show");

        const rect = doodle.getBoundingClientRect();
        fieldNotePopover.style.left = `${rect.left + rect.width / 2}px`;
        fieldNotePopover.style.top = `${rect.top - 12}px`;
        fieldNotePopover.style.transform = "translate(-50%, -100%) scale(1)";
      });

      doodle.addEventListener("mouseleave", () => {
        fieldNotePopover.classList.remove("show");
      });

      doodle.addEventListener("click", () => {
        doodle.animate(
          [
            { transform: "scale(1) rotate(0deg)" },
            { transform: "scale(1.35) rotate(-12deg)" },
            { transform: "scale(1) rotate(0deg)" }
          ],
          {
            duration: 420,
            easing: "cubic-bezier(.2,.9,.2,1.2)"
          }
        );
      });
    });

    /* Playground mode */

    const playgroundToggle = document.getElementById("playgroundToggle");

    playgroundToggle.addEventListener("click", () => {
      document.body.classList.toggle("playground-on");

      const isOn = document.body.classList.contains("playground-on");
      playgroundToggle.innerHTML = isOn
        ? `tiny mode on <span>✶</span>`
        : `tiny mode <span>✦</span>`;
    });

    /* Constellation interactions */

    const constellationCard = document.querySelector(".constellation-card");
    const constellationNote = document.getElementById("constellationNote");
    const constellationNodes = document.querySelectorAll(".const-node");

    const constellationCopy = {
      hci: "HCI connects my interest in cognition, decision-making, UX research, and interfaces that help people feel oriented.",
      ai: "AI/ML connects my work in ASL detection, risk analysis, satellite imagery, and making models more interpretable.",
      civic: "Civic tech connects Free Our Vote, accessibility mapping, policy interests, and design for public-good systems.",
      access: "Accessibility is a recurring thread: ASL tools, accessible routing, inclusive design, and reducing uncertainty.",
      creative: "Creative code is where I explore motion, interaction, satellites, particles, shaders, and playful technical systems.",
      research: "Research keeps the work grounded: interviews, user testing, data analysis, cognitive modeling, and asking better questions."
    };

    constellationNodes.forEach((node) => {
      node.addEventListener("mouseenter", () => {
        const orbit = node.dataset.orbit;
        constellationCard.dataset.active = orbit;
        constellationNote.textContent = constellationCopy[orbit];
      });

      node.addEventListener("mouseleave", () => {
        constellationCard.dataset.active = "";
        constellationNote.textContent =
          "Hover a node to see how my interests connect across projects.";
      });
    });