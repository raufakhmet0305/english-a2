// State
let currentTopicId = null;
let completed = JSON.parse(localStorage.getItem('a2-completed') || '[]');

// Elements
const sidebar = document.getElementById('sidebar');
const topicList = document.getElementById('topicList');
const homeView = document.getElementById('homeView');
const topicView = document.getElementById('topicView');
const pageTitle = document.getElementById('pageTitle');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const menuBtn = document.getElementById('menuBtn');
const closeSidebar = document.getElementById('closeSidebar');
const markDoneBtn = document.getElementById('markDoneBtn');
const resetProgressBtn = document.getElementById('resetProgress');

// Init
function init() {
  renderTopicList();
  updateProgress();
  bindEvents();
}

function renderTopicList() {
  topicList.innerHTML = '';
  topics.forEach(t => {
    const item = document.createElement('div');
    item.className = 'topic-item' + (completed.includes(t.id) ? ' done' : '');
    item.dataset.id = t.id;
    item.innerHTML = `
      <span class="topic-num">${t.id}</span>
      <span class="topic-name">${t.title}</span>
    `;
    item.addEventListener('click', () => openTopic(t.id));
    topicList.appendChild(item);
  });
}

function updateProgress() {
  const total = topics.length;
  const done = completed.length;
  const pct = Math.round((done / total) * 100);
  progressFill.style.width = pct + '%';
  progressText.textContent = `${done} / ${total} тем`;
}

function openTopic(id) {
  currentTopicId = id;
  const topic = topics.find(t => t.id === id);
  if (!topic) return;

  // UI
  homeView.classList.add('hidden');
  topicView.classList.remove('hidden');
  pageTitle.textContent = topic.title;

  document.getElementById('topicNumber').textContent = topic.id;
  document.getElementById('topicTitle').textContent = topic.title;

  // Mark button
  if (completed.includes(id)) {
    markDoneBtn.textContent = '✓ Изучено';
    markDoneBtn.classList.add('done');
  } else {
    markDoneBtn.textContent = 'Отметить как изученную';
    markDoneBtn.classList.remove('done');
  }

  // Notes
  document.getElementById('notesContent').innerHTML = topic.notes;

  // Videos
  const videosEl = document.getElementById('videosContent');
  if (topic.videos && topic.videos.length) {
    videosEl.innerHTML = topic.videos.map(v => `
      <div class="video-card">
        <div class="video-info">
          <h4>${v.title}</h4>
          <a class="video-link" href="${v.url}" target="_blank" rel="noopener">Открыть видео →</a>
        </div>
      </div>
    `).join('');
  } else {
    videosEl.innerHTML = '<p>Видео пока нет. Используй British Council или YouTube поиск по названию темы.</p>';
  }

  // Quiz
  renderQuiz(topic);

  // Active item in sidebar
  document.querySelectorAll('.topic-item').forEach(el => {
    el.classList.toggle('active', Number(el.dataset.id) === id);
  });

  // Close mobile sidebar
  sidebar.classList.remove('open');

  // Reset tabs
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelector('.tab[data-tab="notes"]').classList.add('active');
  document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
  document.getElementById('notesTab').classList.remove('hidden');
}

function renderQuiz(topic) {
  const container = document.getElementById('quizQuestions');
  const resultEl = document.getElementById('quizResult');
  resultEl.classList.add('hidden');
  resultEl.textContent = '';

  if (!topic.quiz || !topic.quiz.length) {
    container.innerHTML = '<p>Тест для этой темы пока не добавлен.</p>';
    return;
  }

  container.innerHTML = topic.quiz.map((q, i) => `
    <div class="question" data-index="${i}">
      <div class="question-text">${i + 1}. ${q.q}</div>
      <div class="options">
        ${q.options.map((opt, j) => `
          <label class="option">
            <input type="radio" name="q${i}" value="${j}">
            <span>${opt}</span>
          </label>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function checkQuiz() {
  const topic = topics.find(t => t.id === currentTopicId);
  if (!topic || !topic.quiz) return;

  let correct = 0;
  const total = topic.quiz.length;

  topic.quiz.forEach((q, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    const options = document.querySelectorAll(`.question[data-index="${i}"] .option`);

    options.forEach((opt, j) => {
      opt.classList.remove('correct', 'wrong');
      if (j === q.answer) opt.classList.add('correct');
      if (selected && Number(selected.value) === j && j !== q.answer) {
        opt.classList.add('wrong');
      }
    });

    if (selected && Number(selected.value) === q.answer) correct++;
  });

  const resultEl = document.getElementById('quizResult');
  resultEl.classList.remove('hidden', 'good', 'ok', 'bad');
  const pct = Math.round((correct / total) * 100);

  if (pct >= 80) {
    resultEl.classList.add('good');
    resultEl.textContent = `Отлично! ${correct} из ${total} (${pct}%)`;
  } else if (pct >= 50) {
    resultEl.classList.add('ok');
    resultEl.textContent = `Неплохо. ${correct} из ${total} (${pct}%). Повтори тему.`;
  } else {
    resultEl.classList.add('bad');
    resultEl.textContent = `Нужно ещё поработать. ${correct} из ${total} (${pct}%).`;
  }
}

function resetQuiz() {
  const topic = topics.find(t => t.id === currentTopicId);
  if (topic) renderQuiz(topic);
}

function toggleCompleted() {
  if (currentTopicId === null) return;
  const idx = completed.indexOf(currentTopicId);
  if (idx === -1) {
    completed.push(currentTopicId);
  } else {
    completed.splice(idx, 1);
  }
  localStorage.setItem('a2-completed', JSON.stringify(completed));
  updateProgress();
  renderTopicList();
  // Keep current active
  document.querySelectorAll('.topic-item').forEach(el => {
    el.classList.toggle('active', Number(el.dataset.id) === currentTopicId);
  });
  // Update button
  if (completed.includes(currentTopicId)) {
    markDoneBtn.textContent = '✓ Изучено';
    markDoneBtn.classList.add('done');
  } else {
    markDoneBtn.textContent = 'Отметить как изученную';
    markDoneBtn.classList.remove('done');
  }
}

function bindEvents() {
  menuBtn.addEventListener('click', () => sidebar.classList.add('open'));
  closeSidebar.addEventListener('click', () => sidebar.classList.remove('open'));

  markDoneBtn.addEventListener('click', toggleCompleted);

  resetProgressBtn.addEventListener('click', () => {
    if (confirm('Сбросить весь прогресс?')) {
      completed = [];
      localStorage.removeItem('a2-completed');
      updateProgress();
      renderTopicList();
      if (currentTopicId) openTopic(currentTopicId);
    }
  });

  // Tabs
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
      document.getElementById(tab.dataset.tab + 'Tab').classList.remove('hidden');
    });
  });

  document.getElementById('checkQuiz').addEventListener('click', checkQuiz);
  document.getElementById('resetQuiz').addEventListener('click', resetQuiz);

  // Click outside sidebar on mobile
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && sidebar.classList.contains('open')) {
      if (!sidebar.contains(e.target) && e.target !== menuBtn) {
        sidebar.classList.remove('open');
      }
    }
  });
}

// Start
init();
