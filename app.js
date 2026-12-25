import { COMPANION_APPS, QUESTIONS, SUBJECTS, TOPICS } from './data/question-bank.js';
import { renderDiagram } from './lib/diagrams.js';
import {
  applyPaperPackResults,
  buildAdaptiveSession,
  computeTopicMastery,
  getTodayIso,
  isCardDue,
  updateCardProgress
} from './lib/spaced-repetition.js';
import {
  createEmptyProfile,
  exportBackup,
  getActiveProfile,
  loadState,
  saveState,
  validateBackupPayload
} from './lib/storage.js';
import { buildWeeklyPack, getWeekStartIso } from './lib/weekly-pack.js';

const YEAR_LABELS = {
  year4: 'Year 4',
  year5: 'Year 5',
  year6: 'Year 6',
  '11plus': '11+ Focus'
};

const VIEW_TITLES = {
  drill: "Today's Drill | StudySpark",
  radar: 'Weak-Spot Radar | StudySpark',
  pack: 'Weekly Pack | StudySpark',
  hub: 'Family Hub | StudySpark'
};

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const SUBJECT_MAP = new Map(SUBJECTS.map((s) => [s.id, s]));
const TOPIC_MAP = new Map(TOPICS.map((t) => [t.id, t]));

const ui = {
  view: 'drill',
  drillMode: 'daily',
  drillSubject: 'all',
  drillTopic: 'all',
  session: null,
  radarSubject: 'all',
  packCount: 15,
  packPrintMode: 'both',
  packPreview: 'practice',
  packSubjects: SUBJECTS.map((s) => s.id),
  packSeed: 1,
  currentPack: null,
  pendingDeleteProfileId: null
};

const PACE_TARGET_SECONDS = 45;
let drillTimerId = null;

function clearDrillTimer() {
  if (drillTimerId !== null) {
    window.clearInterval(drillTimerId);
    drillTimerId = null;
  }
}

function formatClock(totalSeconds) {
  const secs = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(secs / 60);
  const s = String(secs % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function startDrillTimer() {
  clearDrillTimer();
  const profile = getActiveProfile(state);
  if (!profile.timedMode || !ui.session || ui.session.completed || ui.session.answered) return;

  const updateBadge = () => {
    const pill = document.getElementById('drill-pace-pill');
    if (!pill || !ui.session || ui.session.answered || ui.session.completed) return;
    const elapsed = (Date.now() - ui.session.questionStartedAt) / 1000;
    pill.textContent = `Pace: ${formatClock(elapsed)} · target ~${PACE_TARGET_SECONDS}s`;
    pill.classList.toggle('is-slow', elapsed > PACE_TARGET_SECONDS);
  };

  updateBadge();
  drillTimerId = window.setInterval(updateBadge, 500);
}

let state = loadState();

// ==================== DOM HELPERS ====================
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'className') {
      node.className = value;
    } else if (key === 'textContent') {
      node.textContent = value;
    } else if (key === 'dataset' && typeof value === 'object') {
      Object.assign(node.dataset, value);
    } else if (value === true) {
      node.setAttribute(key, '');
    } else {
      node.setAttribute(key, String(value));
    }
  }
  const items = Array.isArray(children) ? children : [children];
  for (const child of items) {
    if (child === null || child === undefined || child === false) continue;
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
}

function announce(message) {
  const region = document.getElementById('live-status');
  if (!region) return;
  region.textContent = '';
  window.setTimeout(() => {
    region.textContent = message;
  }, 20);
}

function formatReadableDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  });
}

function applyThemeAndReadingPrefs() {
  const root = document.documentElement;
  if (state.theme === 'light' || state.theme === 'dark') {
    root.dataset.theme = state.theme;
  } else {
    delete root.dataset.theme;
  }
  document.body.classList.toggle('dyslexia-spacing', Boolean(state.dyslexiaFont));
}

function persist() {
  saveState(state);
}

function getToday() {
  return getTodayIso();
}

