const dialog = document.getElementById('folder-dialog');
const content = document.getElementById('folder-content');
const title = document.getElementById('folder-dialog-title');
const names = { camel: '01 / 内容运营', yuncai: '02 / AI 应用落地实践', xhs: '03 / 个人账号运营', agent: '04 / Data Agent', about: '关于我' };
const previewTitles = {
  camel: '星驼 · 企业 AI 内容运营',
  yuncai: '云璨 · AI 应用落地实践',
  xhs: '小红书 · 个人账号与拼团',
  agent: 'Data Agent · 智能问数'
};
const previewPoints = {
  camel: ['内容策划', '多平台执行', '数据复盘'],
  yuncai: ['RAG 知识库', 'Bad Case 测试', '端到端测试'],
  xhs: ['内容运营', '用户偏好投票', '拼团活动'],
  agent: ['自然语言问数', 'SQL 校验', '测试验证']
};
const previewImages = {
  camel: './assets/folder-mint.png',
  yuncai: './assets/folder-lavender.png',
  xhs: './assets/folder-white.png',
  agent: './assets/folder-blue.png'
};
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let origin = null;
let trigger = null;
let openingFolder = false;
let closingTimer = null;

function makePreview(key, section, button) {
  const preview = document.createElement('div');
  preview.className = 'folder-preview';
  const art = document.createElement('div');
  art.className = 'folder-preview-art';
  const image = document.createElement('img');
  image.src = button.querySelector('.folder-image')?.getAttribute('src') || previewImages[key];
  image.alt = '';
  art.append(image);

  const copy = document.createElement('div');
  copy.className = 'folder-preview-copy';
  const eyebrow = document.createElement('span');
  eyebrow.className = 'folder-preview-eyebrow';
  eyebrow.textContent = names[key];
  const heading = document.createElement('h2');
  heading.textContent = previewTitles[key];
  const description = document.createElement('p');
  description.textContent = section.querySelector('.title-row > p')?.textContent || '';
  const points = document.createElement('ul');
  points.className = 'folder-preview-points';
  previewPoints[key].forEach(point => {
    const item = document.createElement('li');
    item.textContent = point;
    points.append(item);
  });
  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'folder-preview-more';
  more.textContent = '查看详情 ↗';
  more.addEventListener('click', () => {
    preview.hidden = true;
    section.hidden = false;
    dialog.classList.add('is-detail');
    content.scrollTop = 0;
    document.getElementById('close-folder').focus();
  });
  copy.append(eyebrow, heading, description, points, more);
  preview.append(art, copy);
  return preview;
}

function openFolder(key, button) {
  const section = document.getElementById(key);
  if (!section || !dialog || dialog.open || openingFolder) return;
  openingFolder = true;
  trigger = button;
  const fromDesk = button.classList.contains('folder-item');
  if (fromDesk) button.classList.add('is-opening');
  const rect = button.getBoundingClientRect();
  dialog.style.setProperty('--folder-dx', `${rect.left + rect.width / 2 - innerWidth / 2}px`);
  dialog.style.setProperty('--folder-dy', `${rect.top + rect.height / 2 - innerHeight / 2}px`);
  window.setTimeout(() => {
    origin = { section, parent: section.parentNode, next: section.nextSibling };
    title.textContent = names[key];
    dialog.classList.toggle('is-about', key === 'about');
    if (key !== 'about') {
      section.hidden = true;
      content.append(makePreview(key, section, button));
    }
    content.append(section);
    dialog.showModal();
    content.scrollTop = 0;
    openingFolder = false;
    document.getElementById('close-folder').focus();
  }, fromDesk && !reduceMotion.matches ? 150 : 0);
}

function closeFolder() {
  if (!dialog.open || dialog.classList.contains('is-closing')) return;
  if (reduceMotion.matches) {
    dialog.close();
    return;
  }
  dialog.classList.add('is-closing');
  closingTimer = window.setTimeout(() => dialog.close(), 280);
}

document.querySelectorAll('[data-open]').forEach(button => {
  button.addEventListener('click', () => openFolder(button.dataset.open, button));
});

document.getElementById('close-folder').addEventListener('click', closeFolder);
dialog.addEventListener('click', event => {
  if (event.target === dialog) closeFolder();
});
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeFolder();
});
dialog.addEventListener('close', () => {
  window.clearTimeout(closingTimer);
  content.querySelector('.folder-preview')?.remove();
  if (origin) {
    origin.section.hidden = false;
    origin.parent.insertBefore(origin.section, origin.next);
    origin = null;
  }
  dialog.classList.remove('is-closing', 'is-detail', 'is-about');
  if (trigger) {
    trigger.classList.remove('is-opening');
    trigger.focus();
  }
  trigger = null;
});

