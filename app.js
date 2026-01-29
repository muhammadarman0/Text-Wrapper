const texts = [
    "I'm Dark CSS",
    "Fronted Developer",
    "UI & UX Designs"
]

let t = 0, c = 0, del = false;
let el = document.getElementById("text");

// console.log(texts.length,texts[0].length);



setInterval(() => {
    del ? c-- : c++;
    el.innerHTML = texts[t].slice(0, c);
    if (c === texts[t].length + 1) del = true
    if (c === 0 && del) {
        del = false
        t = (t + 1) % texts.length
    }
}, 120)