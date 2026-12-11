async function loadItems() {
  const status = document.getElementById('status');
  const list = document.getElementById('items');

  try {
    const response = await fetch('/api/items');
    if (!response.ok) {
      throw new Error('HTTP ' + response.status);
    }
    const items = await response.json();

    status.textContent = 'Записей: ' + items.length;
    list.innerHTML = '';

    for (const item of items) {
      const li = document.createElement('li');
      // textContent, а не innerHTML: так данные из БД не смогут внедрить HTML/JS (XSS)
      li.textContent = item.id + '. ' + item.name;
      list.appendChild(li);
    }
  } catch (err) {
    status.textContent = 'Ошибка загрузки: ' + err.message;
  }
}

loadItems();