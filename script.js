window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
});


// Обработка формы через Formspree + уведомление
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function (e) {
    // Formspree сам отправит форму, но мы покажем уведомление
    // (если нужно полностью AJAX — можно добавить fetch, но для простоты оставляем редирект Formspree)
});

// Проверяем, вернулись ли мы с thank you страницы Formspree
if (window.location.hash === '#thankyou') {
    formMessage.style.display = 'block';
    formMessage.style.color = '#28a745';
    formMessage.textContent = 'Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.';
    window.scrollTo(0, document.getElementById('feedback').offsetTop - 100);
    // Очищаем hash, чтобы не показывалось при перезагрузке
    history.replaceState(null, null, window.location.pathname);
}

// Если ошибка (Formspree вернёт с hash #error)
if (window.location.hash === '#error') {
    formMessage.style.display = 'block';
    formMessage.style.color = '#dc3545';
    formMessage.textContent = 'Ошибка отправки. Пожалуйста, попробуйте позже или напишите нам напрямую.';
    history.replaceState(null, null, window.location.pathname);
}



document.getElementById('contactForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    const formData = new FormData(this);
    try {


        const responce = await fetch('/submit-form', {
            method: 'POST',
            body: formData
        });
        if (responce.ok) {
            alert('спасибо ваша заявка отправлена');
            this.reset();
        } else {
            alert('произошла ошибка(статус: ' + responce.status + ')');
        }
    } catch (error) {
        alert('ошибка соединения с сервером')
    }
});


const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'all 0.6s ease-out';
    observer.observe(section);
});

// Создаем кнопку динамически
const backToTop = document.createElement('button');
backToTop.innerHTML = '↑';
backToTop.setAttribute('style', `
    position: fixed; bottom: 20px; right: 20px; width: 50px; height: 50px;
    background: #000; color: #fff; border: none; border-radius: 50%;
    cursor: pointer; display: none; z-index: 1000; font-size: 20px;
`);
document.body.appendChild(backToTop);

// Показываем/скрываем при скролле
window.addEventListener('scroll', () => {
    backToTop.style.display = window.scrollY > 500 ? 'block' : 'none';
});

// Плавный скролл вверх
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Плавный скролл при нажатии на пункты меню
document.querySelectorAll('.navbar-nav a.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        // Проверяем, что ссылка ведет на внутренний блок (начинается с #)
        const href = this.getAttribute('href');

        if (href.startsWith('#')) {
            e.preventDefault(); // Отменяем мгновенный скачок

            const targetId = href.substring(1); // Получаем id секции
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                // Вычисляем высоту навигационной панели, чтобы она не перекрывала заголовок
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - navbarHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth' // Тот самый эффект плавности
                });

                // (Бонус) Закрываем мобильное меню после клика
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        }
    });
});



// Создаем кнопку переключения темы
const navUl = document.querySelector('.navbar-nav');
const themeLi = document.createElement('li');
themeLi.className = 'nav-item';
themeLi.innerHTML = `<a class="nav-link" href="#" id="theme-toggle" style="cursor:pointer;">🌙</a>`;
navUl.appendChild(themeLi);

const themeBtn = document.getElementById('theme-toggle');

themeBtn.addEventListener('click', (e) => {
    e.preventDefault();

    // Переключаем класс на body
    document.body.classList.toggle('dark-mode');

    // Меняем текст и иконку на кнопке
    if (document.body.classList.contains('dark-mode')) {
        themeBtn.innerHTML = '☀️';
    } else {
        themeBtn.innerHTML = '🌙';
    }
});





