const list = document.querySelector("#list");
const status = document.querySelector("#status");
const count = document.querySelector("#count");
const reload = document.querySelector("#reload");
function makeCard(item) {
  const card = document.createElement("article");
  card.className = "item";
  const meta = document.createElement("div");
  meta.className = "meta";
  const badge = document.createElement("span");
  badge.className = "pill";
  badge.textContent = item.category;
  const date = document.createElement("time");
  date.dateTime = item.date;
  date.textContent = item.date;
  const title = document.createElement("h3");
  title.textContent = item.title;
  const desc = document.createElement("p");
  desc.textContent = item.description;
  meta.append(badge, date);
  card.append(meta, title, desc);
  return card;
}
async function loadAnnouncements() {
  status.textContent = "Загрузка объявлений…";
  status.classList.remove('error');
  reload.disabled = true;
  list.replaceChildren();
  try {
    const response=await fetch(`/api/announcements`);
    if(!response.ok)throw new Error(`HTTP ${response.status}`);
    const data=await response.json();
    if(!Array.isArray(data.items))throw new Error('Некорректный формат ответа, бро');
    for(const item of data.items)list.append(makeCard(item));
    count.textContent=data.items.length;
    status.textContent=data.items.length ? 'Обьявления успешно загружены' : 'Пока нет обьявлений';

  } catch (error) {status.textContent= 'Не удалось получить объявления: '+error.message;status.classList.add('error');count.textContent="-";console.error(error);

  } finally {
    reload.disabled = false;
  }
}
reload.addEventListener("click", loadAnnouncements);
loadAnnouncements();

