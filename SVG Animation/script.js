// var finalPath = `M 10 100 Q 500 100 990 100`
// var Path = "M 10 100 Q 500 100 990 100"
// var string = document.querySelector("#string")
// string.addEventListener("mousemove", function(dets){
//     Path = `M 10 100 Q ${dets.x} ${dets.y} 990 100`;
//     gsap.to("svg path", {
//         attr : {d: Path},
//         duration:0.2,
//         ease:"power3.out"
//     })
// })
// string.addEventListener("mouseleave", function(){
//     gsap.to("svg path", {
//         attr: {d:finalPath},
//         ease: "elastic.out(1,0.2)"
//     })
// })






















var Path = "M 10 100 Q 500 100 1490 100"
var OriginalPath = "M 10 100 Q 500 100 1490 100"
var string = document.querySelector("#string")
string.addEventListener("mousemove", function(dets){
    Path = `M 10 100 Q ${dets.x} ${dets.y} 1490 100`
    console.log(Path)
    gsap.to("#string svg path", {
        // gsap ki madad sy hm kisi bhi cheez ka attribute bhi change kr sakta
        attr:{d:Path},
        duration:0.2,
        ease: "power4.out"
    })

})
string.addEventListener("mouseleave", function(){
    gsap.to("#string svg path", {
        attr:{d:OriginalPath},
        ease: "elastic.out(1.5,0.3)",
        duration:1
    })
})