const slides = [
  { src: "img1.jpg", text: "Still makes me smile." },
  { src: "img2.jpg", text: "This day mattered." },
  { src: "img3.jpg", text: "Distance didn’t change this." },
  { src: "img4.jpg", text: "You make things lighter." },
  { src: "img5.jpg", text: "Some moments just stay." },
  { src: "img6.jpg", text: "This one feels warm." },
  { src: "img7.jpg", text: "You without trying." },
  { src: "img8.jpg", text: "Quietly my favorite." },
  { src: "img9.jpg", text: "More smiles like this." },
  { src: "img10.jpg", text: "And this is just us." }
];

let index = 0;
let musicStarted = false;

const media = document.getElementById("media");
const caption = document.getElementById("caption");
const nextBtn = document.getElementById("next-btn");
const music = document.getElementById("bg-music");

/* Preload images */
slides.forEach(slide => {
  const img = new Image();
  img.src = slide.src;
});

/* Initial fade */
setTimeout(() => {
  media.classList.add("loaded");
  caption.classList.add("loaded");
}, 100);

nextBtn.onclick = async () => {

  if (!musicStarted) {
    try {
      await music.play();
      musicStarted = true;
    } catch {}
  }

  index++;

  media.classList.remove("loaded");
  caption.classList.remove("loaded");

  if (index < slides.length) {
    setTimeout(() => {
      media.src = slides[index].src;
      caption.textContent = slides[index].text;
      media.classList.add("loaded");
      caption.classList.add("loaded");
    }, 250);
  } else {
    document.getElementById("content").innerHTML = `
      <p style="margin-bottom:18px; color:#444; line-height:1.6;">
        This is your first birthday since we became us.<br>
        I’m really grateful to have you in my life, Cupcake.<br>
        You’re beautiful — and you keep becoming more beautiful every day.
      </p>
      <p style="margin-bottom:16px; color:#444;">
        Last but not least,<br>
        here’s a video of us which I find really cute.
      </p>
      <video controls playsinline preload="metadata"
        style="width:100%; border-radius:14px;">
        <source src="video.mp4" type="video/mp4">
      </video>
    `;
    nextBtn.style.display = "none";
  }
};

/* 55 petals */
const petalsContainer = document.querySelector(".petals");

for (let i = 0; i < 55; i++) {
  const petal = document.createElement("div");
  petal.classList.add("petal", Math.random() > 0.5 ? "daisy" : "rose");

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = 14 + Math.random() * 10 + "s";
  petal.style.animationDelay = Math.random() * 10 + "s";
  petal.style.opacity = Math.random() * 0.4 + 0.4;

  petalsContainer.appendChild(petal);
}

