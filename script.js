// Form alert
document.querySelector("#contactForm").addEventListener("submit", e => {
    e.preventDefault();
    alert("تم تسجيلك بنجاح! سنتواصل معك قريبًا.");
});

// Fade-in animation
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.2
};

const appearOnScroll = new IntersectionObserver((entries, observer)=>{
    entries.forEach(entry=>{
        if(!entry.isIntersecting) return;
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(f => appearOnScroll.observe(f));
