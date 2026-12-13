// ===== БАЗА ТОВАРОВ (с реальными изображениями) =====
const products = [
    {
        id: 1,
        name: "Chance Eau Tendre",
        brand: "Chanel",
        category: "women",
        volume: "100 мл, EDP",
        price: 12500,
        image: 'images/chance-eau-tendre.jpg',
        description: "Нежный цветочно-фруктовый аромат, воплощающий женственность и лёгкость.",
        notes: "Грейпфрут, жасмин, белый мускус"
    },
    {
        id: 2,
        name: "Bleu de Chanel",
        brand: "Chanel",
        category: "men",
        volume: "100 мл, EDT",
        price: 13800,
        image: 'images/bleu-de-chanel.jpg',
        description: "Древесно-ароматический парфюм для современного мужчины.",
        notes: "Цитрус, кедр, сандал"
    },
    {
        id: 3,
        name: "J'adore",
        brand: "Dior",
        category: "women",
        volume: "100 мл, EDP",
        price: 14200,
        image: 'images/jadore.jpg',
        description: "Легендарный цветочный аромат, сочетающий роскошь и элегантность.",
        notes: "Иланг-иланг, роза, жасмин"
    },
    {
        id: 4,
        name: "Sauvage",
        brand: "Dior",
        category: "men",
        volume: "100 мл, EDP",
        price: 13500,
        image: 'images/sauvage.jpg',
        description: "Мощный и благородный аромат, вдохновлён пустынными пейзажами.",
        notes: "Бергамот, амброксан, кедр"
    },
    {
        id: 5,
        name: "Bloom",
        brand: "Gucci",
        category: "women",
        volume: "100 мл, EDP",
        price: 11800,
        image: 'images/bloom.jpg',
        description: "Современный цветочный аромат с белым букетом туберозы и жасмина.",
        notes: "Тубероза, жасмин, рангун"
    },
    {
        id: 6,
        name: "Eros",
        brand: "Versace",
        category: "men",
        volume: "100 мл, EDT",
        price: 9800,
        image: 'images/eros.jpg',
        description: "Страстный и сильный аромат, названный в честь бога любви.",
        notes: "Мята, зелёное яблоко, ваниль"
    },
    {
        id: 7,
        name: "Acqua di Gio",
        brand: "Armani",
        category: "men",
        volume: "100 мл, EDT",
        price: 10500,
        image: 'images/acqua-di-gio.jpg',
        description: "Культовый морской аромат, вдохновлённый средиземноморским побережьем.",
        notes: "Бергамот, нероли, мускус"
    },
    {
        id: 8,
        name: "Candy",
        brand: "Prada",
        category: "women",
        volume: "80 мл, EDP",
        price: 11200,
        image: 'images/candy.jpg',
        description: "Игривый и соблазнительный аромат с карамельными нотами.",
        notes: "Карамель, мускус, бензоин"
    },
    {
        id: 9,
        name: "Oud Wood",
        brand: "Tom Ford",
        category: "unisex",
        volume: "50 мл, EDP",
        price: 24500,
        image: 'images/oud-wood.jpg',
        description: "Роскошный восточный аромат с редкими породами дерева.",
        notes: "Уд, сандал, ветивер"
    },
    {
        id: 10,
        name: "Black Opium",
        brand: "YSL",
        category: "women",
        volume: "90 мл, EDP",
        price: 12900,
        image: 'images/black-opium.jpg',
        description: "Аддиктивный восточно-пряный аромат с кофе и ванилью.",
        notes: "Кофе, ваниль, жасмин"
    },
    {
        id: 11,
        name: "Light Blue",
        brand: "D&G",
        category: "women",
        volume: "100 мл, EDT",
        price: 9500,
        image: 'images/light-blue.jpg',
        description: "Свежий средиземноморский аромат, напоминающий о лете у моря.",
        notes: "Сицилийский лимон, яблоко, кедр"
    },
    {
        id: 12,
        name: "Aventus",
        brand: "Creed",
        category: "men",
        volume: "100 мл, EDP",
        price: 32000,
        image: 'images/aventus.jpg',
        description: "Легендарный аромат успеха и силы.",
        notes: "Ананас, берёза, мускус"
    }
];

// ============================================================
// ФУНКЦИИ-ХЕЛПЕРЫ (обязательно должны быть в начале файла)
// ============================================================

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem('aromahouse_users') || '[]');
    } catch (e) {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem('aromahouse_users', JSON.stringify(users));
}

function getOrders() {
    try {
        return JSON.parse(localStorage.getItem('aromahouse_orders') || '[]');
    } catch (e) {
        return [];
    }
}

function saveOrders(orders) {
    localStorage.setItem('aromahouse_orders', JSON.stringify(orders));
}

function getCurrentUser() {
    const email = localStorage.getItem('aromahouse_current_user');
    if (!email) return null;
    return getUsers().find(u => u.email === email) || null;
}

function setCurrentUser(email) {
    if (email) {
        localStorage.setItem('aromahouse_current_user', email);
    } else {
        localStorage.removeItem('aromahouse_current_user');
    }
    if (typeof renderAuthBlock === 'function') renderAuthBlock();
}

// ===== КОРЗИНА =====
let cart = JSON.parse(localStorage.getItem('aromahouse_cart') || '[]');

function saveCart() {
    localStorage.setItem('aromahouse_cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('#cartCount').forEach(el => el.textContent = count);
    updateMobileCartCount();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ id: productId, qty: 1 });
    }
    saveCart();
    showNotification(`«${product.name}» добавлен в корзину`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
}

function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        renderCart();
    }
}

