/*=============== MENU SHOW & HIDDEN ===============*/
const navMenu = document.getElementById('nav-menu'),
navToggle = document.getElementById('nav-toggle'),
navClose = document.getElementById('nav-close');


/*=============== MENU SHOW ===============*/
/* Validate if constant exists */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu');
    })
}

/*=============== MENU HIDDEN ===============*/
/* Validate if constant exists */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu');
    })
}
/*=============== SCROLL SECTION ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
    const scrollY = window.pageYOffset;

    sections.forEach((current) => {
        const sectionHeight = current.offsetHeight,
        sectionTop = current.offsetTop - 58,
        sectionId = current.getAttribute('id'),
        sectionClass = document.querySelector(
            '.nav-menu a[href*= ' + sectionId + ']'
        );

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            sectionClass.classList.add('active-link');
        }else{
            sectionClass.classList.remove('active-link');
        }
    });
};

window.addEventListener('scroll', scrollActive)

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav-link');

const linkAction = () => {
    const navMenu = document.getElementById('nav-menu')

    navMenu.classList.remove('show-menu')
};

navLink.forEach((n) => n.addEventListener('click',linkAction));

/*=============== CHANGE BACKGROUND HEADER ===============*/
const scrollHeader = () => {
    const header = document.getElementById('header');

    this.scrollY >= 20 
    ? header.classList.add('scroll-header') 
    : header.classList.remove('scroll-header')
};

window.addEventListener('scroll', scrollHeader)


/*=============== GSAP ===============*/
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".text-gradient").forEach((span) => {
    gsap.to(span,{
        backgroundSize: '100% 100%', 
        ease:'none',
        scrollTrigger: {
        trigger: span,
        start: 'top bottom',
        end: 'top center',
        scrub: true,
        }
    })
});


/*=============== DARK LIGHT THEME ===============*/
window.addEventListener('DOMContentLoaded', () =>{
    const toggleBtn = document.getElementById('theme-toggle');

    function applyTheme(theme) {
        if(theme === 'light') {
            document.body.classList.add('light-theme');
            toggleBtn.classList.remove('ri-sun-line');
            toggleBtn.classList.add('ri-moon-line');
        }else {
            document.body.classList.remove('light-theme');
            toggleBtn.classList.add('ri-sun-line');
            toggleBtn.classList.remove('ri-moon-line');
        }

        localStorage.setItem('theme', theme);
    }

    const savedTheme= localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    toggleBtn.addEventListener('click', () =>{
        const isLight = document.body.classList.contains('light-theme');
        applyTheme(isLight ? 'dark' : 'light');
    }) 
});

/*=============== MIXITUP FILTER PORTFOLIO ===============*/
var mixer = mixitup('.work-container', {
    selectors: {
        target: '.mix'
    },
    animation: {
        duration: 300
    }
});


// Active Work
const linkWork = document.querySelectorAll('.work-item');

function activeWork (){
    linkWork.forEach((a) => {
        a.classList.remove('active-work')
    })
    this.classList.add('active-work')
}

linkWork.forEach((a) => a.addEventListener('click', activeWork));



// contact.js
const form = document.getElementById("contact-form");
const message = document.getElementById("message");
const iframe = document.getElementById("hidden_iframe");

let waitingForResponse = false;

form.addEventListener("submit", (e) => {
    // simple client-side validation (optional but useful)
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const msg = document.getElementById("contact-message").value.trim();
    if (!name || !email || !msg) {
        e.preventDefault();
        message.textContent = "Please fill all fields.";
        setTimeout(() => message.textContent = "", 4000);
        return;
    }

    // allow normal submit to hidden iframe
    message.textContent = "Sending...";
    waitingForResponse = true;

    // fallback timeout in case iframe load doesn't fire quickly
    setTimeout(() => {
        if (waitingForResponse) {
            message.textContent = "Message sent (if you don't see it, check sheet or spam) ✅";
            form.reset();
            waitingForResponse = false;
            setTimeout(() => message.textContent = "", 5000);
        }
    }, 8000);
});

// When the hidden iframe loads, treat as success
iframe.addEventListener("load", () => {
    if (waitingForResponse) {
        message.textContent = "Message sent successfully ✅";
        form.reset();
        waitingForResponse = false;
        setTimeout(() => message.textContent = "", 5000);
    }
});

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 400,
});

sr.reveal(`.home-data`); 
sr.reveal(`.home-img-wrapper`, {delay: 500 });
sr.reveal(`.home-social`, {delay: 600 });
sr.reveal(`.services-card, .mix`, {interval: 100 });
sr.reveal(`.skills-developer, .resume-left, .contact-group`, {origin: 'left' });
sr.reveal(`.skills-designer, .resume-right, .contact-form`, {origin: 'right' });