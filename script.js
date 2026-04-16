// 1. Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('bg-white/80', 'backdrop-blur-xl', 'py-4', 'shadow-sm');
        nav.classList.remove('py-8');
    } else {
        nav.classList.remove('bg-white/80', 'backdrop-blur-xl', 'py-4', 'shadow-sm');
        nav.classList.add('py-8');
    }
});

// 2. Dropdown Interaction Logic
document.querySelectorAll('.dropdown-trigger').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const menuId = trigger.getAttribute('data-target');
        const menu = document.getElementById(menuId);
        
        // Toggle visibility
        const isShowing = menu.classList.contains('show');
        
        // Close all menus first
        document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('show'));
        
        if (!isShowing) menu.classList.add('show');
    });
});

// 3. Selection & Close Logic
document.querySelectorAll('.dropdown-menu li').forEach(item => {
    item.addEventListener('click', (e) => {
        const textElement = item.closest('.dropdown-trigger').querySelector('.selection-text');
        textElement.innerText = item.querySelector('span') ? item.querySelector('span').innerText : item.innerText;
        item.parentElement.classList.remove('show');
    });
});

// 4. Close on Outside Click
window.addEventListener('click', () => {
    document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('show'));
});