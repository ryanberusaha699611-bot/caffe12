// Fungsi untuk animasi reveal on scroll (diperbarui dari kode asli)
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", reveal);
document.querySelectorAll("section").forEach((section) => {
    section.classList.add("reveal");
});
reveal(); // Jalankan sekali saat load

// Hamburger menu untuk mobile - Fullscreen Overlay
const hamburger = document.getElementById('hamburger');
const mobileOverlay = document.getElementById('mobileOverlay');

hamburger.addEventListener('click', () => {
    mobileOverlay.classList.toggle('active');
    hamburger.classList.toggle('active'); // Animasi hamburger ke X
    
    // Lock scroll halaman belakang saat overlay aktif
    if (mobileOverlay.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
});

// Fungsi untuk menutup overlay (dipanggil dari link menu)
function closeOverlay() {
    mobileOverlay.classList.remove('active');
    hamburger.classList.remove('active');
    document.body.style.overflow = 'auto'; // Unlock scroll
}

// Tutup overlay saat klik di luar (opsional, untuk UX lebih baik)
mobileOverlay.addEventListener('click', (e) => {
    if (e.target === mobileOverlay) {
        closeOverlay();
    }
});


// Modal untuk detail menu
function openModal(title, desc, price, oldPrice, imgSrc) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalDesc').textContent = desc;
    document.getElementById('modalPrice').innerHTML = `${price} <del>${oldPrice}</del>`;
    document.getElementById('modalImg').src = imgSrc;
    document.getElementById('menuModal').style.display = 'block';
}
function closeModal() {
    document.getElementById('menuModal').style.display = 'none';
}
// Tutup modal saat klik di luar
window.onclick = function(event) {
    if (event.target == document.getElementById('menuModal')) {
        closeModal();
    }
};
// Countdown timer untuk promo (berakhir 20 Februari 2024, sesuaikan tahun jika perlu)
const countdownElement = document.getElementById('countdown');
function updateCountdown() {
    const targetDate = new Date('2024-02-20T23:59:59').getTime();
    const now = new Date().getTime();
    const distance = targetDate - now;
    if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        countdownElement.textContent = `Berakhir dalam: ${days}h ${hours}j ${minutes}m ${seconds}d`;
    } else {
        countdownElement.textContent = 'Promo telah berakhir!';
    }
}
setInterval(updateCountdown, 1000);
updateCountdown(); // Jalankan sekali

// Validasi form kontak
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (name === '' || email === '' || message === '') {
        formFeedback.textContent = 'Semua field harus diisi!';
        formFeedback.style.color = 'red';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
        formFeedback.textContent = 'Email tidak valid!';
        formFeedback.style.color = 'red';
    } else {
        formFeedback.textContent = 'Pesan berhasil dikirim!';
        formFeedback.style.color = 'green';
        contactForm.reset();
    }
});

// Efek parallax sederhana di hero (opsional, untuk kesan unik)
window.addEventListener('scroll', function() {
    const parallax = document.querySelector('.parallax-bg');
    let scrollPosition = window.pageYOffset;
    parallax.style.transform = `translateY(${scrollPosition * 0.5}px)`;
});
