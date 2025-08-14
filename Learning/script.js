let tl = gsap.timeline();
tl.from("#left h2", {
    y: -100,
    delay: 1,
    opacity: 0
})
tl.from("#right h4", {
    y: -100,
    opacity: 0,
    stagger: 0.3
})
tl.from("h1", {
    scale: 0,
    opacity: 0
})