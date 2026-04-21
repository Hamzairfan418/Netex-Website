// ELEMENTS
const fadeEls = document.querySelectorAll(".fade");
const cards = document.querySelectorAll(".card");
const social = document.getElementById("socialBar");
const wa = document.getElementById("wa");
const navbar = document.getElementById("navbar");

// SCROLL ANIMATION
function animateOnScroll(){

// FADE SECTIONS
fadeEls.forEach(el=>{
const top = el.getBoundingClientRect().top;
if(top < window.innerHeight - 80){
el.classList.add("show");
}
});

// STAGGER CARDS
cards.forEach((card,i)=>{
const top = card.getBoundingClientRect().top;
if(top < window.innerHeight - 80){
setTimeout(()=>{
card.classList.add("show");
}, i * 150);
}
});

// TOGGLE ICONS
if(window.scrollY > 120){
social.classList.add("show");
wa.classList.add("show");
navbar.classList.add("scrolled");
}else{
social.classList.remove("show");
wa.classList.remove("show");
navbar.classList.remove("scrolled");
}

}

// EVENT LISTENERS
window.addEventListener("scroll", animateOnScroll);
window.addEventListener("load", animateOnScroll);

// FORM SUBMIT
document.getElementById("leadForm").addEventListener("submit",function(e){
e.preventDefault();

const name = document.getElementById("name").value;
const phone = document.getElementById("phone").value;
const email = document.getElementById("email").value;
const zip = document.getElementById("zip").value;
const msg = document.getElementById("msg").value;

let text = `New Lead:%0AName:${name}%0APhone:${phone}%0AEmail:${email}%0AZip:${zip}%0AMessage:${msg}`;

window.open(`https://wa.me/13854875381?text=${text}`, "_blank");
});

// BUTTON HOVER ANIMATION BOOST
document.querySelectorAll(".btn").forEach(btn=>{
btn.addEventListener("mouseenter",()=>{
btn.style.transform="scale(1.05)";
});
btn.addEventListener("mouseleave",()=>{
btn.style.transform="scale(1)";
});
});