function updateStreak(profile, todayIso) {
  if (profile.streak.lastCompletedDate === todayIso) return;
  const [y, m, d] = todayIso.split('-').map(Number);
  const yesterdayIso = getTodayIso(new Date(Date.UTC(y, m - 1, d - 1)));
  if (profile.streak.lastCompletedDate === yesterdayIso) {
    profile.streak.count += 1;
  } else {
    profile.streak.count = 1;
  }
  profile.streak.lastCompletedDate = todayIso;

  const weekStart = getWeekStartIso(todayIso);
  if (!profile.weeklyHabits[weekStart]) {
    profile.weeklyHabits[weekStart] = [false, false, false, false, false, false, false];
  }
  const dayIndex = (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7;
  profile.weeklyHabits[weekStart][dayIndex] = true;
}

// ==================== VIEW NAVIGATION ====================
function setActiveView(viewName, focusHeading = false) {
  ui.view = viewName;
  document.title = VIEW_TITLES[viewName] || 'StudySpark';

  for (const tab of document.querySelectorAll('.nav-tab')) {
    const isCurrent = tab.dataset.view === viewName;
    if (isCurrent) {
      tab.setAttribute('aria-current', 'page');
    } else {
      tab.removeAttribute('aria-current');
    }
  }

  for (const panel of document.querySelectorAll('.view-panel')) {
    panel.hidden = panel.id !== `view-${viewName}`;
  }

  if (viewName === 'drill') renderDrillView();
  if (viewName === 'radar') renderRadarView();
  if (viewName === 'pack') renderPackView();
  if (viewName === 'hub') renderHubView();

  if (focusHeading) {
    const heading = document.querySelector(`#view-${viewName} h1`);
    heading?.focus();
  }
}

// ==================== HEADER & SHARED STATS ====================
function renderHeader() {
  const profile = getActiveProfile(state);
  const todayIso = getToday();
  const pill = document.getElementById('profile-pill');
  if (pill) {
    pill.textContent = `${profile.name} · ${YEAR_LABELS[profile.yearGroup] || 'Year 5'}`;
  }

  const mastery = computeTopicMastery({
    questions: QUESTIONS,
    progress: profile.cards,
    externalMistakes: profile.externalMistakes,
    yearGroup: profile.yearGroup,
    todayIso
  });

  const weakCount = mastery.filter((m) => m.status === 'needs-practice').length;
  const badge = document.getElementById('radar-badge');
  if (badge) {
    badge.textContent = String(weakCount);
    badge.hidden = weakCount === 0;
  }

  const dueCount = Object.values(profile.cards).filter((c) => isCardDue(c, todayIso)).length;
  const masteredCount = Object.values(profile.cards).filter((c) => c.box >= 4).length;

  const dueEl = document.getElementById('stat-due-count');
  const streakEl = document.getElementById('stat-streak-count');
  const masteredEl = document.getElementById('stat-mastered-count');
  if (dueEl) dueEl.textContent = String(dueCount);
  if (streakEl) streakEl.textContent = String(profile.streak.count);
  if (masteredEl) masteredEl.textContent = String(masteredCount);

  const eyebrow = document.getElementById('drill-date-eyebrow');
  if (eyebrow) eyebrow.textContent = `${formatReadableDate(todayIso)} · Adaptive review`;
}

// ==================== TOPIC DROPDOWNS ====================
function populateTopicSelect(selectEl, subjectId, includeAll = false) {
  selectEl.replaceChildren();
  if (includeAll) {
    selectEl.appendChild(el('option', { value: 'all', textContent: 'All topics' }));
  }
  const list = subjectId && subjectId !== 'all'
    ? TOPICS.filter((t) => t.subject === subjectId)
    : TOPICS;
  for (const topic of list) {
    selectEl.appendChild(el('option', { value: topic.id, textContent: topic.label }));
  }
}

function initSelectors() {
  const drillSubject = document.getElementById('drill-subject-select');
  const drillTopic = document.getElementById('drill-topic-select');
  drillSubject.replaceChildren(
    el('option', { value: 'all', textContent: 'All subjects' }),
    ...SUBJECTS.map((s) => el('option', { value: s.id, textContent: s.label }))
  );
  populateTopicSelect(drillTopic, 'all', true);

  const mistakeSubject = document.getElementById('mistake-subject');
  const mistakeTopic = document.getElementById('mistake-topic');
  mistakeSubject.replaceChildren(
    ...SUBJECTS.map((s) => el('option', { value: s.id, textContent: s.label }))
  );
  populateTopicSelect(mistakeTopic, SUBJECTS[0].id, false);

  const packChecks = document.getElementById('pack-subject-checks');
  packChecks.replaceChildren(
    ...SUBJECTS.map((s) => {
      const input = el('input', {
        type: 'checkbox',
        id: `pack-sub-${s.id}`,
        value: s.id,
        checked: ui.packSubjects.includes(s.id)
      });
      input.addEventListener('change', () => {
        const checked = Array.from(packChecks.querySelectorAll('input:checked')).map((i) => i.value);
        if (checked.length === 0) {
          input.checked = true;
          announce('Keep at least one subject selected for the weekly pack.');
          return;
        }
        ui.packSubjects = checked;
        ui.currentPack = null;
        renderPackView();
      });
      return el('label', { className: 'checkbox-chip', for: `pack-sub-${s.id}` }, [input, s.label]);
    })
  );
}

// ==================== VIEW 1: DRILL ====================
function startSession(overrides = {}) {
  clearDrillTimer();
  const profile = getActiveProfile(state);
  const goal = profile.dailyGoal || 10;
  const mode = overrides.mode || ui.drillMode;
  const subjectFilter = overrides.subjectFilter ?? ui.drillSubject;
  const topicFilter = overrides.topicFilter ?? ui.drillTopic;
  const count = mode === 'weak-spots' ? Math.min(8, goal) : goal;
  const todayIso = getToday();

  const items = Array.isArray(overrides.customItems) && overrides.customItems.length > 0
    ? overrides.customItems
    : buildAdaptiveSession({
        questions: QUESTIONS,
        progress: profile.cards,
        externalMistakes: profile.externalMistakes,
        yearGroup: profile.yearGroup,
        mode,
        subjectFilter,
        topicFilter,
        count,
        todayIso,
        seed: `${todayIso}-${profile.id}-${Date.now()}`
      });

  if (items.length === 0) {
    announce('No questions match those filters. Try selecting another topic.');
    return;
  }

  ui.session = {
    mode,
    items,
    index: 0,
    answered: false,
    selectedIndex: null,
    questionStartedAt: Date.now(),
    results: [],
    completed: false
  };

  renderDrillView();
  announce(`Started ${items.length}-question drill.`);
}

function handleAnswer(optionIndex) {
  if (!ui.session || ui.session.answered || ui.session.completed) return;
  clearDrillTimer();

  const profile = getActiveProfile(state);
  const question = ui.session.items[ui.session.index];
  const isCorrect = optionIndex === question.answerIndex;
  const todayIso = getToday();
  const elapsedSeconds = Math.max(0.5, Math.round(((Date.now() - ui.session.questionStartedAt) / 1000) * 10) / 10);

  profile.cards[question.id] = updateCardProgress(profile.cards[question.id], isCorrect, todayIso);
  persist();

  ui.session.answered = true;
  ui.session.selectedIndex = optionIndex;
  ui.session.results.push({
    questionId: question.id,
    topic: question.topic,
    isCorrect,
    elapsedSeconds
  });

  renderHeader();
  renderDrillView();

  const message = isCorrect
    ? `Correct! ${question.explanation}`
    : `Not quite. Correct answer: ${question.options[question.answerIndex]}. ${question.explanation}`;
  announce(message);
}

function advanceSession() {
  if (!ui.session || !ui.session.answered) return;
  if (ui.session.index + 1 < ui.session.items.length) {
    ui.session.index += 1;
    ui.session.answered = false;
    ui.session.selectedIndex = null;
    ui.session.questionStartedAt = Date.now();
    renderDrillView();
    return;
  }

  clearDrillTimer();
  // Finish session
  const profile = getActiveProfile(state);
  const todayIso = getToday();
  const total = ui.session.results.length;
  const correct = ui.session.results.filter((r) => r.isCorrect).length;
  const weakTopics = Array.from(
    new Set(ui.session.results.filter((r) => !r.isCorrect).map((r) => r.topic))
  );
  const avgSeconds = total > 0
    ? Math.round((ui.session.results.reduce((sum, r) => sum + (r.elapsedSeconds || 0), 0) / total) * 10) / 10
    : null;

  profile.sessionHistory.unshift({
    date: todayIso,
    mode: ui.session.mode,
    total,
    correct,
    avgSeconds: profile.timedMode ? avgSeconds : null,
    weakTopics
  });
  profile.sessionHistory = profile.sessionHistory.slice(0, 40);
  updateStreak(profile, todayIso);
  persist();

  ui.session.avgSeconds = avgSeconds;
  ui.session.completed = true;
  renderHeader();
  renderDrillView();
  announce(`Session complete. You scored ${correct} out of ${total}.`);
}

function speakText(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-GB';
  utterance.rate = 0.96;
  window.speechSynthesis.speak(utterance);
}

function renderDrillView() {
  renderHeader();
  const profile = getActiveProfile(state);
  const goal = profile.dailyGoal || 10;

  for (const btn of document.querySelectorAll('.session-toolbar .pill-btn')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.mode === ui.drillMode));
    if (btn.dataset.mode === 'daily') {
      btn.textContent = `Daily Mix (${goal})`;
    } else if (btn.dataset.mode === 'weak-spots') {
      btn.textContent = `Weak-Spot Rescue (${Math.min(8, goal)})`;
    }
  }
  const timerToggle = document.getElementById('drill-timer-toggle');
  if (timerToggle) timerToggle.checked = Boolean(profile.timedMode);

  const topicBar = document.getElementById('topic-filter-bar');
  if (topicBar) topicBar.hidden = ui.drillMode !== 'topic';

  const stage = document.getElementById('drill-stage');
  const todayIso = getToday();

  if (!ui.session) {
    const mastery = computeTopicMastery({
      questions: QUESTIONS,
      progress: profile.cards,
      externalMistakes: profile.externalMistakes,
      yearGroup: profile.yearGroup,
      todayIso
    });
    const topWeak = mastery.filter((m) => m.status === 'needs-practice').slice(0, 3);
    const unresolvedCount = profile.externalMistakes.filter((e) => !e.resolved).length;

    stage.replaceChildren(
      el('div', { className: 'drill-card' }, [
        el('h2', { textContent: `Ready when you are, ${profile.name}` }),
        el('p', {
          className: 'muted',
          textContent: 'Each drill adapts using Leitner spaced-repetition boxes (1 → 2 → 5 → 12 → 30 days). Any missed question comes straight back today so tricky ideas stick calmly.'
        }),
        el('div', { className: 'drill-intro-grid' }, [
          el('div', { className: 'mini-card' }, [
            el('strong', { textContent: 'Adaptive focus' }),
            el('span', {
              className: 'muted',
              textContent: topWeak.length
                ? `Top focus right now: ${topWeak.map((t) => t.label).join(', ')}.`
                : 'No weak spots flagged yet — start a Daily Mix to build your profile.'
            })
          ]),
          el('div', { className: 'mini-card' }, [
            el('strong', { textContent: 'Paper mistakes linked' }),
            el('span', {
              className: 'muted',
              textContent: unresolvedCount > 0
                ? `${unresolvedCount} logged paper/app mistake${unresolvedCount === 1 ? '' : 's'} boosting related topics.`
                : 'Spot a hard question on paper? Tap "+ Log paper mistake" in the header.'
            })
          ]),
          el('div', { className: 'mini-card' }, [
            el('strong', { textContent: 'Offline & printable' }),
            el('span', {
              className: 'muted',
              textContent: 'Works with zero Wi-Fi on iPad or laptop. Turn weak spots into an A4 PDF in Weekly Pack.'
            })
          ])
        ]),
        el('div', { className: 'drill-actions' }, [
          el('span', { className: 'shortcut-hint', textContent: 'Keyboard shortcuts: press 1–4 to answer, Enter for Next.' }),
          el('button', {
            type: 'button',
            className: 'btn btn-primary',
            id: 'hero-start-drill-btn',
            textContent: 'Begin today’s drill'
          })
        ])
      ])
    );

    document.getElementById('hero-start-drill-btn')?.addEventListener('click', () => startSession());
    return;
  }

  if (ui.session.completed) {
    clearDrillTimer();
    const total = ui.session.results.length;
    const correct = ui.session.results.filter((r) => r.isCorrect).length;
    const missedIds = new Set(ui.session.results.filter((r) => !r.isCorrect).map((r) => r.questionId));
    const missedQuestions = ui.session.items.filter((item) => missedIds.has(item.id));
    const missedTopicLabels = Array.from(
      new Set(missedQuestions.map((q) => TOPIC_MAP.get(q.topic)?.label || q.topic))
    );
    const avgSec = ui.session.avgSeconds;
    const paceCopy = profile.timedMode && Number.isFinite(avgSec)
      ? `Average pace: ${avgSec}s / question${avgSec > PACE_TARGET_SECONDS ? ' — gentle tip: practise spotting key words early to build fluency.' : ' — right on 11+ target pace!'}`
      : null;

    const retryBtn = missedQuestions.length > 0
      ? el('button', {
          type: 'button',
          className: 'btn btn-coral',
          id: 'summary-retry-missed-btn',
          textContent: `Retry ${missedQuestions.length} missed question${missedQuestions.length === 1 ? '' : 's'} now`
        })
      : null;

    const actionsRow = el('div', { className: 'button-row' }, [
      retryBtn,
      el('button', {
        type: 'button',
        className: 'btn btn-primary',
        id: 'summary-another-btn',
        textContent: 'Start another drill'
      }),
      el('button', {
        type: 'button',
        className: 'btn btn-secondary',
        id: 'summary-pack-btn',
        textContent: 'Open Weekly Pack (PDF)'
      }),
      el('button', {
        type: 'button',
        className: 'btn btn-secondary',
        id: 'summary-radar-btn',
        textContent: 'View Weak-Spot Radar'
      })
    ]);

    stage.replaceChildren(
      el('div', { className: 'drill-card' }, [
        el('span', { className: 'tag tag-accent', textContent: 'Session complete' }),
        el('h2', { textContent: `Great work! ${correct} / ${total} right` }),
        el('p', {
          className: 'muted',
          textContent: missedTopicLabels.length
            ? `Added to Weak-Spot Radar for rescue: ${missedTopicLabels.join(', ')}.`
            : 'Every single answer moved up a Leitner review box. Time to step away from the screen!'
        }),
        paceCopy ? el('p', { className: 'muted', textContent: paceCopy }) : null,
        el('p', {
          textContent: `Current streak: ${profile.streak.count} day${profile.streak.count === 1 ? '' : 's'}.`
        }),
        actionsRow
      ])
    );

    document.getElementById('summary-retry-missed-btn')?.addEventListener('click', () => {
      startSession({ mode: 'retry', customItems: missedQuestions });
    });
    document.getElementById('summary-another-btn')?.addEventListener('click', () => startSession());
    document.getElementById('summary-pack-btn')?.addEventListener('click', () => {
      ui.currentPack = null;
      setActiveView('pack', true);
    });
    document.getElementById('summary-radar-btn')?.addEventListener('click', () => setActiveView('radar', true));
    return;
  }

  // Active question
  const q = ui.session.items[ui.session.index];
  const subjectMeta = SUBJECT_MAP.get(q.subject);
  const topicMeta = TOPIC_MAP.get(q.topic);
  const cardState = profile.cards[q.id];
  const boxLabel = cardState ? `Box ${cardState.box} of 5` : 'New card';

  const progress = el('progress', {
    value: ui.session.index + (ui.session.answered ? 1 : 0),
    max: ui.session.items.length,
    'aria-label': 'Drill progress'
  });

  const headButtons = [];
  if ('speechSynthesis' in window) {
    const speakBtn = el('button', {
      type: 'button',
      className: 'btn btn-secondary btn-sm',
      'aria-label': 'Read question aloud',
      textContent: 'Read aloud'
    });
    speakBtn.addEventListener('click', () => speakText(q.prompt));
    headButtons.push(speakBtn);
  }

  const optionsGrid = el('div', { className: 'options-grid' },
    q.options.map((opt, idx) => {
      let cls = 'option-btn';
      if (ui.session.answered) {
        if (idx === q.answerIndex) cls += ' is-correct';
        else if (idx === ui.session.selectedIndex) cls += ' is-wrong';
      }
      const btn = el('button', {
        type: 'button',
        className: cls,
        disabled: ui.session.answered,
        dataset: { optionIndex: String(idx) }
      }, [
        el('span', { className: 'option-letter', 'aria-hidden': 'true', textContent: String(idx + 1) }),
        el('span', { textContent: opt })
      ]);
      btn.addEventListener('click', () => handleAnswer(idx));
      return btn;
    })
  );

  const hintDetails = el('details', { className: 'hint-box' }, [
    el('summary', { textContent: 'Need a gentle hint?' }),
    el('p', { textContent: q.hint })
  ]);

  let feedbackNode = null;
  if (ui.session.answered) {
    const wasCorrect = ui.session.selectedIndex === q.answerIndex;
    feedbackNode = el('div', {
      className: `feedback-banner ${wasCorrect ? 'is-correct' : 'is-wrong'}`
    }, [
      el('strong', {
        textContent: wasCorrect
          ? 'Spot on — moved up a review box!'
          : `Good try — correct answer: ${q.options[q.answerIndex]}`
      }),
      el('p', { textContent: q.explanation })
    ]);
  }

  const nextBtn = el('button', {
    type: 'button',
    className: 'btn btn-primary',
    id: 'next-question-btn',
    disabled: !ui.session.answered,
    textContent: ui.session.index + 1 === ui.session.items.length ? 'Finish drill' : 'Next question'
  });
  nextBtn.addEventListener('click', advanceSession);

  stage.replaceChildren(
    el('div', { className: 'drill-card' }, [
      el('div', { className: 'drill-progress-row' }, [
        el('span', {
          className: 'inline-label',
          textContent: `Question ${ui.session.index + 1} of ${ui.session.items.length}`
        }),
        progress,
        el('span', { className: 'tag', textContent: boxLabel })
      ]),
      el('div', { className: 'meta-tags' }, [
        el('span', { className: 'tag tag-accent', textContent: subjectMeta?.label || q.subject }),
        el('span', { className: 'tag', textContent: topicMeta?.label || q.topic }),
        el('span', { className: 'tag', textContent: `Level ${q.difficulty}` }),
        profile.timedMode
          ? el('span', {
              id: 'drill-pace-pill',
              className: 'pace-pill',
              textContent: `Pace: 0:00 · target ~${PACE_TARGET_SECONDS}s`
            })
          : null
      ]),
      el('div', { className: 'question-head-row' }, [
        el('h2', { className: 'question-prompt', textContent: q.prompt }),
        ...headButtons
      ]),
      q.diagram ? renderDiagram(q.diagram) : null,
      optionsGrid,
      hintDetails,
      feedbackNode,
      el('div', { className: 'drill-actions' }, [
        el('span', { className: 'shortcut-hint', textContent: 'Press 1–4 to choose, Enter to continue.' }),
        nextBtn
      ])
    ])
  );

  if (!ui.session.answered && profile.timedMode) {
    startDrillTimer();
  } else {
    clearDrillTimer();
  }
}

