(function () {
  const form = document.querySelector('.feedback');
  const status = form.querySelector('.feedback__status');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const message = form.elements.comment.value.trim();
    if (!message) {
      status.textContent = 'Введите текст комментария.';
      form.elements.comment.focus();
      return;
    }
    try {
      localStorage.setItem('learning-comment', message);
      status.textContent = 'Комментарий сохранён только в этом браузере.';
    } catch (error) {
      status.textContent = 'Браузер запретил сохранение. Скопируйте текст вручную.';
    }
  });
  try {
    form.elements.comment.value = localStorage.getItem('learning-comment') || '';
  } catch (error) {
    status.textContent = 'Локальное хранилище недоступно.';
  }
})();
