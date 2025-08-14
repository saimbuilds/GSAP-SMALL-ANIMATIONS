const move = document.querySelector("#move");
move.innerHTML += move.innerHTML; // Duplicate content

const totalWidth = move.scrollWidth / 2;
window.addEventListener("wheel", function (dets) {
  if (dets.deltaY > 0) {
    gsap.to(move, {
      x: -totalWidth,
      duration: 10,
      ease: "none",
      repeat: -1,
    });
  }
  else{
    gsap.to(move, {
      x: +(move.scrollWidth*2),
      duration: 10,
      ease: "none",
      repeat: -1,
    });
  }
});