// ==================== VIEW 2: WEAK-SPOT RADAR ====================
function renderRadarView() {
  renderHeader();
  const profile = getActiveProfile(state);
  const todayIso = getToday();

  const mastery = computeTopicMastery({
    questions: QUESTIONS,
    progress: profile.cards,
    externalMistakes: profile.externalMistakes,
    yearGroup: profile.yearGroup,
    todayIso
  });

  const needsPractice = mastery.filter((m) => m.status === 'needs-practice').length;
  const building = mastery.filter((m) => m.status === 'building').length;
  const strong = mastery.filter((m) => m.status === 'strong' || m.status === 'mastered').length;
  const unresolvedExt = profile.externalMistakes.filter((e) => !e.resolved).length;

  document.getElementById('radar-summary-cards').replaceChildren(
    el('div', { className: 'summary-card' }, [
      el('strong', { textContent: String(needsPractice) }),
      el('span', { textContent: 'Topics needing practice' })
    ]),
    el('div', { className: 'summary-card' }, [
      el('strong', { textContent: String(building) }),
      el('span', { textContent: 'Building confidence' })
    ]),
    el('div', { className: 'summary-card' }, [
      el('strong', { textContent: String(strong) }),
      el('span', { textContent: 'Strong or mastered' })
    ]),
    el('div', { className: 'summary-card' }, [
      el('strong', { textContent: String(unresolvedExt) }),
      el('span', { textContent: 'Open paper mistakes' })
    ])
  );

  for (const chip of document.querySelectorAll('.filter-chip')) {
    chip.setAttribute('aria-pressed', String(chip.dataset.radarSubject === ui.radarSubject));
  }

  const filtered = ui.radarSubject === 'all'
    ? mastery
    : mastery.filter((m) => m.subject === ui.radarSubject);

  const statusLabels = {
    'needs-practice': 'Needs practice',
    building: 'Building',
    strong: 'Strong',
    mastered: 'Mastered',
    unseen: 'Not started'
  };

  document.getElementById('radar-topic-grid').replaceChildren(
    ...filtered.map((item) => {
      const subjectMeta = SUBJECT_MAP.get(item.subject);
      const practiceBtn = el('button', {
        type: 'button',
        className: 'btn btn-secondary btn-sm',
        textContent: 'Practise topic'
      });
      practiceBtn.addEventListener('click', () => {
        ui.drillMode = 'topic';
        ui.drillSubject = item.subject;
        ui.drillTopic = item.topicId;
        document.getElementById('drill-subject-select').value = item.subject;
        populateTopicSelect(document.getElementById('drill-topic-select'), item.subject, true);
        document.getElementById('drill-topic-select').value = item.topicId;
        setActiveView('drill', true);
        startSession({ mode: 'topic', subjectFilter: item.subject, topicFilter: item.topicId });
      });

      return el('article', { className: 'topic-card' }, [
        el('div', { className: 'topic-card-top' }, [
          el('div', {}, [
            el('span', { className: 'eyebrow', textContent: subjectMeta?.shortLabel || item.subject }),
            el('h3', { textContent: item.label })
          ]),
          el('span', {
            className: `status-badge status-${item.status}`,
            textContent: statusLabels[item.status] || item.status
          })
        ]),
        el('progress', {
          value: item.accuracy ?? 0,
          max: 100,
          'aria-label': `${item.label} accuracy`
        }),
        el('div', { className: 'topic-meta' }, [
          el('span', { textContent: item.accuracy === null ? 'Accuracy: —' : `Accuracy: ${item.accuracy}%` }),
          el('span', { textContent: `Due: ${item.dueCount}` }),
          item.externalMistakeCount > 0
            ? el('span', { textContent: `Paper mistakes: ${item.externalMistakeCount}` })
            : null
        ]),
        el('p', { className: 'topic-tip', textContent: item.parentTip }),
        practiceBtn
      ]);
    })
  );

  // External mistakes list
  const extContainer = document.getElementById('external-mistakes-list');
  if (profile.externalMistakes.length === 0) {
    extContainer.replaceChildren(
      el('p', {
        className: 'muted',
        textContent: 'No paper or external mistakes logged yet. Use "+ Log paper mistake" whenever you spot a tricky question outside this app.'
      })
    );
    return;
  }

  extContainer.replaceChildren(
    el('ul', { className: 'mistake-list' },
      profile.externalMistakes.map((entry) => {
        const topicMeta = TOPIC_MAP.get(entry.topic);
        const subjectMeta = SUBJECT_MAP.get(entry.subject);
        const toggleBtn = el('button', {
          type: 'button',
          className: 'btn btn-secondary btn-sm',
          textContent: entry.resolved ? 'Re-open' : 'Mark mastered'
        });
        toggleBtn.addEventListener('click', () => {
          entry.resolved = !entry.resolved;
          ui.currentPack = null;
          persist();
          renderRadarView();
          announce(entry.resolved ? 'Marked mistake as mastered.' : 'Re-opened mistake on Radar.');
        });

        const deleteBtn = el('button', {
          type: 'button',
          className: 'btn btn-danger btn-sm',
          textContent: 'Remove'
        });
        deleteBtn.addEventListener('click', () => {
          profile.externalMistakes = profile.externalMistakes.filter((e) => e.id !== entry.id);
          ui.currentPack = null;
          persist();
          renderRadarView();
          announce('Removed logged mistake.');
        });

        return el('li', { className: `mistake-item${entry.resolved ? ' is-resolved' : ''}` }, [
          el('div', {}, [
            el('strong', { textContent: `${topicMeta?.label || entry.topic} (${subjectMeta?.shortLabel || entry.subject})` }),
            el('p', {
              textContent: `${entry.source} · ${entry.createdAt}${entry.note ? ` — ${entry.note}` : ''}`
            })
          ]),
          el('div', { className: 'button-row' }, [toggleBtn, deleteBtn])
        ]);
      })
    )
  );
}

