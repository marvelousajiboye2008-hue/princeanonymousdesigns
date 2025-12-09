// Simple JavaScript for smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Simple form submission alert
// const contactForm = document.querySelector('.contact-form');
// if(contactForm) {
//     contactForm.addEventListener('submit', function(e) {
//         e.preventDefault();
//         alert('Thank you for your message! I will get back to you soon.');
//         this.reset();
//     });
// }

// Contact Form - Allow Netlify to handle submission
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function () {
        // Only show loading, don't prevent default
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        // Show loading state
        submitBtn.innerHTML = 'Sending...';
        submitBtn.disabled = true;

        // Auto-reset after 5 seconds (in case page doesn't redirect)
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 5000);

        // Let Netlify handle the actual submission
        // NO e.preventDefault() here!
    });
}




// function ima() {
//     window.h
// }





const line = document.querySelectorAll(".line");
const nav_links = document.querySelectorAll(".nav-links li ");

for (let i = 0; i < nav_links.length; i++) {
    nav_links[i].addEventListener("mouseover", ()=>{
        line[i].style.display = "block" 
    })

    nav_links[i].addEventListener("mouseleave", () => {
        line[i].style.display = "none"
    })
    
}