window.onload = function () {
  const textToType = `Hello, I'm Jitske Lenaerts`;
  const typingSpeed = 130;
  const typingElement = document.getElementById("typing-effect");
  let isTyping = false;

  function typeText() {
    let charIndex = 0;
    const type = () => {
      if (charIndex < textToType.length) {
        typingElement.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
      } else {
        isTyping = false;
      }
    };
    type();
  }

  function initiateTypingEffect() {
    if (!isTyping) {
      isTyping = true;
      typeText();
    }
  }

  initiateTypingEffect();

};

