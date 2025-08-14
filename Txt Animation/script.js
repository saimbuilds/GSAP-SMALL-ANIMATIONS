function breakTheText(){
    var h1 = document.querySelector("h1");
    var splittedText = h1.textContent.split("");
    var clutter= "";
    var halfLength = Math.floor(splittedText.length/2)
    splittedText.forEach(function(elem, idx){
        if(halfLength>idx){
            clutter +=`<span class ="a">${elem}</span>`
        }
        else{
            clutter +=`<span class ="b">${elem}</span>`

        }
})
    h1.innerHTML = clutter;
}
breakTheText();
gsap.from(".a",{
    delay:1,
    opacity:0,
    y:60,
    stagger:0.15,
    duration:1
})
gsap.from(".b",{
    delay:1,
    opacity:0,
    y:60,
    stagger:-0.15,
    duration:1
})