// ==================== VIEW 3: WEEKLY PACK (PDF) ====================
function ensureCurrentPack() {
  const profile = getActiveProfile(state);
  const todayIso = getToday();
  if (!ui.currentPack) {
    ui.currentPack = buildWeeklyPack({
      questions: QUESTIONS,
      progress: profile.cards,
      externalMistakes: profile.externalMistakes,
      yearGroup: profile.yearGroup,
      subjects: ui.packSubjects,
      questionCount: ui.packCount,
      seed: `pack-${profile.id}-${todayIso}-${ui.packSeed}`,
      todayIso
    });
  }
  return ui.currentPack;
}

function renderPackView() {
  const profile = getActiveProfile(state);
  const pack = ensureCurrentPack();

  for (const btn of document.querySelectorAll('.pack-mode-toggle .pill-btn')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.packPreview === ui.packPreview));
  }

  const container = document.getElementById('printable-pack');
  container.classList.toggle('print-hide-practice', ui.packPrintMode === 'answers');
  container.classList.toggle('print-hide-answers', ui.packPrintMode === 'practice');

  const showAnswersOnScreen = ui.packPreview === 'answers';

  const practiceSection = el('section', { className: 'pack-practice-section' }, [
    el('header', { className: 'pack-sheet-header' }, [
      el('div', {}, [
        el('h2', { textContent: `${profile.name}'s Weekly Booster Pack` }),
        el('div', { className: 'pack-sheet-meta' }, [
          el('span', { textContent: `Level: ${YEAR_LABELS[profile.yearGroup] || 'Year 5'}` }),
          el('span', { textContent: `Week of ${formatReadableDate(pack.weekStartIso)}` }),
          el('span', { textContent: `${pack.items.length} questions` }),
          el('span', { textContent: 'Name: ___________________' })
        ])
      ]),
      el('span', { className: 'tag tag-accent', textContent: 'StudySpark A4 Pack' })
    ]),
    el('div', { className: 'pack-focus-banner' }, [
      el('strong', { textContent: 'This week’s targets: ' }),
      el('span', {
        textContent: pack.weakTopicLabels.length
          ? pack.weakTopicLabels.join(' · ')
          : 'Balanced spiral review across selected subjects'
      })
    ]),
    pack.externalMistakeNotes.length > 0
      ? el('div', { className: 'pack-focus-banner' }, [
          el('strong', { textContent: 'Paper mistakes to revisit: ' }),
          el('span', {
            textContent: pack.externalMistakeNotes
              .slice(0, 4)
              .map((n) => `${TOPIC_MAP.get(n.topic)?.label || n.topic} (${n.source})`)
              .join(' · ')
          })
        ])
      : null,
    el('div', { className: 'pack-questions-grid' },
      pack.items.map((item, idx) =>
        el('article', { className: 'pack-q-card' }, [
          el('div', { className: 'pack-q-head' }, [
            el('span', { textContent: `Q${idx + 1} · ${SUBJECT_MAP.get(item.subject)?.shortLabel || item.subject}` }),
            el('span', { textContent: item.reason })
          ]),
          el('p', { className: 'pack-q-prompt', textContent: item.prompt }),
          item.diagram ? renderDiagram(item.diagram) : null,
          el('ol', { className: 'pack-q-options', type: 'A' },
            item.options.map((opt) => el('li', { textContent: opt }))
          ),
          el('div', { className: 'working-box', textContent: 'Working / answer:' })
        ])
      )
    ),
    el('div', { className: 'pack-reflection' }, [
      el('span', { textContent: 'How did it feel?   ☆  ☆  ☆  ☆  ☆' }),
      el('span', { textContent: 'Score: ____ / ' + pack.items.length + '     Time taken: ______ mins' })
    ])
  ]);

  const answerSection = el('section', {
    className: 'answer-key-section',
    hidden: !showAnswersOnScreen && ui.packPrintMode === 'practice'
  }, [
    el('h2', { textContent: `Parent Answer Key — ${profile.name} (${formatReadableDate(pack.weekStartIso)})` }),
    el('ol', { className: 'answer-list' },
      pack.items.map((item) => {
        const letter = String.fromCharCode(65 + item.answerIndex);
        return el('li', {}, [
          el('strong', { textContent: `${letter}) ${item.options[item.answerIndex]}` }),
          ` — ${item.explanation}`
        ]);
      })
    ),
    el('div', { className: 'coaching-tips-box' }, [
      el('strong', { textContent: 'Parent coaching tips for this pack' }),
      el('ul', {},
        pack.parentTips.map((tip) =>
          el('li', {}, [
            el('strong', { textContent: `${tip.topicLabel}: ` }),
            tip.tip
          ])
        )
      )
    ])
  ]);

  // Keep Answer Key visible on screen only in Answer preview mode (still printable in "both"/"answers" modes via @media print).
  if (showAnswersOnScreen) {
    practiceSection.hidden = true;
    answerSection.hidden = false;
  } else {
    practiceSection.hidden = false;
    answerSection.hidden = true;
  }

  container.replaceChildren(practiceSection, answerSection);
}

