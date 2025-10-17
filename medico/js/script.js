document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingForm');
    const popupOverlay = document.getElementById('popupOverlay');
    const closePopupBtn = document.querySelector('.close-popup-btn');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent the form from submitting and reloading the page

        // Display the popup message
        popupOverlay.style.display = 'flex';
        setTimeout(() => {
            popupOverlay.classList.add('active');
        }, 10); // Add a slight delay for the transition
    });

    closePopupBtn.addEventListener('click', () => {
        // Hide the popup message
        popupOverlay.classList.remove('active');
        setTimeout(() => {
            popupOverlay.style.display = 'none';
        }, 300); // Match this delay with the CSS transition duration
    });
});
/*testimonials*/
let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
    showSlides(slideIndex += n);
}

// Current slide controls
function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("slide");
    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        slides[i].classList.remove("active");
    }
    slides[slideIndex - 1].style.display = "block";
    slides[slideIndex - 1].classList.add("active");
}