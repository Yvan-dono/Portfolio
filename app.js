const sections = document.querySelectorAll('section'); 		// Sélectionner les sections
const linksNav = document.querySelectorAll('nav a');   		// Sélectionner les liens dans la navigation
const header  = document.querySelector('header');      		// Sélectionner le header
const btnHome = document.querySelector('.btn-home');		// Sélectionner le bouton 'home' pour revenir au début
const menuIcon = document.querySelector('#menu-burger');	// Sélectionner le menu icone pour afficher le menu
const nav = document.querySelector('.navigation');			// Sélectionner la navigation


const burgerActive = ()=> {
    menuIcon.classList.toggle('bx-x');
    nav.classList.toggle('active');
}


const scrollActive = () => {
    sections.forEach(section => {
        let top = window.scrollY;
        let offset = section.offsetTop - 150;
        let height = section.offsetHeight;
        let id = section.getAttribute('id');

        if(top >= offset && top < offset + height) {
            linksNav.forEach(links => {
                links.classList.remove('active');
                document.querySelector(`nav a[href*=${id}]`).classList.add('active');
            })
        }
    })
    header.classList.toggle('sticky', window.scrollY > 100);
    btnHome.classList.toggle('btnDisplay', window.scrollY > 150);
    menuIcon.classList.remove('bx-x');
    nav.classList.remove('active');
}

ScrollReveal({ 
    reset: true ,
    distance: '80px',
    duration: 2000,
    delay: 200

});



ScrollReveal().reveal('.home-content, .section-title', { origin: 'top' });
ScrollReveal().reveal('.home-img, .services-content, .portfolio-box, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });





// Animation du statut étudiant
const typed = new Typed('.statut', {
    strings: ['étudiant en Informatique Biomédicale'],
    typeSpeed: 100, // Vitesse de l'animation 
    backSpeed: 100, // Vitesse du retour
    backDelay: 1000, // Temps d'animation
    loop: true // Animation en boucle
  });

menuIcon.addEventListener('click', burgerActive )
window.addEventListener('scroll', scrollActive)


function sendMail() {
  var params = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
	phone: document.getElementById("phone").value,
	subject: document.getElementById("subject").value,
    message: document.getElementById("message").value,
  };

  const serviceID = "service_dsjca8m";
  const templateID = "template_nldiw6k";

    emailjs.send(serviceID, templateID, params)
    .then(res=>{
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
		document.getElementById("phone").value = "";
		document.getElementById("subject").value = "";
        document.getElementById("message").value = "";
		
        console.log(res);
        alert("Your message sent successfully!!")

    })
    .catch(err=>console.log(err));

}