// ===== УВЕДОМЛЕНИЯ =====
function showNotification(text) {
    const notif = document.createElement('div');
    notif.textContent = text;
    notif.style.cssText = `
        position: fixed; top: 100px; right: 20px;
        background: #8b6f47; color: white;
        padding: 16px 24px; border-radius: 4px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 2000; animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notif);
    setTimeout(() => {
        notif.style.opacity = '0';
        notif.style.transition = 'opacity 0.3s';
        setTimeout(() => notif.remove(), 300);
    }, 2500);
}

// ===== РЕНДЕР ТОВАРОВ (с реальными изображениями) =====
function renderProductCard(product) {
    return `
        <div class="product-card" onclick="location.href='product.html?id=${product.id}'">
            <div class="product-card__image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-card__body">
                <div class="product-card__brand">${product.brand}</div>
                <h3 class="product-card__name">${product.name}</h3>
                <div class="product-card__volume">${product.volume}</div>
                <div class="product-card__footer">
                    <div class="product-card__price">${product.price.toLocaleString('ru')} ₽</div>
                    <button class="product-card__btn" onclick="event.stopPropagation(); addToCart(${product.id})">В корзину</button>
                </div>
            </div>
        </div>
    `;
}

function renderProducts(containerId, productsList) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (productsList.length === 0) {
        container.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#666;padding:40px;">Товары не найдены</p>';
        return;
    }
    container.innerHTML = productsList.map(renderProductCard).join('');
}

// ===== АВТОРИЗАЦИЯ =====

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem('aromahouse_users') || '[]');
    } catch (e) {
        console.error('Ошибка чтения пользователей:', e);
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem('aromahouse_users', JSON.stringify(users));
}

function getCurrentUser() {
    const email = localStorage.getItem('aromahouse_current_user');
    if (!email) return null;
    return getUsers().find(u => u.email === email) || null;
}

function setCurrentUser(email) {
    if (email) {
        localStorage.setItem('aromahouse_current_user', email);
    } else {
        localStorage.removeItem('aromahouse_current_user');
    }
    renderAuthBlock();
}

// Открытие модального окна
function openAuthModal() {
    const modal = document.getElementById('authModal');
    if (!modal) {
        console.error('❌ Модальное окно #authModal не найдено в HTML!');
        alert('Ошибка: модальное окно не найдено. Проверьте HTML.');
        return;
    }
    modal.classList.add('modal--open');
    document.body.style.overflow = 'hidden'; // блокируем прокрутку
    showLoginForm();
    console.log('✅ Модальное окно открыто');
}

// Закрытие модального окна
function closeAuthModal() {
    const modal = document.getElementById('authModal');
    if (modal) {
        modal.classList.remove('modal--open');
        document.body.style.overflow = '';
    }
    clearAuthErrors();
}

// Переключение на форму входа
function showLoginForm(e) {
    if (e) e.preventDefault();
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    if (loginForm) loginForm.classList.remove('auth-form--hidden');
    if (registerForm) registerForm.classList.add('auth-form--hidden');
    clearAuthErrors();
}

// Переключение на форму регистрации
function showRegisterForm(e) {
    if (e) e.preventDefault();
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    if (loginForm) loginForm.classList.add('auth-form--hidden');
    if (registerForm) registerForm.classList.remove('auth-form--hidden');
    clearAuthErrors();
}

function clearAuthErrors() {
    const le = document.getElementById('loginError');
    const re = document.getElementById('registerError');
    if (le) le.textContent = '';
    if (re) re.textContent = '';
}

// РЕГИСТРАЦИЯ
function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value.trim();
    const surname = document.getElementById('registerSurname').value.trim();
    const email = document.getElementById('registerEmail').value.trim().toLowerCase();
    const phone = document.getElementById('registerPhone').value.trim();
    const password = document.getElementById('registerPassword').value;
    const errorEl = document.getElementById('registerError');

    if (!name || !surname || !email || !password) {
        if (errorEl) errorEl.textContent = 'Заполните все обязательные поля';
        return;
    }
    if (password.length < 6) {
        if (errorEl) errorEl.textContent = 'Пароль не менее 6 символов';
        return;
    }

    const users = getUsers();
    if (users.find(u => u.email === email)) {
        if (errorEl) errorEl.textContent = 'Email уже зарегистрирован';
        return;
    }

    users.push({
        name,
        surname,
        email,
        phone,
        password,
        createdAt: new Date().toISOString(),
        orders: []
    });
    saveUsers(users);
    setCurrentUser(email);
    closeAuthModal();
    showNotification(`Добро пожаловать, ${name}! 🎉`);
}

// ВХОД
function handleLogin(e) {
    e.preventDefault();
    console.log('🔐 Попытка входа...');

    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const errorEl = document.getElementById('loginError');

    if (!email || !password) {
        if (errorEl) errorEl.textContent = 'Заполните все поля';
        return;
    }

    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        if (errorEl) errorEl.textContent = 'Неверный email или пароль';
        console.log('❌ Неверные данные. Зарегистрированные email:', users.map(u => u.email));
        return;
    }

    setCurrentUser(email);
    closeAuthModal();
    showNotification(`С возвращением, ${user.name}! 👋`);
    console.log('✅ Вход успешен:', email);

    if (window.location.pathname.includes('checkout.html')) initCheckout();
    if (window.location.pathname.includes('account.html')) initAccount();
}

// ВЫХОД
function logout() {
    setCurrentUser(null);
    showNotification('Вы вышли из аккаунта');
    if (window.location.pathname.includes('account.html')) {
        location.href = 'index.html';
    }
}

// Отрисовка блока авторизации в шапке
function renderAuthBlock() {
    const block = document.getElementById('authBlock');
    if (!block) {
        console.warn('⚠️ Блок #authBlock не найден в шапке');
        return;
    }
    const user = getCurrentUser();

    if (user) {
        const initial = user.name.charAt(0).toUpperCase();
        block.innerHTML = `
            <div class="user-menu">
                <button class="user-btn" onclick="toggleUserMenu()">
                    <span class="user-avatar">${initial}</span>
                    <span>${user.name.split(' ')[0]}</span>
                </button>
                <div class="user-dropdown" id="userDropdown">
                    <a href="account.html">👤 Личный кабинет</a>
                    <a href="account.html?tab=orders">📦 Мои заказы</a>
                    <button onclick="logout()">🚪 Выйти</button>
                </div>
            </div>
        `;
    } else {
        block.innerHTML = `
            <button class="auth-btn" onclick="openAuthModal()">Войти</button>
        `;
    }
}

function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) dropdown.classList.toggle('user-dropdown--open');
}

// Инициализация обработчиков форм авторизации
function initAuthForms() {
    console.log('🔧 Инициализация форм авторизации...');

    // Форма входа
    const loginFormEl = document.getElementById('loginFormElement');
    if (loginFormEl) {
        loginFormEl.addEventListener('submit', handleLogin);
        console.log('✅ Обработчик входа подключён');
    } else {
        console.warn('⚠️ Форма входа #loginFormElement не найдена');
    }

    // Форма регистрации
    const registerFormEl = document.getElementById('registerFormElement');
    if (registerFormEl) {
        registerFormEl.addEventListener('submit', handleRegister);
        console.log('✅ Обработчик регистрации подключён');
    } else {
        console.warn('⚠️ Форма регистрации #registerFormElement не найдена');
    }

    // Кнопки переключения форм
    const showRegisterBtn = document.getElementById('showRegisterBtn');
    if (showRegisterBtn) {
        showRegisterBtn.addEventListener('click', showRegisterForm);
    }

    const showLoginBtn = document.getElementById('showLoginBtn');
    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', showLoginForm);
    }

    // Закрытие по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAuthModal();
    });
}

// ===== ЛИЧНЫЙ КАБИНЕТ =====
function initAccount() {
    const container = document.getElementById('accountContent');
    if (!container) return;

    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state__icon">🔒</div>
                <h2>Войдите в аккаунт</h2>
                <p>Чтобы просмотреть личный кабинет, необходимо авторизоваться</p>
                <br>
                <button class="btn btn--primary" onclick="openAuthModal()">Войти</button>
            </div>
        `;
        return;
    }

    const tab = new URLSearchParams(window.location.search).get('tab') || 'profile';
    const userOrders = getOrders().filter(o => o.userEmail === user.email).reverse();
    
    // Показываем имя и фамилию
    const displayName = user.surname ? `${user.name} ${user.surname}` : user.name;
    const initial = user.name.charAt(0).toUpperCase();

    const contentHtml = tab === 'orders' ? renderOrdersTab(userOrders) : renderProfileTab(user);

    container.innerHTML = `
        <div class="account__grid">
            <aside class="account__sidebar">
                <div class="account__user">
                    <div class="account__avatar">${initial}</div>
                    <div class="account__name">${displayName}</div>
                    <div class="account__email">${user.email}</div>
                </div>
                <ul class="account__menu">
                    <li><button onclick="location.href='account.html'" ${tab === 'profile' ? 'style="background:#f5f5f5;color:#8b6f47;font-weight:600;"' : ''}>👤 Мои данные</button></li>
                    <li><button onclick="location.href='account.html?tab=orders'" ${tab === 'orders' ? 'style="background:#f5f5f5;color:#8b6f47;font-weight:600;"' : ''}>📦 Мои заказы (${userOrders.length})</button></li>
                    <li><button onclick="logout()">🚪 Выйти</button></li>
                </ul>
            </aside>
            <div class="account__content">
                ${contentHtml}
            </div>
        </div>
    `;
}

