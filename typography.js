document.querySelectorAll(".hero h1, .page-hero h1").forEach((heading) => {
  if (heading.dataset.wordsEnhanced) return;

  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) {
    const textNode = walker.currentNode;
    if (!textNode.parentElement.closest(".text-gradient") && textNode.nodeValue.trim()) {
      textNodes.push(textNode);
    }
  }

  let wordIndex = 0;
  textNodes.forEach((textNode) => {
    const fragment = document.createDocumentFragment();
    const tokens = textNode.nodeValue.match(/\s+|\S+/g) || [];

    tokens.forEach((token) => {
      if (/^\s+$/.test(token)) {
        fragment.appendChild(document.createTextNode(token));
        return;
      }

      const word = document.createElement("span");
      word.className = "heading-word";
      word.style.setProperty("--word-delay", `${wordIndex * 42}ms`);
      word.textContent = token;
      fragment.appendChild(word);
      wordIndex += 1;
    });

    textNode.parentNode.replaceChild(fragment, textNode);
  });

  heading.dataset.wordsEnhanced = "true";
});