function resolveCompanionLink(app, loc = window.location) {
  const isLocalSuite =
    (loc.hostname === '127.0.0.1' || loc.hostname === 'localhost') &&
    loc.pathname.includes('/learning-hub/');
  if (isLocalSuite && app.localHref) {
    return { href: app.localHref, mode: 'local', label: 'Open local app' };
  }
  return { href: app.liveHref, mode: 'live', label: 'Open live app' };
}

// ==================== VIEW 4: FAMILY HUB ====================
function renderHubView() {
  const profile = getActiveProfile(state);
  const weekStart = getWeekStartIso(getToday());
  if (!profile.weeklyHabits[weekStart]) {
    profile.weeklyHabits[weekStart] = [false, false, false, false, false, false, false];
  }
  const days = profile.weeklyHabits[weekStart];
  const doneCount = days.filter(Boolean).length;

  document.getElementById('habit-count-label').textContent = `${doneCount} / 7 days`;

  document.getElementById('habit-days-grid').replaceChildren(
    ...days.map((checked, idx) => {
      const btn = el('button', {
        type: 'button',
        className: 'habit-day-btn',
        'aria-pressed': String(checked)
      }, [
        el('span', { textContent: DAY_LABELS[idx] }),
        el('span', { textContent: checked ? 'Done' : 'Tap' })
      ]);
      btn.addEventListener('click', () => {
        profile.weeklyHabits[weekStart][idx] = !profile.weeklyHabits[weekStart][idx];
        persist();
        renderHubView();
      });
      return btn;
    })
  );

  document.getElementById('companion-apps-grid').replaceChildren(
    ...COMPANION_APPS.map((app) => {
      const resolved = resolveCompanionLink(app);
      return el('article', { className: 'companion-card' }, [
        el('div', {}, [
          el('span', { className: 'tag', textContent: app.tag }),
          el('h3', { textContent: app.title }),
          el('p', { textContent: app.summary })
        ]),
        el('a', {
          className: 'btn btn-secondary btn-sm',
          href: resolved.href,
          target: '_blank',
          rel: 'noopener noreferrer',
          'aria-label': `${resolved.label}: ${app.title}`,
          textContent: resolved.label
        })
      ]);
    })
  );

  const historyEl = document.getElementById('session-history-container');
  if (profile.sessionHistory.length === 0) {
    historyEl.replaceChildren(
      el('p', { className: 'muted', textContent: 'Complete your first drill to see your session log here.' })
    );
    return;
  }

  historyEl.replaceChildren(
    el('table', { className: 'history-table' }, [
      el('caption', { className: 'visually-hidden', textContent: 'Recent drill history' }),
      el('thead', {}, [
        el('tr', {}, [
          el('th', { scope: 'col', textContent: 'Date' }),
          el('th', { scope: 'col', textContent: 'Mode' }),
          el('th', { scope: 'col', textContent: 'Score' }),
          el('th', { scope: 'col', textContent: 'Pace' }),
          el('th', { scope: 'col', textContent: 'Topics to revisit' })
        ])
      ]),
      el('tbody', {},
        profile.sessionHistory.slice(0, 12).map((row) =>
          el('tr', {}, [
            el('td', { textContent: formatReadableDate(row.date) }),
            el('td', { textContent: row.mode }),
            el('td', { textContent: `${row.correct} / ${row.total}` }),
            el('td', { textContent: Number.isFinite(row.avgSeconds) ? `${row.avgSeconds}s/q` : '—' }),
            el('td', {
              textContent: row.weakTopics.length
                ? row.weakTopics.map((id) => TOPIC_MAP.get(id)?.label || id).join(', ')
                : 'None'
            })
          ])
        )
      )
    ])
  );
}

