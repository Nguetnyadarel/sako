/* ============== toggle icon navbar ===================*/
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick =() => {
    menuIcon.classList.toggle("bx-x");
    navbar.classList.toggle("active");
};

/* ============== scroll section active lisk ===================*/

let section = document.querySelector('section');
let navlink = document.querySelector('header nav a');

window.onscroll = () => {
    section.forEach((sec) => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height =sec.offsetHeight;
        let id =sec.getAttribute("id");

        if(top >= offset && top < offset + height){
            navlink.forEach((link) =>{
                link.classList.remove("active");
                document
                .querySelector("header nav a[href*=" + id + "]")
                .classList.add("active");
            });
        }
   }
)};
/* ============== scroll section active lisk ===================*/
let header = document.querySelector("header")

header = document.toggle("sticky", window.scrollY > 100);
//============================================================

menuIcon.classList.remove("bx-x");
navbar.classList.remove("active");
/* ============== scroll reveal ===================*/
scrollreveal({
    reset: true,
    distance:"80px",
    duration: 2000,
    delay: 200,
});
scrollreveal().reveal(".home-content, .heading", { origin: "top"});
scrollreveal().reveal(".home-img, .services-contrainer, .portfolio-box, .contact form", { origin: "buttom"});
scrollreveal().reveal(".home-content h1, .about-img", { origin: "left"});
scrollreveal().reveal(".home-content p, .about-content", { origin: "right"});

/* ============== typed js ===================*/
const typed =new typed(".multiple-text",{
    Strings: ["fronttend developper","content creator","UI/UX designer"],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop:true,
})