const videoDialog = document.getElementById('video-dialog');
function setFocusOrigin(target, source) {
  const rect = source.getBoundingClientRect();
  target.style.setProperty('--focus-dx', `${rect.left + rect.width / 2 - innerWidth / 2}px`);
  target.style.setProperty('--focus-dy', `${rect.top + rect.height / 2 - innerHeight / 2}px`);
}
const videoNotes = [...videoDialog.querySelectorAll('.video-note')];
function setVideoNoteOpen(note, open) {
  note.classList.toggle('is-open', open);
  note.querySelector('.video-note-toggle').setAttribute('aria-expanded', String(open));
  note.querySelector('.video-note-action').textContent = open ? '收起 −' : '展开 +';
  const body = note.querySelector('.video-note-body');
  body.inert = !open;
  body.setAttribute('aria-hidden', String(!open));
  if (!open) note.querySelector('video').pause();
}
videoNotes.forEach(note => {
  note.querySelector('.video-note-toggle').addEventListener('click', () => {
    const opening = !note.classList.contains('is-open');
    videoNotes.forEach(other => setVideoNoteOpen(other, other === note && opening));
  });
});
const travelTrigger = document.getElementById('open-travel');
travelTrigger.addEventListener('click', () => {
  setFocusOrigin(videoDialog, travelTrigger);
  videoDialog.showModal();
});
document.getElementById('close-video').addEventListener('click', () => videoDialog.close());
videoDialog.addEventListener('click', event => {
  if (event.target === videoDialog) videoDialog.close();
});
videoDialog.addEventListener('close', () => {
  videoDialog.querySelectorAll('video').forEach(video => video.pause());
  travelTrigger.focus();
});

const resumeDialog = document.getElementById('resume-dialog');
let resumeTrigger = null;
let resumeOpening = false;
document.querySelectorAll('[data-resume-open]').forEach(button => {
  button.addEventListener('click', () => {
    if (resumeDialog.open || resumeOpening) return;
    resumeOpening = true;
    resumeTrigger = button;
    setFocusOrigin(resumeDialog, button);
    const fromDesk = button.classList.contains('desk-book');
    if (fromDesk) button.classList.add('is-opening');
    window.setTimeout(() => {
      resumeDialog.showModal();
      resumeOpening = false;
      document.getElementById('close-resume').focus();
    }, fromDesk && !reduceMotion.matches ? 130 : 0);
  });
});
document.getElementById('close-resume').addEventListener('click', () => resumeDialog.close());
resumeDialog.addEventListener('click', event => {
  if (event.target === resumeDialog) resumeDialog.close();
});
resumeDialog.addEventListener('close', () => {
  resumeTrigger?.classList.remove('is-opening');
  resumeTrigger?.focus();
  resumeTrigger = null;
});

const deskAudio = document.getElementById('desk-audio');
const musicToggle = document.getElementById('music-toggle');
function syncMusicButton() {
  const playing = !deskAudio.paused && !deskAudio.ended;
  musicToggle.classList.toggle('is-playing', playing);
  musicToggle.setAttribute('aria-pressed', String(playing));
  musicToggle.setAttribute('aria-label', playing ? '暂停桌面音乐' : '播放桌面音乐');
  musicToggle.title = playing ? '暂停音乐' : '播放音乐';
}
musicToggle.addEventListener('click', async () => {
  if (deskAudio.paused) {
    try { await deskAudio.play(); } catch { musicToggle.title = '音频播放失败'; }
  } else {
    deskAudio.pause();
  }
  syncMusicButton();
});
deskAudio.addEventListener('play', syncMusicButton);
deskAudio.addEventListener('pause', syncMusicButton);
deskAudio.addEventListener('ended', syncMusicButton);

const emailButton = document.getElementById('copy-email');
const emailStatus = document.getElementById('copy-email-status');
let emailStatusTimer = null;
emailButton.addEventListener('click', async () => {
  const address = 'yiii051213@gmail.com';
  let copied = false;
  try {
    await navigator.clipboard.writeText(address);
    copied = true;
  } catch {
    const field = document.createElement('textarea');
    field.value = address;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    } finally {
      field.remove();
    }
  }
  emailStatus.textContent = copied ? '已复制邮箱' : `请手动复制：${address}`;
  emailButton.classList.toggle('copied', copied);
  window.clearTimeout(emailStatusTimer);
  emailStatusTimer = window.setTimeout(() => {
    emailStatus.textContent = '';
    emailButton.classList.remove('copied');
  }, 3000);
});