// ==================== RECORD PAPER PACK DIALOG ====================
function renderRecordPackDialog() {
  const pack = ensureCurrentPack();
  const list = document.getElementById('record-pack-list');
  list.replaceChildren(
    ...pack.items.map((item, idx) => {
      const topicLabel = TOPIC_MAP.get(item.topic)?.label || item.topic;
      const groupName = `pack-outcome-${idx}`;
      const makeChoice = (val, label, cls, checked) => {
        const input = el('input', {
          type: 'radio',
          name: groupName,
          value: val,
          dataset: { questionId: item.id },
          checked
        });
        return el('label', { className: `record-choice-pill ${cls}` }, [input, label]);
      };

      return el('div', { className: 'record-pack-row' }, [
        el('div', { className: 'record-pack-label' }, [
          el('strong', { textContent: `Q${idx + 1} · ${SUBJECT_MAP.get(item.subject)?.shortLabel || item.subject}` }),
          el('span', { textContent: topicLabel })
        ]),
        el('div', { className: 'record-pack-choices', role: 'radiogroup', 'aria-label': `Outcome for question ${idx + 1}` }, [
          makeChoice('correct', 'Right', 'is-right', true),
          makeChoice('wrong', 'Missed', 'is-wrong', false),
          makeChoice('skip', 'Skip', 'is-skip', false)
        ])
      ]);
    })
  );
}

// ==================== PARENT DESK DIALOG ====================
function renderParentDesk() {
  const activeProfile = getActiveProfile(state);
  const canDelete = state.profiles.length > 1;
  const list = document.getElementById('profile-list');
  list.replaceChildren(
    ...state.profiles.map((p) => {
      const isActive = p.id === state.activeProfileId;
      const switchBtn = el('button', {
        type: 'button',
        className: isActive ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm',
        disabled: isActive,
        textContent: isActive ? 'Active' : 'Switch'
      });
      switchBtn.addEventListener('click', () => {
        clearDrillTimer();
        state.activeProfileId = p.id;
        ui.session = null;
        ui.currentPack = null;
        persist();
        renderParentDesk();
        refreshCurrentView();
        announce(`Switched to ${p.name}.`);
      });

      const deleteBtn = !isActive && canDelete
        ? el('button', {
            type: 'button',
            className: 'btn btn-danger btn-sm',
            'aria-label': `Delete profile ${p.name}`,
            textContent: 'Delete'
          })
        : null;
      deleteBtn?.addEventListener('click', () => {
        ui.pendingDeleteProfileId = p.id;
        document.getElementById('confirm-delete-profile-copy').textContent =
          `This permanently removes ${p.name}'s profile, streaks and logged mistakes from this device.`;
        document.getElementById('confirm-delete-profile-dialog').showModal();
      });

      return el('div', { className: `profile-row${isActive ? ' is-active' : ''}` }, [
        el('div', {}, [
          el('strong', { textContent: p.name }),
          ' ',
          el('span', { className: 'muted', textContent: `· ${YEAR_LABELS[p.yearGroup] || 'Year 5'} · Goal ${p.dailyGoal || 10}/day · ${Object.keys(p.cards).length} cards` })
        ]),
        el('div', { className: 'button-row' }, [switchBtn, deleteBtn])
      ]);
    })
  );

  document.getElementById('edit-profile-name').value = activeProfile.name;
  document.getElementById('edit-profile-year').value = activeProfile.yearGroup;
  const goalSelect = document.getElementById('edit-profile-goal');
  const safeGoal = String(activeProfile.dailyGoal || 10);
  if (!Array.from(goalSelect.options).some((opt) => opt.value === safeGoal)) {
    goalSelect.appendChild(el('option', { value: safeGoal, textContent: `${safeGoal} questions` }));
  }
  goalSelect.value = safeGoal;

  document.getElementById('theme-select').value = state.theme;
  document.getElementById('dyslexia-toggle').checked = Boolean(state.dyslexiaFont);
}

