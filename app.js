const table = document.getElementById('goalsTable');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const dialog = document.getElementById('goalDialog');
const form = document.getElementById('goalForm');
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function updateCounts() {
  const rows = [...table.querySelectorAll('tr[data-status]')];
  const progress = rows.filter(row => row.dataset.status === 'progress').length;
  const completed = rows.filter(row => row.dataset.status === 'completed').length;
  document.getElementById('countAll').textContent = rows.length;
  document.getElementById('countProgress').textContent = progress;
  document.getElementById('countCompleted').textContent = completed;
}

filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle('selected', active);
    item.setAttribute('aria-pressed', String(active));
  });
  let visible = 0;
  [...table.querySelectorAll('tr[data-status]')].forEach(row => {
    const show = filter === 'all' || row.dataset.status === filter;
    row.hidden = !show;
    if (show) visible++;
  });
  document.getElementById('tableSummary').textContent = `Exibindo ${visible} ${visible === 1 ? 'meta financeira' : 'metas financeiras'}`;
}));

document.getElementById('newGoalButton').addEventListener('click', () => dialog.showModal());
document.getElementById('closeDialog').addEventListener('click', () => dialog.close());
document.getElementById('cancelDialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const name = document.getElementById('goalName').value.trim();
  const amount = Number(document.getElementById('goalAmount').value);
  const date = document.getElementById('goalDate').value;
  if (!name || !Number.isFinite(amount) || amount <= 0 || !date) return;
  const [year, month, day] = date.split('-');
  const row = document.createElement('tr');
  row.dataset.status = 'progress';
  const money = amount.toLocaleString('pt-BR', {style:'currency',currency:'BRL'});
  row.innerHTML = `<td><span class="goal-name"><span class="goal-icon green">◎</span></span></td><td></td><td>R$ 0,00</td><td><div class="progress-cell"><span class="progress-track"><span style="width:0%"></span></span><small>0%</small></div></td><td>${day}/${month}/${year}</td><td><span class="status">Em andamento</span></td><td><button class="action-menu" type="button" aria-label="Ações para ${name.replace(/[&<>"']/g, '')}" data-action="details">•••</button></td>`;
  row.querySelector('.goal-name').append(document.createTextNode(name));
  row.children[1].textContent = money;
  table.append(row);
  form.reset();
  dialog.close();
  updateCounts();
  filterButtons[0].click();
  showToast('Meta adicionada com sucesso.');
});

table.addEventListener('click', event => {
  const button = event.target.closest('[data-action="details"]');
  if (!button) return;
  const row = button.closest('tr');
  const goalName = row.querySelector('.goal-name').textContent.trim();
  showToast(`Meta selecionada: ${goalName}. Os dados exibidos são ilustrativos.`);
});

document.getElementById('notificationsButton').addEventListener('click', () => showToast('Você tem 2 notificações demonstrativas.'));
const mobileMenu = document.getElementById('mobileMenu');
mobileMenu.addEventListener('click', () => {
  const sidebar = document.querySelector('.sidebar');
  const opened = sidebar.classList.toggle('open');
  mobileMenu.setAttribute('aria-expanded', String(opened));
});

document.querySelectorAll('.nav-link:not(.active)').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  showToast('Esta atividade apresenta somente a tela Metas Financeiras, conforme o enunciado.');
}));
updateCounts();