const keyboard = document.querySelector('.keyboard-object');
keyboard.dataset.level = '1';
keyboard.querySelectorAll('.keyboard-key').forEach(key => {
  key.addEventListener('click', () => {
    keyboard.querySelector('.keyboard-key.is-active')?.classList.remove('is-active');
    key.classList.add('is-active');
  });
});

const dimmer = keyboard.querySelector('.keyboard-dimmer');
const brightnessNames = ['灯光最弱', '灯光正常', '灯光最亮'];
function setBrightness(level) {
  const next = Math.max(0, Math.min(2, level));
  keyboard.dataset.level = String(next);
  dimmer.setAttribute('aria-valuenow', String(next));
  dimmer.setAttribute('aria-valuetext', brightnessNames[next]);
}
function updateBrightnessFromPointer(event) {
  const rect = dimmer.getBoundingClientRect();
  const position = Math.max(0, Math.min(0.999, (event.clientY - rect.top) / rect.height));
  setBrightness(2 - Math.floor(position * 3));
}
let draggingDimmer = false;
dimmer.addEventListener('pointerdown', event => {
  draggingDimmer = true;
  dimmer.setPointerCapture(event.pointerId);
  updateBrightnessFromPointer(event);
});
dimmer.addEventListener('pointermove', event => {
  if (draggingDimmer) updateBrightnessFromPointer(event);
});
function endDimmerDrag() { draggingDimmer = false; }
dimmer.addEventListener('pointerup', endDimmerDrag);
dimmer.addEventListener('pointercancel', endDimmerDrag);
dimmer.addEventListener('keydown', event => {
  const current = Number(keyboard.dataset.level);
  const next = {
    ArrowUp: current + 1,
    ArrowRight: current + 1,
    ArrowDown: current - 1,
    ArrowLeft: current - 1,
    Home: 0,
    End: 2
  }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  setBrightness(next);
});

// Keep light movement separate from hover and click states on each object.
const movingLightPreference = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const litObjects = [...document.querySelectorAll('.folder-item, .donut-object, .keyboard-object, .desk-book')];
let lightFrame = 0;
let lightPointer = null;

function paintMovingLight() {
  lightFrame = 0;
  if (!lightPointer || !movingLightPreference.matches) return;
  document.documentElement.style.setProperty('--ambient-x', `${lightPointer.x}px`);
  document.documentElement.style.setProperty('--ambient-y', `${lightPointer.y}px`);
  document.documentElement.style.setProperty('--ambient-opacity', '.82');
  for (const openDialog of document.querySelectorAll('dialog[open]')) {
    const dialogRect = openDialog.getBoundingClientRect();
    openDialog.style.setProperty('--ambient-local-x', `${lightPointer.x - dialogRect.left}px`);
    openDialog.style.setProperty('--ambient-local-y', `${lightPointer.y - dialogRect.top}px`);
  }
  const positions = litObjects.map(element => ({element, rect: element.getBoundingClientRect()}));
  for (const {element, rect} of positions) {
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = Math.max(-1, Math.min(1, (lightPointer.x - centerX) / (window.innerWidth * .45)));
    const y = Math.max(-1, Math.min(1, (lightPointer.y - centerY) / (window.innerHeight * .55)));
    element.style.setProperty('--light-x', `${(50 + x * 30).toFixed(1)}%`);
    element.style.setProperty('--light-y', `${(45 + y * 30).toFixed(1)}%`);
    element.style.setProperty('--light-opacity', String(Math.max(.15, .32 - Math.hypot(x, y) * .1)));
    element.style.setProperty('--shadow-x', `${(-x * 2.5).toFixed(1)}px`);
    element.style.setProperty('--shadow-y', `${(13 - y * 2).toFixed(1)}px`);
  }
}

function clearMovingLight() {
  lightPointer = null;
  if (lightFrame) window.cancelAnimationFrame(lightFrame);
  lightFrame = 0;
  document.documentElement.style.removeProperty('--ambient-opacity');
  for (const openDialog of document.querySelectorAll('dialog[open]')) {
    openDialog.style.removeProperty('--ambient-local-x');
    openDialog.style.removeProperty('--ambient-local-y');
  }
  for (const element of litObjects) {
    element.style.removeProperty('--light-opacity');
    element.style.removeProperty('--shadow-x');
    element.style.removeProperty('--shadow-y');
  }
}

