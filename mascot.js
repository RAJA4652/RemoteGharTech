(() => {
  const mascot = document.querySelector(".home-mascot");
  const hero = document.querySelector(".hero");
  const startButton = document.querySelector(".button-primary");
  const secondaryLink = document.querySelector(".button-row .text-link");
  const navContact = document.querySelector(".nav-contact");
  const menuToggle = document.querySelector(".menu-toggle");
  const header = document.querySelector(".site-header");
  const whatsapp = document.querySelector(".whatsapp-float");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!mascot || !hero || !startButton || !navContact || !menuToggle || !header || !whatsapp) return;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const smooth = (value) => value * value * (3 - 2 * value);
  let currentX = null;
  let currentY = null;
  let destination = null;
  let frameId = 0;

  const intersects = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

  const getStartTarget = (width, height, pageWidth) => {
    const button = startButton.getBoundingClientRect();
    const link = secondaryLink ? secondaryLink.getBoundingClientRect() : null;
    const gap = 9;
    const maxY = Math.max(8, window.innerHeight - height - 8);
    const top = clamp(button.bottom - height, 8, maxY);
    const left = button.left - width - gap;
    const right = button.right + gap;
    const linkAtTop = link && {
      left: link.left,
      right: link.right,
      top: link.top,
      bottom: link.bottom,
    };
    const leftBox = { left, right: left + width, top, bottom: top + height };
    const rightBox = { left: right, right: right + width, top, bottom: top + height };
    const leftFits = left >= 8 && (!linkAtTop || !intersects(leftBox, linkAtTop));
    const rightFits = right + width <= pageWidth - 8 && (!linkAtTop || !intersects(rightBox, linkAtTop));
    const x = leftFits ? left : rightFits ? right : clamp(left, 8, pageWidth - width - 8);

    return {
      x,
      y: top,
      targetX: button.left + button.width / 2,
      target: button,
    };
  };

  const getNavTarget = (width, height, pageWidth) => {
    const mobileMenu = getComputedStyle(menuToggle).display !== "none";
    const target = mobileMenu ? menuToggle : navContact;
    const targetRect = target.getBoundingClientRect();
    const headerRect = header.getBoundingClientRect();
    const gap = 8;
    const left = targetRect.left - width - gap;
    const right = targetRect.right + gap;
    let x;

    if (mobileMenu) {
      x = left >= 8 ? left : clamp(right, 8, pageWidth - width - 8);
    } else if (right + width <= pageWidth - 8) {
      x = right;
    } else if (left >= 8) {
      x = left;
    } else {
      x = clamp(targetRect.left + (targetRect.width - width) / 2, 8, pageWidth - width - 8);
    }

    return {
      x,
      y: clamp(headerRect.bottom + 7, 8, Math.max(8, window.innerHeight - height - 8)),
      targetX: targetRect.left + targetRect.width / 2,
      target: targetRect,
    };
  };

  const getWhatsappTarget = (width, height, pageWidth) => {
    const target = whatsapp.getBoundingClientRect();
    return {
      x: clamp(target.left - width - 8, 8, pageWidth - width - 8),
      y: clamp(target.top + (target.height - height) / 2, 8, Math.max(8, window.innerHeight - height - 8)),
      targetX: target.left + target.width / 2,
      target,
    };
  };

  const pointAlong = (points, progress) => {
    for (let index = 1; index < points.length; index += 1) {
      const end = points[index];
      if (progress <= end.at) {
        const start = points[index - 1];
        const local = smooth((progress - start.at) / (end.at - start.at));
        return {
          x: start.x + (end.x - start.x) * local,
          y: start.y + (end.y - start.y) * local,
        };
      }
    }
    return points[points.length - 1];
  };

  const calculateDestination = () => {
    const width = mascot.offsetWidth;
    const height = mascot.offsetHeight;
    const pageWidth = document.documentElement.clientWidth;
    const viewportHeight = window.innerHeight;
    const start = getStartTarget(width, height, pageWidth);

    if (reducedMotion.matches) {
      return { ...start, pointing: true, isStatic: true };
    }

    const nav = getNavTarget(width, height, pageWidth);
    const chat = getWhatsappTarget(width, height, pageWidth);
    const heroBottom = hero.getBoundingClientRect().bottom + window.scrollY;
    const edgeX = Math.max(8, pageWidth - width - 8);
    const whatsappRect = whatsapp.getBoundingClientRect();
    const floorY = Math.max(8, Math.min(
      heroBottom - height - 8,
      viewportHeight - height - 8,
      whatsappRect.top - height - 8,
    ));

    if (window.scrollY <= heroBottom) {
      const progress = clamp(window.scrollY / Math.max(heroBottom, 1), 0, 1);
      const position = pointAlong([
        { at: 0, x: start.x, y: start.y },
        { at: .14, x: start.x, y: floorY },
        { at: .48, x: edgeX, y: floorY },
        { at: .77, x: edgeX, y: nav.y },
        { at: 1, x: nav.x, y: nav.y },
      ], progress);
      const destination = progress <= .001 ? start : nav;
      return {
        ...position,
        targetX: destination.targetX,
        pointing: progress <= .001 || progress >= .999,
        isStatic: false,
      };
    }

    const progress = clamp((window.scrollY - heroBottom) / Math.max(viewportHeight, 1), 0, 1);
    const position = pointAlong([
      { at: 0, x: nav.x, y: nav.y },
      { at: .14, x: edgeX, y: nav.y },
      { at: .78, x: edgeX, y: chat.y },
      { at: 1, x: chat.x, y: chat.y },
    ], progress);
    return {
      ...position,
      targetX: chat.targetX,
      pointing: progress <= .001 || progress >= .999,
      isStatic: false,
    };
  };

  const render = () => {
    frameId = 0;
    const target = destination || calculateDestination();

    if (currentX === null || target.isStatic) {
      currentX = target.x;
      currentY = target.y;
    } else {
      currentX += (target.x - currentX) * .24;
      currentY += (target.y - currentY) * .24;
    }

    mascot.style.setProperty("--mascot-x", `${currentX.toFixed(2)}px`);
    mascot.style.setProperty("--mascot-y", `${currentY.toFixed(2)}px`);

    const deltaX = target.x - currentX;
    const deltaY = target.y - currentY;
    const moving = Math.abs(deltaX) > .6 || Math.abs(deltaY) > .6;
    const facesLeft = target.targetX < currentX + mascot.offsetWidth / 2;
    mascot.classList.toggle("is-facing-left", facesLeft);
    mascot.classList.toggle("is-static", target.isStatic);
    mascot.classList.toggle("is-walking", moving && !target.isStatic || mascot.classList.contains("is-entering"));
    mascot.classList.toggle("is-pointing", target.pointing && !moving);

    if (moving && !target.isStatic) frameId = window.requestAnimationFrame(render);
  };

  const scheduleRender = () => {
    destination = calculateDestination();
    if (!frameId) frameId = window.requestAnimationFrame(render);
  };

  mascot.classList.add("is-visible");
  if (reducedMotion.matches) {
    mascot.classList.add("is-static", "is-pointing");
  } else {
    mascot.classList.add("is-entering", "is-walking");
    window.setTimeout(() => {
      mascot.classList.remove("is-entering");
      scheduleRender();
    }, 950);
  }

  window.addEventListener("scroll", scheduleRender, { passive: true });
  window.addEventListener("resize", scheduleRender, { passive: true });
  window.addEventListener("orientationchange", scheduleRender, { passive: true });
  window.addEventListener("load", scheduleRender, { once: true });
  scheduleRender();

  const onMotionChange = (event) => {
    if (event.matches) {
      mascot.classList.remove("is-entering", "is-walking");
      mascot.classList.add("is-static", "is-pointing");
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      currentX = null;
      currentY = null;
    } else {
      mascot.classList.remove("is-static");
      currentX = null;
      currentY = null;
    }
    scheduleRender();
  };

  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", onMotionChange);
  } else if (typeof reducedMotion.addListener === "function") {
    reducedMotion.addListener(onMotionChange);
  }
})();
