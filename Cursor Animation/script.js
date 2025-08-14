// var main = document.querySelector("#main")
// var cursor = document.querySelector("#cursor")
// var image = document.querySelector("#image")
// main.addEventListener("mousemove", function(dets){
//     gsap.to(cursor, {
//         x:dets.x,
//         y: dets.y,
//         duration: 1
//     })
// })
// image.addEventListener("mouseenter", function(){
//     cursor.innerHTML ="View More"
//     gsap.to(cursor,{
//         scale:4
//     })
// })
// image.addEventListener("mouseleave", function(){
//     cursor.innerHTML= " "
//     gsap.to(cursor,{
//         scale:1
//     })
// })




















var cursor = document.querySelector("#cursor");
var main = document.querySelector("#main")
var image = document.querySelector("#image")
main.addEventListener("mousemove", function(dets){
    gsap.to("#cursor",{
        x:dets.x,
        y:dets.y,
        duration:1,
        ease: "power4.out",
    })
})
image.addEventListener("mouseenter", function(){
    cursor.innerHTML = "Earplugs logo and life is changed"
    gsap.to(cursor, {
        scale:3,
        width: "fit-content",
        borderRadius: "5px",
    })
    gsap.to(image,{
        borderRadius : "10px"
    })
    gsap.to("#image img", {
        scale:"1.1"
    })
})
image.addEventListener("mouseleave", function(){
    cursor.innerHTML = ""
    gsap.to(cursor, {
        scale:1,
   
    })
    gsap.to("#image img", {
        scale:"1"
    })
     gsap.to(image,{
        borderRadius : "0px"
    })
})