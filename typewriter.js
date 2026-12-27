const heading = document.querySelector(".typewriter-heading");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (heading && !reducedMotion.matches && !heading.dataset.typewriterReady) {
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  const characters = [];
  textNodes.forEach((textNode) => {
    const fragment = document.createDocumentFragment();
    for (const character of textNode.nodeValue) {
      const span = document.createElement("span");
      span.className = "typewriter-char";
      span.setAttribute("aria-hidden", "true");
      span.textContent = character;
      characters.push(span);
      fragment.appendChild(span);
    }
    textNode.parentNode.replaceChild(fragment, textNode);
  });

  heading.dataset.typewriterReady = "true";
  heading.classList.add("is-typewriter-ready");

  const revealAll = () => {
    characters.forEach((character) => {
      character.classList.add("is-typed");
      character.classList.remove("is-current");
    });
    heading.classList.remove("is-typewriter-start", "is-typing");
    heading.classList.add("is-cursor-fading");
  };

  const startTyping = () => {
    if (reducedMotion.matches || characters.length === 0) {
      revealAll();
      return;
    }

    heading.classList.add("is-typewriter-start", "is-typing");
    characters[0].classList.add("is-current");
    let index = 0;

    const typeNextCharacter = () => {
      if (reducedMotion.matches) {
        revealAll();
        return;
      }

      if (index > 0) characters[index - 1].classList.remove("is-current");
      const character = characters[index];
      character.classList.add("is-typed", "is-current");
      heading.classList.remove("is-typewriter-start");
      index += 1;

      if (index < characters.length) {
        window.setTimeout(typeNextCharacter, 80);
        return;
      }

      window.setTimeout(() => heading.classList.add("is-cursor-fading"), 1000);
    };

    window.setTimeout(typeNextCharacter, 80);
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        startTyping();
      }
    }, { threshold: 0.2 });
    observer.observe(heading);
  } else {
    startTyping();
  }
}

const preview = document.querySelector(".preview-typewriter");

if (preview && !reducedMotion.matches && !preview.dataset.typewriterReady) {
  const walker = document.createTreeWalker(preview, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  const characters = [];
  textNodes.forEach((textNode) => {
    const fragment = document.createDocumentFragment();
    for (const character of textNode.nodeValue) {
      const span = document.createElement("span");
      span.className = "preview-typing-char";
      span.setAttribute("aria-hidden", "true");
      span.textContent = character;
      characters.push(span);
      fragment.appendChild(span);
    }
    textNode.parentNode.replaceChild(fragment, textNode);
  });

  preview.dataset.typewriterReady = "true";
  preview.classList.add("is-preview-typewriter-ready");

  const showStaticText = () => {
    characters.forEach((character) => {
      character.classList.add("is-typed");
      character.classList.remove("is-current");
    });
    preview.classList.remove("is-preview-typewriter-start", "is-preview-typewriter-active");
  };

  const startLoop = () => {
    if (reducedMotion.matches || characters.length === 0) {
      showStaticText();
      return;
    }

    preview.classList.add("is-preview-typewriter-active", "is-preview-typewriter-start");
    characters[0].classList.add("is-current");
    let visibleCount = 0;

    const typeNextCharacter = () => {
      if (reducedMotion.matches) {
        showStaticText();
        return;
      }

      if (visibleCount > 0) characters[visibleCount - 1].classList.remove("is-current");
      const character = characters[visibleCount];
      character.classList.add("is-typed", "is-current");
      preview.classList.remove("is-preview-typewriter-start");
      visibleCount += 1;

      if (visibleCount === characters.length) {
        window.setTimeout(erasePreviousCharacter, 1500);
        return;
      }
      window.setTimeout(typeNextCharacter, 80);
    };

    const erasePreviousCharacter = () => {
      if (reducedMotion.matches) {
        showStaticText();
        return;
      }

      const character = characters[visibleCount - 1];
      character.classList.remove("is-typed", "is-current");
      visibleCount -= 1;

      if (visibleCount === 0) {
        preview.classList.add("is-preview-typewriter-start");
        characters[0].classList.add("is-current");
        window.setTimeout(typeNextCharacter, 500);
        return;
      }

      characters[visibleCount - 1].classList.add("is-current");
      window.setTimeout(erasePreviousCharacter, 45);
    };

    typeNextCharacter();
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        startLoop();
      }
    }, { threshold: 0.2 });
    observer.observe(preview);
  } else {
    startLoop();
  }
}