const translations = {
    'ru': {
        'nav_home': 'Главная',
        'nav_catalog': 'Каталог',
        'nav_about': 'О нас',
        'nav_feedback': 'Связь',
        'nav_contacts': 'Контакты',
        'hero_title': 'Alpha Style',
        'hero_subtitle': 'Стильная мужская одежда премиум-класса',
        'hero_btn': 'Смотреть каталог',
        'cat_title': 'Популярные товары',
        'cat_item_1': 'Классический костюм',
        'cat_item_2': 'Белая рубашка Oxford',
        'cat_item_3': 'Кожаные оксфорды',
        'buy_btn': 'В корзину',
        'about_title': 'О магазине Alpha Style',
        'about_text': 'Мы более 10 лет помогаем мужчинам выглядеть стильно и уверенно.',
        'form-text': 'В нашем ассортименте только проверенные бренды и качественные материалы. Подбираем одежду под любой повод — от деловых встреч до повседневных выходов.',
        'form_title': 'Обратная связь',
        'form_name': 'Ваше имя *',
        'form_send': 'Отправить сообщение',
        'form-number': 'Телефон',
        'footer-adress': 'Адрес',
        'footer-adress1': 'г. Москва, ул. Тверская, 15',
        'footer-adress2': 'ТЦ «Центральный», 2 этаж',
        'lang_btn': '🌐 RU',
        'ab-us1': 'Оригинальная продукция',
        'ab-us2': 'Бесплатная доставка от 15 000 ₽',
        'ab-us3': 'Примерка перед покупкой',
        'ab-us4': 'Обмен и возврат 30 дней',
        'cont': 'Контакты',
        'work-time': 'Время работы'
    },
    'en': {
        'nav_home': 'Home',
        'nav_catalog': 'Catalog',
        'nav_about': 'About Us',
        'nav_feedback': 'Feedback',
        'nav_contacts': 'Contacts',
        'hero_title': 'Alpha Style',
        'hero_subtitle': 'Premium stylish menswear',
        'hero_btn': 'View Catalog',
        'cat_title': 'Popular Products',
        'cat_item_1': 'Classic Suit',
        'cat_item_2': 'White Oxford Shirt',
        'cat_item_3': 'Leather Oxfords',
        'buy_btn': 'Add to Cart',
        'about_title': 'About Alpha Style',
        'about_text': 'For over 10 years, we have been helping men look stylish and confident.',
        'form-text': 'Our selection includes only trusted brands and high-quality materials. We select clothing for any occasion—from business meetings to casual wear.',
        'form_title': 'Contact Us',
        'form_name': 'Your Name *',
        'form_send': 'Send Message',
        'form-number': 'Phone number',
        'footer-adress': 'Adress',
        'footer-adress1': 'c. Moscow st. Tverskaya, 15',
        'footer-adress2': 'SM «Центральный», 2 gate',
        'lang_btn': '🌐 EN',
        'ab-us1': 'Original product',
        'ab-us2': 'Free delivery about 15 000 ₽',
        'ab-us3': 'Try on before buying',
        'ab-us4': 'Exchange and return within 30 days',
        'cont': 'Contacts',
        'work-time': 'Work time'
    },
    'tk': {
        'nav_home': 'Baş sahypa',
        'nav_catalog': 'Katalog',
        'nav_about': 'Biz barada',
        'nav_feedback': 'Habarlaşmak',
        'nav_contacts': 'Kontaktlar',
        'hero_title': 'Alpha Style',
        'hero_subtitle': 'Premium derejeli stilli erkek eşikleri',
        'hero_btn': 'Katalogy görmek',
        'cat_title': 'Meşhur harytlar',
        'cat_item_1': 'Klasiki kostýum',
        'cat_item_2': 'Ak "Oxford" köýnegi',
        'cat_item_3': 'Gönüden "Oksford" aýakgaby',
        'buy_btn': 'Sebede goşmak',
        'about_title': '"Alpha Style" dükany barada',
        'about_text': 'Biz 10 ýyldan gowrak wagt bäri erkeklere stilli we ynamly görünmäge kömek edýäris.',
        'form-text': 'Bizde diňe barlanan brendler we ýokary hilli materiallar bar. Iş duşuşyklaryndan başlap gündelik çykyşlara çenli islendik waka üçin eşik saýlaýarys.',
        'form_title': 'Aragatnaşyk',
        'form_name': 'Siziň adyňyz *',
        'form_send': 'Habary ugratmak',
        'form-number': 'Telefon belgisi',
        'footer-adress': 'Salgy',
        'footer-adress1': 'Moskwa ş., Twerskaýa köç., 15',
        'footer-adress2': '«Sentralnyý» SM, 2-nji gat',
        'lang_btn': '🌐 TK',
        'ab-us1': 'Original önümler',
        'ab-us2': '15 000 ₽-dan başlap mugt eltip bermek',
        'ab-us3': 'Satyn almazdan ozal geýip görmek',
        'ab-us4': '30 günüň dowamynda çalyşmak we gaýtarmak',
        'cont': 'Kontaktlar',
        'work-time': 'Iş wagty'
    }
};


// 1. Сначала определяем массив доступных языков
const languages = ['ru', 'en', 'tk'];

// Создаем кнопку в меню
const navUl1 = document.querySelector('.navbar-nav');
const langLi = document.createElement('li');
langLi.className = 'nav-item';
// Начальный текст кнопки поставим временный, applyLanguage его обновит
langLi.innerHTML = `<a class="nav-link" href="#" id="lang-toggle" style="cursor:pointer;">🌐</a>`;
navUl1.appendChild(langLi);

const langBtn = document.getElementById('lang-toggle');
let currentLang = localStorage.getItem('site_lang') || 'ru';

function applyLanguage(lang) {
    // Проверка на существование перевода
    if (!translations[lang]) return;

    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Обновляем текст кнопки (например, "🌐 RU" или "🌐 EN")
    langBtn.textContent = translations[lang]['lang_btn'] || `🌐 ${lang.toUpperCase()}`;

    // Сохраняем выбор
    localStorage.setItem('site_lang', lang);
}

// Обработчик клика (циклическое переключение)
langBtn.addEventListener('click', (e) => {
    e.preventDefault();

    // Находим индекс текущего языка в массиве ['ru', 'en', 'tk']
    let currentIndex = languages.indexOf(currentLang);

    // Вычисляем индекс следующего языка (после 'tk' вернется к 'ru')
    let nextIndex = (currentIndex + 1) % languages.length;

    // Обновляем глобальную переменную и применяем язык
    currentLang = languages[nextIndex];
    applyLanguage(currentLang);
});

// Запуск при загрузке
document.addEventListener('DOMContentLoaded', () => applyLanguage(currentLang));

// Создаем полоску динамически
const progressBar = document.createElement('div');
Object.assign(progressBar.style, {
    position: 'fixed', top: '0', left: '0', height: '4px',
    background: 'linear-gradient(to right, #ffc107, #ff5722)',
    width: '0%', zIndex: '9999', transition: 'width 0.1s ease'
});
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + "%";
});


document.addEventListener("DOMContentLoaded", function () {
    // Элементы
    const skeletonContainer = document.getElementById('skeleton-container');
    const realContent = document.getElementById('real-content');

    // Задержка 2.5 секунды (поменяйте 2500 на другое число, чтобы изменить время)
    setTimeout(() => {
        // Скрываем скелеты
        skeletonContainer.style.display = 'none';

        // Показываем реальный контент и включаем анимацию появления (fade-in)
        realContent.classList.remove('content-hidden');
        realContent.style.display = 'flex'; // Восстанавливаем flex-свойство Bootstrap сетки

        // Добавляем плавность
        realContent.style.opacity = 0;
        realContent.style.transition = 'opacity 0.8s';
        // Небольшой таймаут, чтобы transition сработал
        requestAnimationFrame(() => {
            realContent.style.opacity = 1;
        });

    }, 2500);
});