function refreshCurrentView() {
  renderHeader();
  if (ui.view === 'drill') renderDrillView();
  if (ui.view === 'radar') renderRadarView();
  if (ui.view === 'pack') renderPackView();
  if (ui.view === 'hub') renderHubView();
}

function setBackupFeedback(message, isError = false) {
  const feedback = document.getElementById('backup-feedback');
  feedback.textContent = message;
  feedback.classList.toggle('is-error', isError);
  feedback.classList.toggle('is-ok', !isError && Boolean(message));
}

function restoreFromRawJson(rawText) {
  const result = validateBackupPayload(rawText);
  if (!result.ok) {
    setBackupFeedback(result.error, true);
    return;
  }
  state = result.state;
  clearDrillTimer();
  ui.session = null;
  ui.currentPack = null;
  persist();
  applyThemeAndReadingPrefs();
  renderParentDesk();
  refreshCurrentView();
  setBackupFeedback('Backup restored successfully.', false);
  announce('Backup restored.');
}

// ==================== LIGHT-DISMISS FALLBACK FOR SAFARI ====================
function installDialogFallbacks() {
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('close', () => {
      // Clear returnValue after all synchronous close listeners finish so stale values never leak on Esc
      window.setTimeout(() => {
        dialog.returnValue = '';
      }, 0);
    });
  }

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) dialog.close();
      });
    }
  }
}