function renderProfileTab(user) {
    const regDate = new Date(user.createdAt).toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    return `
        <h2>Мои данные</h2>
        
        <div class="profile-edit-form">
            <div class="profile-edit-form__row">
                <div class="form-group">
                    <label>Имя</label>
                    <input type="text" id="editName" value="${user.name || ''}">
                </div>
                <div class="form-group">
                    <label>Фамилия</label>
                    <input type="text" id="editSurname" value="${user.surname || ''}">
                </div>
            </div>
            
            <div class="form-group">
                <label>Email</label>
                <input type="email" id="editEmail" value="${user.email || ''}" readonly>
                <small class="form-hint">Email нельзя изменить</small>
            </div>
            
            <div class="form-group">
                <label>Телефон</label>
                <input type="tel" id="editPhone" value="${user.phone || ''}" placeholder="+7 (___) ___-__-__">
            </div>
            
            <div class="form-group">
                <label>Пароль</label>
                <div class="password-field">
                    <input type="password" id="editPassword" value="${user.password || ''}">
                    <button type="button" class="password-toggle" onclick="togglePasswordVisibility()">
                        👁️
                    </button>
                </div>
                <small class="form-hint">Минимум 6 символов</small>
            </div>
            
            <div class="profile-edit-form__actions">
                <button type="button" class="btn btn--primary" onclick="saveProfile()">
                    💾 Сохранить изменения
                </button>
            </div>
        </div>

        <div class="profile-info-block">
            <h3>Информация об аккаунте</h3>
            <div class="profile-info-row">
                <span>📅 Дата регистрации:</span>
                <span>${regDate}</span>
            </div>
            <div class="profile-info-row">
                <span>📦 Всего заказов:</span>
                <span>${getOrders().filter(o => o.userEmail === user.email).length}</span>
            </div>
        </div>
    `;
}

// Показать/скрыть пароль
function togglePasswordVisibility() {
    const passwordInput = document.getElementById('editPassword');
    const toggleBtn = document.querySelector('.password-toggle');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleBtn.textContent = '👁️';
    }
}

// Сохранить изменения профиля
function saveProfile() {
    const name = document.getElementById('editName').value.trim();
    const surname = document.getElementById('editSurname').value.trim();
    const phone = document.getElementById('editPhone').value.trim();
    const password = document.getElementById('editPassword').value;

    if (!name || !surname) {
        alert('Имя и фамилия обязательны');
        return;
    }

    if (password.length < 6) {
        alert('Пароль должен быть не менее 6 символов');
        return;
    }

    const user = getCurrentUser();
    if (!user) {
        alert('Пользователь не найден');
        return;
    }

    const users = getUsers();
    const userIndex = users.findIndex(u => u.email === user.email);
    
    if (userIndex === -1) {
        alert('Ошибка: пользователь не найден в базе');
        return;
    }

    // Обновляем данные
    users[userIndex].name = name;
    users[userIndex].surname = surname;
    users[userIndex].phone = phone;
    users[userIndex].password = password;

    saveUsers(users);
    setCurrentUser(user.email); // Обновляем текущую сессию
    
    showNotification('Профиль обновлён! ✅');
    
    // Перерисовываем страницу
    setTimeout(() => initAccount(), 500);
}

function renderOrdersTab(orders) {
    if (orders.length === 0) {
        return `
            <h2>Мои заказы</h2>
            <div class="empty-state">
                <div class="empty-state__icon">📦</div>
                <h3>У вас пока нет заказов</h3>
                <p>Самое время выбрать свой идеальный аромат!</p>
                <br>
                <a href="catalog.html" class="btn btn--primary">Перейти в каталог</a>
            </div>
        `;
    }

    const ordersHtml = orders.map(order => {
        const itemsHtml = order.items.map(item => `
            <div class="order-card__item">
                <span>${item.name} × ${item.qty}</span>
                <span>${(item.price * item.qty).toLocaleString('ru')} ₽</span>
            </div>
        `).join('');

        const statusClass = order.status === 'delivered' ? 'status--delivered' :
                           order.status === 'processing' ? 'status--processing' : 'status--new';
        const statusText = order.status === 'delivered' ? 'Доставлен' :
                          order.status === 'processing' ? 'В обработке' : 'Новый';

        return `
            <div class="order-card">
                <div class="order-card__header">
                    <div>
                        <div class="order-card__number">Заказ ${order.number}</div>
                        <div class="order-card__date">${new Date(order.createdAt).toLocaleString('ru-RU')}</div>
                    </div>
                    <span class="order-card__status ${statusClass}">${statusText}</span>
                </div>
                <div class="order-card__items">${itemsHtml}</div>
                <div class="order-card__total">
                    <span>Итого:</span>
                    <span>${order.total.toLocaleString('ru')} ₽</span>
                </div>
            </div>
        `;
    }).join('');

    return `
        <h2>Мои заказы</h2>
        <div class="orders-list">${ordersHtml}</div>
    `;
}