window.addEventListener('pointermove', event => {
  if (!movingLightPreference.matches || event.pointerType !== 'mouse') return;
  lightPointer = {x: event.clientX, y: event.clientY};
  if (!lightFrame) lightFrame = window.requestAnimationFrame(paintMovingLight);
}, {passive: true});
document.addEventListener('pointerleave', clearMovingLight);
window.addEventListener('blur', clearMovingLight);
movingLightPreference.addEventListener('change', () => {
  if (!movingLightPreference.matches) clearMovingLight();
});

const cookingTrigger = document.getElementById('open-cooking');
const cookingDialog = document.getElementById('cooking-dialog');
const cookingLoading = document.getElementById('cooking-loading');
const cookingHistory = document.getElementById('cooking-history');
const cookingPercent = document.getElementById('cooking-percent');
const cookingProgress = document.getElementById('cooking-progress');
const cookingProgressBar = cookingDialog.querySelector('[role="progressbar"]');
let cookingFrame = 0;
let cookingFinishTimer = 0;
let cookingCloseTimer = 0;

function setCookingProgress(value) {
  cookingPercent.textContent = `${value}%`;
  cookingProgress.style.width = `${value}%`;
  cookingProgressBar.setAttribute('aria-valuenow', String(value));
}

function revealCookingHistory() {
  cookingLoading.hidden = true;
  cookingHistory.hidden = false;
  cookingDialog.setAttribute('aria-labelledby', 'cooking-history-title');
  cookingHistory.querySelector('.cooking-gallery').scrollLeft = 0;
  if (reduceMotion.matches) {
    cookingHistory.classList.add('is-revealed');
  } else {
    window.requestAnimationFrame(() => {
      if (cookingDialog.open && !cookingDialog.classList.contains('is-closing')) cookingHistory.classList.add('is-revealed');
    });
  }
}

function startCooking() {
  if (cookingDialog.open) return;
  setFocusOrigin(cookingDialog, cookingTrigger);
  cookingDialog.classList.remove('is-closing');
  cookingHistory.classList.remove('is-revealed');
  cookingHistory.hidden = true;
  cookingLoading.hidden = false;
  cookingDialog.setAttribute('aria-labelledby', 'cooking-title');
  setCookingProgress(0);
  cookingDialog.showModal();
  if (reduceMotion.matches) {
    setCookingProgress(100);
    revealCookingHistory();
    return;
  }
  const startedAt = performance.now();
  const duration = 1800;
  function tick(now) {
    const elapsed = Math.min(1, (now - startedAt) / duration);
    const eased = 1 - Math.pow(1 - elapsed, 2.4);
    setCookingProgress(Math.round(eased * 100));
    if (elapsed < 1) {
      cookingFrame = window.requestAnimationFrame(tick);
    } else {
      cookingFrame = 0;
      cookingFinishTimer = window.setTimeout(revealCookingHistory, 220);
    }
  }
  cookingFrame = window.requestAnimationFrame(tick);
}

function closeCooking() {
  if (!cookingDialog.open || cookingDialog.classList.contains('is-closing')) return;
  window.cancelAnimationFrame(cookingFrame);
  window.clearTimeout(cookingFinishTimer);
  cookingFrame = 0;
  cookingFinishTimer = 0;
  if (reduceMotion.matches) {
    cookingDialog.close();
    return;
  }
  cookingDialog.classList.add('is-closing');
  cookingHistory.classList.remove('is-revealed');
  cookingCloseTimer = window.setTimeout(() => cookingDialog.close(), 340);
}

cookingTrigger.addEventListener('click', startCooking);
document.getElementById('close-cooking').addEventListener('click', closeCooking);
cookingDialog.addEventListener('click', event => {
  if (event.target === cookingDialog) closeCooking();
});
cookingDialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeCooking();
});
cookingDialog.addEventListener('close', () => {
  window.cancelAnimationFrame(cookingFrame);
  window.clearTimeout(cookingFinishTimer);
  window.clearTimeout(cookingCloseTimer);
  cookingFrame = 0;
  cookingFinishTimer = 0;
  cookingCloseTimer = 0;
  cookingDialog.classList.remove('is-closing');
  cookingTrigger.focus();
});
