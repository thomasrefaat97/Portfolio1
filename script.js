window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("loader-hide");

        setTimeout(() => {
            loader.remove();
        }, 900);

    }, 1000);
});




const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");
    navLinks.classList.toggle("active");
});





const reveals = document.querySelectorAll(".reveal");

function revealSections() {
    reveals.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight - 100) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);






const buttons = document.querySelectorAll(".downloadCv");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const link = document.createElement("a");
        link.href = "images/Mina Refaat - CV.pdf";
        link.download = "Mina-Refaat-CV.pdf";
        link.click();
    });
});;