// ===== ОФОРМЛЕНИЕ ЗАКАЗА =====
function initCheckout() {
    const container = document.getElementById('checkoutContent');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state__icon">🛒</div>
                <h2>Корзина пуста</h2>
                <p>Добавьте товары, чтобы оформить заказ</p>
                <br>
                <a href="catalog.html" class="btn btn--primary">Перейти в каталог</a>
            </div>
        `;
        return;
    }

    const user = getCurrentUser();
    const itemsHtml = cart.map(item => {
        const p = products.find(pr => pr.id === item.id);
        if (!p) return '';
        return `
            <div class="checkout__item">
                <span class="checkout__item-name">${p.name}</span>
                <span class="checkout__item-qty">× ${item.qty}</span>
                <span>${(p.price * item.qty).toLocaleString('ru')} ₽</span>
            </div>
        `;
    }).join('');

    const subtotal = cart.reduce((sum, item) => {
        const p = products.find(pr => pr.id === item.id);
        return sum + (p ? p.price * item.qty : 0);
    }, 0);

    container.innerHTML = `
        <form class="checkout__layout" onsubmit="submitOrder(event)">
            <div class="checkout__form">
                <div class="checkout__section">
                    <h3>1. Контактные данные</h3>
                    <div class="checkout__row">
                        <div class="form-group">
                            <label>Имя *</label>
                            <input type="text" id="checkoutName" required value="${user ? user.name : ''}">
                        </div>
                        <div class="form-group">
                            <label>Фамилия *</label>
                            <input type="text" id="checkoutSurname" required>
                        </div>
                    </div>
                    <div class="checkout__row">
                        <div class="form-group">
                            <label>Email *</label>
                            <input type="email" id="checkoutEmail" required value="${user ? user.email : ''}">
                        </div>
                        <div class="form-group">
                            <label>Телефон *</label>
                            <input type="tel" id="checkoutPhone" required placeholder="+7 (999) 123-45-67" value="${user && user.phone ? user.phone : ''}">
                        </div>
                    </div>
                </div>

                <div class="checkout__section">
                    <h3>2. Способ доставки</h3>
                    <div class="radio-group">
                        <label class="radio-option">
                            <input type="radio" name="delivery" value="courier" checked onchange="updateCheckoutSummary()">
                            <div class="radio-option__info">
                                <div class="radio-option__title">Курьерская доставка</div>
                                <div class="radio-option__desc">1-3 дня по вашему адресу</div>
                            </div>
                            <div class="radio-option__price">Бесплатно</div>
                        </label>
                        <label class="radio-option">
                            <input type="radio" name="delivery" value="pickup" onchange="updateCheckoutSummary()">
                            <div class="radio-option__info">
                                <div class="radio-option__title">Самовывоз</div>
                                <div class="radio-option__desc">г. Москва, ул. Парфюмерная, 1</div>
                            </div>
                            <div class="radio-option__price">Бесплатно</div>
                        </label>
                        <label class="radio-option">
                            <input type="radio" name="delivery" value="express" onchange="updateCheckoutSummary()">
                            <div class="radio-option__info">
                                <div class="radio-option__title">Экспресс-доставка</div>
                                <div class="radio-option__desc">В течение дня по Москве</div>
                            </div>
                            <div class="radio-option__price">500 ₽</div>
                        </label>
                    </div>
                </div>

                <div class="checkout__section" id="addressSection">
                    <h3>3. Адрес доставки</h3>
                    <div class="form-group">
                        <label>Город *</label>
                        <input type="text" id="checkoutCity" required value="Москва">
                    </div>
                    <div class="form-group">
                        <label>Улица, дом, квартира *</label>
                        <input type="text" id="checkoutAddress" required>
                    </div>
                    <div class="form-group">
                        <label>Комментарий к заказу</label>
                        <textarea id="checkoutComment" rows="3" placeholder="Код домофона, этаж, пожелания..."></textarea>
                    </div>
                </div>

                <div class="checkout__section">
                    <h3>4. Способ оплаты</h3>
                    <div class="radio-group">
                        <label class="radio-option">
                            <input type="radio" name="payment" value="card" checked>
                            <div class="radio-option__info">
                                <div class="radio-option__title">💳 Банковская карта</div>
                                <div class="radio-option__desc">Visa, MasterCard, МИР</div>
                            </div>
                        </label>
                        <label class="radio-option">
                            <input type="radio" name="payment" value="cash">
                            <div class="radio-option__info">
                                <div class="radio-option__title">💵 Наличными</div>
                                <div class="radio-option__desc">При получении заказа</div>
                            </div>
                        </label>
                        <label class="radio-option">
                            <input type="radio" name="payment" value="online">
                            <div class="radio-option__info">
                                <div class="radio-option__title">🌐 Онлайн-перевод</div>
                                <div class="radio-option__desc">СБП, ЮMoney</div>
                            </div>
                        </label>
                    </div>
                </div>

                <button type="submit" class="btn btn--primary btn--full" style="padding:18px;font-size:15px;">
                    Подтвердить заказ
                </button>
            </div>

            <div class="checkout__summary">
                <h3>Ваш заказ</h3>
                <div class="checkout__items">${itemsHtml}</div>
                <div class="checkout__totals">
                    <div class="checkout__total-row">
                        <span>Товары (${cart.reduce((s, i) => s + i.qty, 0)} шт.):</span>
                        <span id="checkoutSubtotal">${subtotal.toLocaleString('ru')} ₽</span>
                    </div>
                    <div class="checkout__total-row">
                        <span>Доставка:</span>
                        <span id="checkoutDelivery">Бесплатно</span>
                    </div>
                    <div class="checkout__total-final">
                        <span>Итого:</span>
                        <span id="checkoutTotal">${subtotal.toLocaleString('ru')} ₽</span>
                    </div>
                </div>
            </div>
        </form>
    `;
}

function updateCheckoutSummary() {
    const deliveryType = document.querySelector('input[name="delivery"]:checked').value;
    const subtotal = cart.reduce((sum, item) => {
        const p = products.find(pr => pr.id === item.id);
        return sum + (p ? p.price * item.qty : 0);
    }, 0);

    let deliveryPrice = 0;
    let deliveryText = 'Бесплатно';
    if (deliveryType === 'express') {
        deliveryPrice = 500;
        deliveryText = '500 ₽';
    }

    const addressSection = document.getElementById('addressSection');
    if (addressSection) {
        addressSection.style.display = deliveryType === 'pickup' ? 'none' : 'block';
        const addrInput = document.getElementById('checkoutAddress');
        if (addrInput) addrInput.required = deliveryType !== 'pickup';
    }

    document.getElementById('checkoutDelivery').textContent = deliveryText;
    document.getElementById('checkoutTotal').textContent = (subtotal + deliveryPrice).toLocaleString('ru') + ' ₽';
}

// ===== ПЕРЕХОД К ПОДТВЕРЖДЕНИЮ =====
function submitOrder(e) {
    if (e) e.preventDefault();

    const deliveryRadio = document.querySelector('input[name="delivery"]:checked');
    const paymentRadio = document.querySelector('input[name="payment"]:checked');

    if (!deliveryRadio || !paymentRadio) {
        console.error('Форма оформления не найдена');
        alert('Ошибка: форма оформления не загружена.');
        location.href = 'cart.html';
        return;
    }

    const user = getCurrentUser();
    if (!user) {
        if (confirm('Войти в аккаунт?')) openAuthModal();
        return;
    }

    if (cart.length === 0) {
        alert('Корзина пуста');
        location.href = 'catalog.html';
        return;
    }

    const nameEl = document.getElementById('checkoutName');
    const surnameEl = document.getElementById('checkoutSurname');
    const emailEl = document.getElementById('checkoutEmail');
    const phoneEl = document.getElementById('checkoutPhone');

    if (!nameEl || !surnameEl || !emailEl || !phoneEl) {
        alert('Ошибка формы. Обновите страницу.');
        return;
    }

    if (!nameEl.value.trim() || !surnameEl.value.trim() || !emailEl.value.trim() || !phoneEl.value.trim()) {
        alert('Заполните все обязательные поля');
        return;
    }

    const orderData = {
        customer: {
            name: nameEl.value.trim(),
            surname: surnameEl.value.trim(),
            email: emailEl.value.trim(),
            phone: phoneEl.value.trim(),
            city: document.getElementById('checkoutCity')?.value?.trim() || '',
            address: document.getElementById('checkoutAddress')?.value?.trim() || '',
            comment: document.getElementById('checkoutComment')?.value?.trim() || ''
        },
        delivery: deliveryRadio.value,
        payment: paymentRadio.value,
        items: cart.map(item => {
            const p = products.find(pr => pr.id === item.id);
            return {
                id: p.id,
                name: p.name,
                brand: p.brand,
                price: p.price,
                qty: item.qty,
                image: p.image
            };
        }),
        createdAt: new Date().toISOString()
    };

    sessionStorage.setItem('aromahouse_pending_order', JSON.stringify(orderData));
    location.href = 'confirm-order.html';
}

// ===== СТРАНИЦА ПОДТВЕРЖДЕНИЯ =====
function initConfirmOrder() {
    const container = document.getElementById('confirmContent');
    if (!container) return;

    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = '<div class="empty-state"><h2>Необходима авторизация</h2><button class="btn btn--primary" onclick="openAuthModal()">Войти</button></div>';
        return;
    }

    const orderDataStr = sessionStorage.getItem('aromahouse_pending_order');
    if (!orderDataStr) {
        container.innerHTML = '<div class="empty-state"><h2>Нет данных для подтверждения</h2><a href="checkout.html" class="btn btn--primary">К оформлению</a></div>';
        return;
    }

    const orderData = JSON.parse(orderDataStr);
    const subtotal = orderData.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryPrice = orderData.delivery === 'express' ? 500 : 0;
    const total = subtotal + deliveryPrice;

    const deliveryTexts = { courier: '🚚 Курьерская доставка', pickup: '🏪 Самовывоз', express: '⚡ Экспресс-доставка' };
    const paymentTexts = { card: '💳 Банковская карта', cash: '💵 Наличными', online: '🌐 Онлайн-перевод' };

    const itemsHtml = orderData.items.map(item => `
        <div class="confirm-item">
            <div class="confirm-item__image"><img src="${item.image}" alt="${item.name}"></div>
            <div class="confirm-item__info">
                <div class="confirm-item__brand">${item.brand}</div>
                <div class="confirm-item__name">${item.name}</div>
                <div class="confirm-item__qty">Количество: ${item.qty} шт.</div>
            </div>
            <div class="confirm-item__price">${(item.price * item.qty).toLocaleString('ru')} ₽</div>
        </div>
    `).join('');

    const addressBlock = orderData.delivery !== 'pickup'
        ? `<div class="confirm-block"><div class="confirm-block__title">📍 Адрес доставки</div><div class="confirm-block__value">${orderData.customer.city}, ${orderData.customer.address}</div></div>`
        : `<div class="confirm-block"><div class="confirm-block__title">📍 Пункт самовывоза</div><div class="confirm-block__value">г. Москва, ул. Парфюмерная, 1</div></div>`;

    container.innerHTML = `
        <div class="confirm-layout">
            <div class="confirm-details">
                <div class="confirm-section">
                    <h2 class="confirm-section__title">Контактные данные</h2>
                    <div class="confirm-block">
                        <div class="confirm-block__title">👤 Получатель</div>
                        <div class="confirm-block__value">${orderData.customer.name} ${orderData.customer.surname}</div>
                    </div>
                    <div class="confirm-block confirm-block--row">
                        <div>
                            <div class="confirm-block__title">✉️ Email</div>
                            <div class="confirm-block__value">${orderData.customer.email}</div>
                        </div>
                        <div>
                            <div class="confirm-block__title">📞 Телефон</div>
                            <div class="confirm-block__value">${orderData.customer.phone}</div>
                        </div>
                    </div>
                </div>
                <div class="confirm-section">
                    <h2 class="confirm-section__title">Состав заказа</h2>
                    <div class="confirm-items">${itemsHtml}</div>
                </div>
                <div class="confirm-section">
                    <h2 class="confirm-section__title">Доставка и оплата</h2>
                    <div class="confirm-block confirm-block--row">
                        <div><div class="confirm-block__title">${deliveryTexts[orderData.delivery]}</div></div>
                        <div><div class="confirm-block__title">${paymentTexts[orderData.payment]}</div></div>
                    </div>
                    ${addressBlock}
                </div>
            </div>
            <aside class="confirm-summary">
                <h3 class="confirm-summary__title">Итого по заказу</h3>
                <div class="confirm-summary__row">
                    <span>Товары (${orderData.items.reduce((s, i) => s + i.qty, 0)} шт.):</span>
                    <span>${subtotal.toLocaleString('ru')} ₽</span>
                </div>
                <div class="confirm-summary__row">
                    <span>Доставка:</span>
                    <span>${deliveryPrice === 0 ? 'Бесплатно' : deliveryPrice + ' ₽'}</span>
                </div>
                <div class="confirm-summary__total">
                    <span>К оплате:</span>
                    <span>${total.toLocaleString('ru')} ₽</span>
                </div>
                <button class="btn btn--primary btn--full" onclick="finalizeOrder()">✓ Подтвердить заказ</button>
                <button class="btn btn--outline btn--full" onclick="backToCheckout()" style="margin-top:10px;">← Вернуться</button>
            </aside>
        </div>
    `;
}

// ===== ПЕРЕМЕННЫЕ ДЛЯ МОДАЛКИ ПОДТВЕРЖДЕНИЯ =====
let confirmModalTimer = null;
let confirmCountdownTimer = null;
let currentOrderNumber = null;

// ===== ФИНАЛЬНОЕ ПОДТВЕРЖДЕНИЕ ЗАКАЗА (САМОДОСТАТОЧНАЯ ВЕРСИЯ) =====
window.finalizeOrder = function() {
    console.log('🔔 finalizeOrder вызвана');

    // 1. Проверяем данные заказа
    const orderDataStr = sessionStorage.getItem('aromahouse_pending_order');
    if (!orderDataStr) {
        alert('Данные заказа не найдены. Вернитесь к оформлению.');
        location.href = 'checkout.html';
        return;
    }

    let orderData;
    try {
        orderData = JSON.parse(orderDataStr);
    } catch (e) {
        console.error('Ошибка парсинга:', e);
        alert('Ошибка данных заказа');
        return;
    }

    // 2. Проверяем авторизацию
    const user = getCurrentUser();
    if (!user) {
        alert('Необходимо войти в аккаунт');
        openAuthModal();
        return;
    }

    console.log('✅ Пользователь:', user.email);

    // 3. Считаем суммы
    const subtotal = orderData.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryPrice = orderData.delivery === 'express' ? 500 : 0;
    const total = subtotal + deliveryPrice;

    // 4. Генерируем номер заказа ПРЯМО ЗДЕСЬ (без внешней функции)
    const orderNumber = 'AH-' + Math.floor(100000 + Math.random() * 900000);
    console.log('🔢 Номер заказа:', orderNumber);

    // 5. Создаём объект заказа
    const order = {
        number: orderNumber,
        userEmail: user.email,
        createdAt: orderData.createdAt,
        status: 'new',
        customer: orderData.customer,
        delivery: orderData.delivery,
        payment: orderData.payment,
        items: orderData.items,
        subtotal: subtotal,
        deliveryPrice: deliveryPrice,
        total: total
    };

    // 6. Сохраняем заказ
    try {
        const orders = JSON.parse(localStorage.getItem('aromahouse_orders') || '[]');
        orders.push(order);
        localStorage.setItem('aromahouse_orders', JSON.stringify(orders));
        console.log('✅ Заказ сохранён. Всего заказов:', orders.length);
    } catch (e) {
        console.error('Ошибка сохранения:', e);
        alert('Не удалось сохранить заказ');
        return;
    }

    // 7. Очищаем корзину и временные данные
    cart = [];
    localStorage.setItem('aromahouse_cart', '[]');
    sessionStorage.removeItem('aromahouse_pending_order');
    localStorage.setItem('aromahouse_last_order', orderNumber);
    updateCartCount();

    console.log('✅ Корзина очищена');

    // 8. Показываем уведомление и переходим в каталог
    alert('✅ Заказ ' + orderNumber + ' подтверждён!\n\nСпасибо за покупку в AromaHouse 🌸\n\nВы будете перенаправлены в каталог.');
    location.href = 'catalog.html';
};

// ===== ПОКАЗАТЬ МОДАЛКУ ПОДТВЕРЖДЕНИЯ =====
function showConfirmModal(orderNumber) {
    const modal = document.getElementById('confirmModal');
    const orderNumEl = document.getElementById('modalOrderNumber');
    const countdownEl = document.getElementById('countdown');

    if (!modal) {
        console.warn('⚠️ Модалка не найдена, переходим в каталог');
        showNotification('Заказ оформлен! 🎉');
        setTimeout(() => location.href = 'catalog.html', 1500);
        return;
    }

    // Устанавливаем номер заказа
    if (orderNumEl) orderNumEl.textContent = orderNumber;

    // Сбрасываем обратный отсчёт
    let seconds = 3;
    if (countdownEl) countdownEl.textContent = seconds;

    // Открываем модалку
    modal.classList.add('modal--open');
    document.body.style.overflow = 'hidden';

    console.log('✅ Модалка открыта');

    // Обратный отсчёт
    if (window._confirmCountdownTimer) clearInterval(window._confirmCountdownTimer);
    window._confirmCountdownTimer = setInterval(() => {
        seconds--;
        if (countdownEl) countdownEl.textContent = seconds;
        if (seconds <= 0) clearInterval(window._confirmCountdownTimer);
    }, 1000);

    // Автоматический переход через 3 секунды
    if (window._confirmModalTimer) clearTimeout(window._confirmModalTimer);
    window._confirmModalTimer = setTimeout(() => {
        closeConfirmModal();
    }, 3000);
}

// ===== ЗАКРЫТЬ МОДАЛКУ И ПЕРЕЙТИ В КАТАЛОГ =====
function closeConfirmModal() {
    const modal = document.getElementById('confirmModal');
    if (modal) {
        modal.classList.remove('modal--open');
        document.body.style.overflow = '';
    }

    if (window._confirmModalTimer) {
        clearTimeout(window._confirmModalTimer);
        window._confirmModalTimer = null;
    }
    if (window._confirmCountdownTimer) {
        clearInterval(window._confirmCountdownTimer);
        window._confirmCountdownTimer = null;
    }

    console.log('🚀 Переход в каталог');
    location.href = 'catalog.html';
}

// ===== ПОКАЗАТЬ МОДАЛКУ ПОДТВЕРЖДЕНИЯ =====
function showConfirmModal(orderNumber) {
    const modal = document.getElementById('confirmModal');
    const orderNumEl = document.getElementById('modalOrderNumber');
    const countdownEl = document.getElementById('countdown');

    if (!modal) {
        console.error('Модалка #confirmModal не найдена');
        location.href = 'catalog.html';
        return;
    }

    // Устанавливаем номер заказа
    if (orderNumEl) orderNumEl.textContent = orderNumber;

    // Сбрасываем таймер обратного отсчёта
    let seconds = 3;
    if (countdownEl) countdownEl.textContent = seconds;

    // Открываем модалку
    modal.classList.add('modal--open');
    document.body.style.overflow = 'hidden';

    // Запускаем обратный отсчёт
    if (confirmCountdownTimer) clearInterval(confirmCountdownTimer);
    confirmCountdownTimer = setInterval(() => {
        seconds--;
        if (countdownEl) countdownEl.textContent = seconds;
        if (seconds <= 0) {
            clearInterval(confirmCountdownTimer);
        }
    }, 1000);

    // Автоматический переход в каталог через 3 секунды
    if (confirmModalTimer) clearTimeout(confirmModalTimer);
    confirmModalTimer = setTimeout(() => {
        closeConfirmModal();
    }, 3000);
}

// ===== ЗАКРЫТЬ МОДАЛКУ И ПЕРЕЙТИ В КАТАЛОГ =====
function closeConfirmModal() {
    const modal = document.getElementById('confirmModal');
    if (modal) {
        modal.classList.remove('modal--open');
        document.body.style.overflow = '';
    }

    // Очищаем таймеры
    if (confirmModalTimer) {
        clearTimeout(confirmModalTimer);
        confirmModalTimer = null;
    }
    if (confirmCountdownTimer) {
        clearInterval(confirmCountdownTimer);
        confirmCountdownTimer = null;
    }

    // Переход в каталог
    location.href = 'catalog.html';
}

function backToCheckout() {
    location.href = 'checkout.html';
}

// ===== СТРАНИЦА УСПЕХА =====
function initOrderSuccess() {
    const container = document.getElementById('successOrder');
    if (!container) return;

    const orderNumber = localStorage.getItem('aromahouse_last_order');
    if (!orderNumber) {
        container.innerHTML = '<p>Информация о заказе недоступна</p>';
        return;
    }

    const order = getOrders().find(o => o.number === orderNumber);
    if (!order) return;

    container.innerHTML = `
        <div class="success-order__row"><strong>Номер заказа:</strong><span>${order.number}</span></div>
        <div class="success-order__row"><strong>Дата:</strong><span>${new Date(order.createdAt).toLocaleString('ru-RU')}</span></div>
        <div class="success-order__row"><strong>Получатель:</strong><span>${order.customer.name} ${order.customer.surname}</span></div>
        <div class="success-order__row"><strong>Телефон:</strong><span>${order.customer.phone}</span></div>
        <div class="success-order__row"><strong>Сумма:</strong><span>${order.total.toLocaleString('ru')} ₽</span></div>
    `;
}

// ===== КОРЗИНА =====
function renderCart() {
    const container = document.getElementById('cartPage');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart__empty">
                <div class="cart__empty-icon">🛒</div>
                <h2>Корзина пуста</h2>
                <a href="catalog.html" class="btn btn--primary">Перейти в каталог</a>
            </div>
        `;
        return;
    }

    let total = 0;
    const itemsHtml = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return '';
        const sum = product.price * item.qty;
        total += sum;
        return `
            <div class="cart-item">
                <div class="cart-item__image">
                    <img src="${product.image}" alt="${product.name}" style="width:100%;height:100%;object-fit:cover;">
                </div>
                <div class="cart-item__info">
                    <div class="cart-item__brand">${product.brand}</div>
                    <h3>${product.name}</h3>
                    <div class="cart-item__qty">
                        <button class="qty-btn" onclick="changeQty(${product.id}, -1)">−</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="changeQty(${product.id}, 1)">+</button>
                    </div>
                </div>
                <div class="cart-item__price">
                    <div class="cart-item__price-value">${sum.toLocaleString('ru')} ₽</div>
                    <button class="cart-item__remove" onclick="removeFromCart(${product.id})">Удалить</button>
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = `
        <div class="cart__items">
            <div>${itemsHtml}</div>
            <div class="cart__summary">
                <h3>Ваш заказ</h3>
                <div class="cart__summary-row">
                    <span>Товаров:</span>
                    <span>${cart.reduce((s, i) => s + i.qty, 0)} шт.</span>
                </div>
                <div class="cart__summary-row">
                    <span>Доставка:</span>
                    <span>Бесплатно</span>
                </div>
                <div class="cart__summary-total">
                    <span>Итого:</span>
                    <span>${total.toLocaleString('ru')} ₽</span>
                </div>
                <a href="checkout.html" class="btn btn--primary btn--full" style="display:block;text-align:center;text-decoration:none;">Оформить заказ</a>
            </div>
        </div>
    `;
}

// ===== СТРАНИЦА ТОВАРА =====
function initProductPage() {
    const container = document.getElementById('productPage');
    if (!container) return;

    const id = parseInt(new URLSearchParams(window.location.search).get('id'));
    const product = products.find(p => p.id === id);

    if (!product) {
        container.innerHTML = '<div class="empty-state"><h2>Товар не найден</h2><a href="catalog.html" class="btn btn--primary">В каталог</a></div>';
        return;
    }

    const breadcrumbEl = document.getElementById('breadcrumbName');
    if (breadcrumbEl) breadcrumbEl.textContent = product.name;
    document.title = `${product.name} — AromaHouse`;

    container.innerHTML = `
        <div class="product">
            <div class="product__image">
                <img src="${product.image}" alt="${product.name}" style="width:100%;height:100%;object-fit:cover;border-radius:8px;">
            </div>
            <div class="product__info">
                <div class="product__brand">${product.brand}</div>
                <h1>${product.name}</h1>
                <div class="product__price">${product.price.toLocaleString('ru')} ₽</div>
                <p class="product__desc">${product.description}</p>
                <div class="product__details">
                    <div class="product__detail"><strong>Объём:</strong><span>${product.volume}</span></div>
                    <div class="product__detail"><strong>Категория:</strong><span>${product.category === 'women' ? 'Для женщин' : product.category === 'men' ? 'Для мужчин' : 'Унисекс'}</span></div>
                    <div class="product__detail"><strong>Ноты:</strong><span>${product.notes}</span></div>
                </div>
                <button class="btn btn--primary" onclick="addToCart(${product.id})">Добавить в корзину</button>
            </div>
        </div>
    `;
}

// ===== КАТАЛОГ =====
function initCatalog() {
    function applyFilters() {
        const category = document.getElementById('filterCategory').value;
        const brand = document.getElementById('filterBrand').value;
        const minPrice = parseInt(document.getElementById('priceMin').value) || 0;
        const maxPrice = parseInt(document.getElementById('priceMax').value) || Infinity;
        const sort = document.getElementById('sortBy').value;

        let filtered = products.filter(p => {
            if (category !== 'all' && p.category !== category) return false;
            if (brand !== 'all' && p.brand !== brand) return false;
            if (p.price < minPrice || p.price > maxPrice) return false;
            return true;
        });

        if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
        else if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
        else if (sort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));

        renderProducts('catalogProducts', filtered);
        document.getElementById('catalogCount').textContent = `Найдено: ${filtered.length} товаров`;
    }

    document.getElementById('applyFilters').addEventListener('click', applyFilters);
    document.getElementById('sortBy').addEventListener('change', applyFilters);
    document.getElementById('resetFilters').addEventListener('click', () => {
        document.getElementById('filterCategory').value = 'all';
        document.getElementById('filterBrand').value = 'all';
        document.getElementById('priceMin').value = '';
        document.getElementById('priceMax').value = '';
        document.getElementById('sortBy').value = 'default';
        applyFilters();
    });
    applyFilters();
}

// ===== ФОРМЫ =====
function initForms() {
    document.getElementById('subscribeForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Вы успешно подписались!');
        e.target.reset();
    });
    document.getElementById('contactForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Сообщение отправлено!');
        e.target.reset();
    });
}

// ===== БУРГЕР =====
function initBurger() {
    const burger = document.getElementById('burger');
    const nav = document.querySelector('.nav');
    if (burger && nav) {
        burger.addEventListener('click', () => nav.classList.toggle('nav--open'));
    }
}

// ===== ЗАКРЫТИЕ МЕНЮ ПРИ КЛИКЕ ВНЕ =====
document.addEventListener('click', (e) => {
    const menu = document.querySelector('.user-menu');
    const dropdown = document.getElementById('userDropdown');
    if (dropdown && menu && !menu.contains(e.target)) {
        dropdown.classList.remove('user-dropdown--open');
    }
});

// Закрытие модалки подтверждения по клику на оверлей
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal__overlay')) {
        const modal = e.target.closest('.modal');
        if (modal && modal.id === 'confirmModal') {
            closeConfirmModal();
        }
    }
});

// ===== МОБИЛЬНОЕ МЕНЮ =====
function initMobileMenu() {
    const burger = document.getElementById('burger');
    const nav = document.querySelector('.nav');
    if (!burger || !nav) return;

    // Создаём backdrop при необходимости
    let backdrop = document.querySelector('.nav-backdrop');
    if (!backdrop) {
        backdrop = document.createElement('div');
        backdrop.className = 'nav-backdrop';
        document.body.appendChild(backdrop);
    }

    burger.addEventListener('click', () => {
        nav.classList.toggle('nav--open');
        backdrop.classList.toggle('nav-backdrop--open');
        burger.textContent = nav.classList.contains('nav--open') ? '✕' : '☰';
        document.body.style.overflow = nav.classList.contains('nav--open') ? 'hidden' : '';
    });

    backdrop.addEventListener('click', () => {
        nav.classList.remove('nav--open');
        backdrop.classList.remove('nav-backdrop--open');
        burger.textContent = '☰';
        document.body.style.overflow = '';
    });

    // Закрытие при клике на ссылку
    nav.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav--open');
            backdrop.classList.remove('nav-backdrop--open');
            burger.textContent = '☰';
            document.body.style.overflow = '';
        });
    });
}

// ===== МОБИЛЬНАЯ НИЖНЯЯ НАВИГАЦИЯ =====
function initMobileNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.mobile-nav__item').forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPath || (currentPath === '' && href === 'index.html')) {
            item.classList.add('mobile-nav__item--active');
        }
    });
}

// ===== ОБНОВЛЕНИЕ СЧЁТЧИКА В МОБИЛЬНОЙ НАВИГАЦИИ =====
function updateMobileCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('mobileCartCount');
    if (badge) {
        badge.textContent = count;
        badge.classList.toggle('mobile-nav__badge--hidden', count === 0);
    }
}

// ===== МОБИЛЬНЫЕ ФИЛЬТРЫ В КАТАЛОГЕ =====
function initMobileFilters() {
    // На страницах без каталога не делаем ничего
    const filtersEl = document.querySelector('.filters');
    if (!filtersEl) return;

    // Создаём кнопку "Фильтры" если её нет
    let toggleBtn = document.querySelector('.filter-toggle-btn');
    if (!toggleBtn) {
        toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'filter-toggle-btn';
        toggleBtn.innerHTML = '🔍 Фильтры и сортировка';
        const catalogContent = document.querySelector('.catalog__content');
        if (catalogContent) {
            catalogContent.insertBefore(toggleBtn, catalogContent.firstChild);
        }
    }

    // Кнопка закрытия внутри фильтров
    if (!filtersEl.querySelector('.filters__close')) {
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'filters__close';
        closeBtn.innerHTML = '✕';
        closeBtn.onclick = () => filtersEl.classList.remove('filters--open');
        filtersEl.insertBefore(closeBtn, filtersEl.firstChild);
    }

    toggleBtn.addEventListener('click', () => {
        filtersEl.classList.add('filters--open');
        document.body.style.overflow = 'hidden';
    });

    // Закрытие при выборе фильтра (на мобильных)
    filtersEl.querySelectorAll('select, input').forEach(el => {
        el.addEventListener('change', () => {
            if (window.innerWidth <= 900) {
                // Не закрываем сразу — пусть пользователь сам применит
            }
        });
    });

    // Закрытие при клике вне области
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 900 &&
            filtersEl.classList.contains('filters--open') &&
            !filtersEl.contains(e.target) &&
            !toggleBtn.contains(e.target)) {
            filtersEl.classList.remove('filters--open');
            document.body.style.overflow = '';
        }
    });
}

// ===== ПЕРЕКЛЮЧЕНИЕ ТЕМЫ =====
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    // Определяем текущую тему
    const savedTheme = localStorage.getItem('aromahouse_theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');

    // Применяем тему
    applyTheme(currentTheme);

    // Обработчик клика
    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = current === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        localStorage.setItem('aromahouse_theme', newTheme);
    });

    // Реакция на изменение системной темы
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('aromahouse_theme')) {
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 't' || e.key === 'T') {
            if (document.activeElement.tagName === 'INPUT' || 
                document.activeElement.tagName === 'TEXTAREA') return;
            themeToggle.click();
        }
    });
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const toggle = document.getElementById('themeToggle');
    if (toggle) {
        toggle.textContent = theme === 'dark' ? '☀️' : '🌙';
        toggle.setAttribute('aria-label', 
            theme === 'dark' ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'
        );
    }
}

// ===== ИНИЦИАЛИЗАЦИЯ =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 AromaHouse запущен');
    console.log('📍 URL:', window.location.pathname);

    initTheme();
    updateCartCount();
    updateMobileCartCount();
    renderAuthBlock();
    initAuthForms();
    initMobileMenu();
    initMobileNav();
    initMobileFilters();
    initForms();

    // Определяем страницу по НАЛИЧИЮ элементов, а не по имени файла
    // Это работает на любом хостинге: Netlify, Vercel, GitHub Pages, локально
    if (document.getElementById('popularProducts')) {
        renderProducts('popularProducts', products.slice(0, 8));
    }
    if (document.getElementById('catalogProducts')) {
        initCatalog();
    }
    if (document.getElementById('productPage')) {
        initProductPage();
    }
    if (document.getElementById('cartPage')) {
        renderCart();
    }
    if (document.getElementById('accountContent')) {
        initAccount();
    }
    if (document.getElementById('checkoutContent')) {
        initCheckout();
    }
    if (document.getElementById('confirmContent')) {
        initConfirmOrder();
    }
    if (document.getElementById('successContent')) {
        initOrderSuccess();
    }
});