// ==================== EVENT WIRING ====================
function bindEvents() {
  // Primary nav tabs
  for (const tab of document.querySelectorAll('.nav-tab')) {
    tab.addEventListener('click', () => setActiveView(tab.dataset.view, true));
  }

  // Drill mode pills
  for (const btn of document.querySelectorAll('.session-toolbar .pill-btn')) {
    btn.addEventListener('click', () => {
      ui.drillMode = btn.dataset.mode;
      renderDrillView();
    });
  }

  document.getElementById('drill-subject-select').addEventListener('change', (e) => {
    ui.drillSubject = e.target.value;
    ui.drillTopic = 'all';
    populateTopicSelect(document.getElementById('drill-topic-select'), ui.drillSubject, true);
  });

  document.getElementById('drill-topic-select').addEventListener('change', (e) => {
    ui.drillTopic = e.target.value;
  });

  document.getElementById('start-drill-btn').addEventListener('click', () => startSession());

  document.getElementById('drill-timer-toggle').addEventListener('change', (e) => {
    const profile = getActiveProfile(state);
    profile.timedMode = e.target.checked;
    persist();
    if (ui.session && !ui.session.completed) {
      if (profile.timedMode && !ui.session.answered) {
        ui.session.questionStartedAt = Date.now();
      }
      renderDrillView();
    }
    announce(profile.timedMode ? '11+ pacing timer enabled.' : '11+ pacing timer turned off.');
  });

  // Radar filters & buttons
  for (const chip of document.querySelectorAll('.filter-chip')) {
    chip.addEventListener('click', () => {
      ui.radarSubject = chip.dataset.radarSubject;
      renderRadarView();
    });
  }

  document.getElementById('radar-build-pack-btn').addEventListener('click', () => {
    ui.currentPack = null;
    setActiveView('pack', true);
  });

  // Weekly Pack controls
  document.getElementById('pack-count-select').addEventListener('change', (e) => {
    ui.packCount = Number(e.target.value) || 15;
    ui.currentPack = null;
    renderPackView();
  });

  document.getElementById('pack-print-mode-select').addEventListener('change', (e) => {
    ui.packPrintMode = e.target.value;
    renderPackView();
  });

  for (const btn of document.querySelectorAll('.pack-mode-toggle .pill-btn')) {
    btn.addEventListener('click', () => {
      ui.packPreview = btn.dataset.packPreview;
      renderPackView();
    });
  }

  document.getElementById('pack-shuffle-btn').addEventListener('click', () => {
    ui.packSeed += 1;
    ui.currentPack = null;
    renderPackView();
    announce('Generated a fresh weekly pack shuffle.');
  });

  document.getElementById('pack-print-btn').addEventListener('click', () => {
    window.print();
  });

  // Record Paper Pack dialog
  const recordPackDialog = document.getElementById('record-pack-dialog');
  document.getElementById('pack-record-btn').addEventListener('click', () => {
    renderRecordPackDialog();
    recordPackDialog.showModal();
  });
  document.getElementById('cancel-record-pack-btn').addEventListener('click', () => {
    recordPackDialog.close();
  });
  document.getElementById('record-all-right-btn').addEventListener('click', () => {
    for (const input of document.querySelectorAll('#record-pack-list input[value="correct"]')) {
      input.checked = true;
    }
  });
  document.getElementById('record-all-skip-btn').addEventListener('click', () => {
    for (const input of document.querySelectorAll('#record-pack-list input[value="skip"]')) {
      input.checked = true;
    }
  });
  document.getElementById('record-pack-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const pack = ensureCurrentPack();
    const outcomes = {};
    for (const input of document.querySelectorAll('#record-pack-list input:checked')) {
      outcomes[input.dataset.questionId] = input.value;
    }
    const profile = getActiveProfile(state);
    const todayIso = getToday();
    const { nextCards, total, correct, weakTopics } = applyPaperPackResults({
      cards: profile.cards,
      items: pack.items,
      outcomes,
      todayIso
    });
    if (total === 0) {
      announce('Mark at least one question as Right or Missed to save results.');
      return;
    }
    profile.cards = nextCards;
    profile.sessionHistory.unshift({
      date: todayIso,
      mode: 'paper-pack',
      total,
      correct,
      avgSeconds: null,
      weakTopics
    });
    profile.sessionHistory = profile.sessionHistory.slice(0, 40);
    updateStreak(profile, todayIso);
    ui.currentPack = null;
    persist();
    recordPackDialog.close();
    refreshCurrentView();
    announce(`Saved paper pack score: ${correct} out of ${total}.`);
  });

  // Dialog openers
  const parentDeskDialog = document.getElementById('parent-desk-dialog');
  const logMistakeDialog = document.getElementById('log-mistake-dialog');
  const confirmResetDialog = document.getElementById('confirm-reset-dialog');

  document.getElementById('open-parent-desk-btn').addEventListener('click', () => {
    setBackupFeedback('');
    renderParentDesk();
    parentDeskDialog.showModal();
  });

  const openMistake = () => {
    document.getElementById('log-mistake-form').reset();
    const subjectSelect = document.getElementById('mistake-subject');
    populateTopicSelect(document.getElementById('mistake-topic'), subjectSelect.value, false);
    logMistakeDialog.showModal();
  };

  document.getElementById('open-log-mistake-btn').addEventListener('click', openMistake);
  document.getElementById('radar-log-btn').addEventListener('click', openMistake);

  document.getElementById('cancel-mistake-btn').addEventListener('click', () => {
    logMistakeDialog.close();
  });

  document.getElementById('mistake-subject').addEventListener('change', (e) => {
    populateTopicSelect(document.getElementById('mistake-topic'), e.target.value, false);
  });

  document.getElementById('log-mistake-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const source = document.getElementById('mistake-source').value.trim();
    const subject = document.getElementById('mistake-subject').value;
    const topic = document.getElementById('mistake-topic').value;
    const note = document.getElementById('mistake-note').value.trim();
    if (!source) return;

    const profile = getActiveProfile(state);
    profile.externalMistakes.unshift({
      id: `ext-${Date.now()}`,
      subject,
      topic,
      source: source.slice(0, 80),
      note: note.slice(0, 240),
      createdAt: getToday(),
      resolved: false
    });
    ui.currentPack = null;
    persist();
    logMistakeDialog.close();
    refreshCurrentView();
    announce(`Logged mistake for ${TOPIC_MAP.get(topic)?.label || topic}.`);
  });

  // Parent Desk forms
  document.getElementById('edit-profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const profile = getActiveProfile(state);
    const name = document.getElementById('edit-profile-name').value.trim();
    if (!name) return;
    const prevYear = profile.yearGroup;
    profile.name = name.slice(0, 40);
    profile.yearGroup = document.getElementById('edit-profile-year').value;
    profile.dailyGoal = Number(document.getElementById('edit-profile-goal').value) || 10;
    if (prevYear !== profile.yearGroup) {
      ui.currentPack = null;
      ui.session = null;
    }
    persist();
    renderParentDesk();
    refreshCurrentView();
    announce(`Updated profile for ${profile.name}.`);
  });

  const confirmDeleteProfileDialog = document.getElementById('confirm-delete-profile-dialog');
  confirmDeleteProfileDialog.addEventListener('close', () => {
    if (confirmDeleteProfileDialog.returnValue === 'confirm' && ui.pendingDeleteProfileId) {
      const targetId = ui.pendingDeleteProfileId;
      if (state.profiles.length > 1 && targetId !== state.activeProfileId) {
        const removed = state.profiles.find((p) => p.id === targetId);
        state.profiles = state.profiles.filter((p) => p.id !== targetId);
        persist();
        renderParentDesk();
        refreshCurrentView();
        announce(`Deleted profile ${removed?.name || ''}.`);
      }
    }
    ui.pendingDeleteProfileId = null;
  });

  document.getElementById('add-profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('new-profile-name');
    const yearInput = document.getElementById('new-profile-year');
    const name = nameInput.value.trim();
    if (!name) return;

    const newProfile = createEmptyProfile({
      id: `profile-${Date.now()}`,
      name,
      yearGroup: yearInput.value
    });
    clearDrillTimer();
    state.profiles.push(newProfile);
    state.activeProfileId = newProfile.id;
    ui.session = null;
    ui.currentPack = null;
    persist();
    nameInput.value = '';
    renderParentDesk();
    refreshCurrentView();
    announce(`Added and switched to ${newProfile.name}.`);
  });

  document.getElementById('theme-select').addEventListener('change', (e) => {
    state.theme = e.target.value;
    persist();
    applyThemeAndReadingPrefs();
  });

  document.getElementById('dyslexia-toggle').addEventListener('change', (e) => {
    state.dyslexiaFont = e.target.checked;
    persist();
    applyThemeAndReadingPrefs();
  });

  document.getElementById('export-backup-btn').addEventListener('click', () => {
    const json = exportBackup(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `studyspark-backup-${getToday()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setBackupFeedback('Backup downloaded.', false);
  });

  document.getElementById('import-backup-file').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      restoreFromRawJson(text);
    } catch {
      setBackupFeedback('Could not read the selected file.', true);
    } finally {
      e.target.value = '';
    }
  });

  document.getElementById('restore-paste-btn').addEventListener('click', () => {
    const text = document.getElementById('import-backup-paste').value;
    restoreFromRawJson(text);
  });

  document.getElementById('open-confirm-reset-btn').addEventListener('click', () => {
    const profile = getActiveProfile(state);
    document.getElementById('confirm-reset-copy').textContent =
      `This clears all drill progress, streaks and logged mistakes for ${profile.name}. Download a backup first if you might want them later.`;
    confirmResetDialog.showModal();
  });

  confirmResetDialog.addEventListener('close', () => {
    if (confirmResetDialog.returnValue === 'confirm') {
      const profile = getActiveProfile(state);
      clearDrillTimer();
      profile.cards = {};
      profile.externalMistakes = [];
      profile.sessionHistory = [];
      profile.streak = { count: 0, lastCompletedDate: null };
      ui.session = null;
      ui.currentPack = null;
      persist();
      renderParentDesk();
      refreshCurrentView();
      announce(`Reset progress for ${profile.name}.`);
    }
  });

  // Keyboard shortcuts during active drill
  document.addEventListener('keydown', (e) => {
    if (ui.view !== 'drill' || !ui.session || ui.session.completed) return;
    if (document.querySelector('dialog[open]')) return;
    const tag = e.target?.tagName?.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'summary') return;

    if (!ui.session.answered && ['1', '2', '3', '4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (idx < ui.session.items[ui.session.index].options.length) {
        e.preventDefault();
        handleAnswer(idx);
      }
    } else if (ui.session.answered && e.key === 'Enter' && tag !== 'button' && tag !== 'a') {
      e.preventDefault();
      advanceSession();
    }
  });
}

// ==================== BOOT ====================
function init() {
  applyThemeAndReadingPrefs();
  initSelectors();
  installDialogFallbacks();
  bindEvents();
  setActiveView('drill', false);

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

init();
