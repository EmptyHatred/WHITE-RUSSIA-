// Простая логика: выбор сервера, модалка доната, адаптивное меню
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  yearEl.textContent = new Date().getFullYear();

  // Серверные кнопки
  const serverButtons = document.getElementById('serverButtons');
  const serverInfo = document.getElementById('serverInfo');
  serverButtons.addEventListener('click', (e) => {
    const btn = e.target.closest('button.server');
    if (!btn) return;
    const server = btn.dataset.server;
    // Демонстрация: запрашиваем "статус" (симуляция)
    showServerStatus(server);
  });

  function showServerStatus(server) {
    // Здесь можно сделать fetch к реальному API: `/api/servers/${server}`
    const statuses = {
      RED: {players: 124, status: 'online', msg: 'Низкая задержка, активные PvP события'},
      GREEN: {players: 78, status: 'online', msg: 'Экономика и торговля, спокойный ритм'},
      BLUE: {players: 39, status: 'maintenance', msg: 'Профилактика — скоро вернёмся'}
    };
    const s = statuses[server] || {players:0,status:'unknown',msg:''};
    serverInfo.innerHTML = `<strong>${server}</strong> — статус: ${s.status}, игроки: ${s.players}. ${s.msg}`;
  }

  // Модалка доната
  const donateBtn = document.getElementById('donateBtn');
  const modal = document.getElementById('modal');
  const closeModal = document.getElementById('closeModal');
  const confirmDonate = document.getElementById('confirmDonate');

  donateBtn.addEventListener('click', () => openModal());
  closeModal.addEventListener('click', () => closeModalFn());
  confirmDonate.addEventListener('click', () => {
    // Для реальной оплаты — отправка на бекенд
    alert('Спасибо! (это демо)');
    closeModalFn();
  });

  function openModal(){
    modal.setAttribute('aria-hidden', 'false');
  }
  function closeModalFn(){
    modal.setAttribute('aria-hidden', 'true');
  }

  // Бургер-меню для мобильных устройств
  const burger = document.querySelector('.burger');
  const mainNav = document.querySelector('.main-nav');
  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!expanded));
    if (mainNav.style.display === 'block') mainNav.style.display = '';
    else mainNav.style.display = 'block';
  });

  // Инициализация: покажем RED по-умолчанию
  showServerStatus('RED');
});
