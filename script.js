const message = `Hi Leah, I just wanted to let you know that I find you attractive and cute hehehe 🥰
I have to admit na gusto kita.
Hindi ko man alam kung pareho tayo ng nararamdaman, pero gusto ko lang maging totoo sa’yo.
Lagi kitang naiisip, at kahit simpleng usapan lang natin, napapangiti na ako.
Lalo na pag nag lalaro tayo ng ML HAHAHAH
Sorry ha, torpe kasi ako eh at ngayon lang ako nag karoon ng lakas ng loob umamin 😆
Dito ko lang kaya mag sabi at mag labas ng nararamdaman HAHAHAH,and I want to pursue you, gusto ko mag take ng risk sayo kasi worth it ka — then may I court you? and handa naman ako mag hintay. halla🙈🙈
Hindi ko naman agad hinihingi ang sagot mo, gusto ko lang malaman mo kung gaano ka kahalaga sa'kin 💖
Meron pala akong ginawa para sayo ehehe
`;

function showLetter() {
  // Start playing background music when button is clicked
  const music = document.getElementById("bgMusic");
  music.volume = 0.5; // medyo soft volume
  music.play().catch(() => {}); // start music (user interacted na kasi)
  
  // Hide intro and button
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";
  
  // Show letter box after delay
  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    const nextBtn = document.getElementById("nextBtn");
    
    letterBox.style.display = "block";
    typedText.innerHTML = "";
    
    let i = 0;
    
    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      } else {
        nextBtn.style.display = "inline-block";
        nextBtn.scrollIntoView({ behavior: "smooth" });
      }
    }
    typeWriter();
  }, 600);
}

function showPhoto() {
  const letterBox = document.getElementById("letterBox");
  const photoBox = document.getElementById("photoBox");
  
  letterBox.style.display = "none";
  
  const img = document.createElement("img");
  img.src = "picture.jpeg"; // 👉 palitan ng actual photo
  img.alt = "Photo";
  img.classList.add("photo");
  
  const caption = document.createElement("p");
  caption.textContent = "Merry Christmas!!";
  caption.classList.add("caption");
  
  photoBox.innerHTML = "";
  photoBox.appendChild(img);
  photoBox.appendChild(caption);
  photoBox.style.display = "block";
  
  photoBox.style.opacity = 0;
  setTimeout(() => {
    photoBox.style.transition = "opacity 1s ease";
    photoBox.style.opacity = 1;
  }, 100);
}

