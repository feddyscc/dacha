// Sticky Header
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('sticky');
    } else {
        nav.classList.remove('sticky');
    }
});

// Modal ochish/yopish
function openAuth() {
    document.getElementById('authOverlay').style.display = 'flex';
}
function closeAuth() {
    document.getElementById('authOverlay').style.display = 'none';
}

// LOGIN VA ICHKI SAHIFAGA O'TISH
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;

    if (email === "admin@mail.ru" && pass === "12345") {
        alert("Kirish muvaffaqiyatli! Admin panelga o'tilmoqda...");
        window.location.href = "dashboard.html"; // SHU YERDA O'TADI
    } else {
        alert("Email yoki parol xato! \nEmail: admin@mail.ru \nParol: 12345");
    }
});

// Scroll Reveal - Elementlar scroll qilganda chiqishi
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Bron qilish tugmalariga bog'lash
document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        alert("Bu dacha hozirda bo'sh! Ma'lumotlarni qoldirish uchun 'VXOD' orqali kiring yoki bizga qo'ng'iroq qiling.");
    });
});