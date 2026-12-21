const words = ["Python Developer", "Generative AI Developer", "Business Automation Executive"];
let index = 0;

function showText() {
    const textContainer = document.querySelector(".text");
    if (!textContainer) return;
    textContainer.textContent = words[index];
    index = (index + 1) % words.length;
}

showText();
setInterval(showText, 2200);
