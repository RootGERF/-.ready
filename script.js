const burger = document.getElementById('burger');
const navMenu = document.getElementById('nav-menu');

burger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// 2. Анимация появления блоков при скролле
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// 3. Калькулятор расходов (1200 руб для 5-6 кл, 1500 руб для 7-11 кл)
const tabBtns = document.querySelectorAll('.tab-btn');
const slider = document.getElementById('lessons-slider');
const lessonsCountEl = document.getElementById('lessons-count');
const perLessonEl = document.getElementById('per-lesson-price');
const totalEl = document.getElementById('total-price');

let lessonPrice = 1500;

function getLessonWord(n) {
    if (n % 10 === 1 && n % 100 !== 11) return 'занятие';
    if ([2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)) return 'занятия';
    return 'занятий';
}

function updateCalculator() {
    const count = parseInt(slider.value);
    lessonsCountEl.textContent = `${count} ${getLessonWord(count)}`;

    const total = lessonPrice * count;

    perLessonEl.textContent = `${lessonPrice.toLocaleString('ru-RU')} ₽`;
    totalEl.textContent = `${total.toLocaleString('ru-RU')} ₽`;
}

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        lessonPrice = parseInt(btn.dataset.price);
        updateCalculator();
    });
});

slider.addEventListener('input', updateCalculator);
updateCalculator();

// 4. Аккордеон FAQ
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.parentElement;
        item.classList.toggle('open');
    });
});

// 5. Отправка формы
const form = document.getElementById('signup-form');
const statusText = document.getElementById('form-status');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const subject = document.getElementById('subject').value;

    statusText.textContent = `✓ Заявка принята! ${name}, Александр Вячеславович скоро свяжется с вами по предмету «${subject}».`;
    form.reset();
});

// 6. Модальное окно Политики конфиденциальности
const privacyModal = document.getElementById('privacy-modal');
const openBtns = [document.getElementById('open-privacy'), document.getElementById('footer-privacy-link')];
const closeBtns = [document.getElementById('close-privacy'), document.getElementById('accept-privacy')];

openBtns.forEach(btn => {
    if (btn) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            privacyModal.classList.add('active');
        });
    }
});

closeBtns.forEach(btn => {
    if (btn) {
        btn.addEventListener('click', () => {
            privacyModal.classList.remove('active');
        });
    }
});