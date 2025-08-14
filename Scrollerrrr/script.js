window.addEventListener("wheel", function(dets){
    if (dets.deltaY>0){
        gsap.to(".marque", {
            xPercent: -100,
            duration:4,
            ease: "linear",
            repeat:-1
        })
        gsap.to(".marque img", {
            rotate:180
        })

    }
    else{
        gsap.to(".marque", {
            xPercent: 100,
            duration:4,
            ease: "linear",
            repeat:-1
        })
        gsap.to(".marque img", {
            rotate:0
        })
    }
})