console.log("Sustav pokrenut: Svjetski tjedan svemira stranica je učitana!");


const navLinks = document.querySelectorAll('nav a');
const navbarContent = document.getElementById('navbar-default');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        
        if (navbarContent.classList.contains('block')) {
            navbarContent.classList.add('hidden');
            navbarContent.classList.remove('block');
        }
    });
});


const logo = document.querySelector('nav span.text-2xl');
if(logo) {
    logo.addEventListener('click', () => {
        alert("Spremni za polijetanje! 🚀");
    });
}