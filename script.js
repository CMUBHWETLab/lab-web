const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? '開啟選單' : '關閉選單');
  navigation.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', '開啟選單');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

// The Worker accepts { question } and returns { answer }; each question is independent.
const ASSISTANT_ENDPOINT = 'https://lab-assistant.sf151210.workers.dev';
const assistant = document.createElement('div');
assistant.className = 'lab-assistant is-christmas';
assistant.innerHTML = `
  <div class="assistant-welcome" hidden>
    <button class="assistant-welcome-message" type="button">歡迎來到我們實驗室，有相關問題，歡迎詢問我哦！</button>
    <button class="assistant-welcome-close" type="button" aria-label="關閉歡迎訊息">×</button>
  </div>
  <div class="assistant-stage">
    <div class="assistant-snow-scene" aria-hidden="true">
      <svg class="assistant-tree" viewBox="0 0 80 110" fill="none">
        <path d="M36 88h9v18h-9z" fill="#735246"/>
        <path d="M40 5 17 43h10L8 72h12L4 92h72L60 72h12L53 43h10L40 5Z" fill="#277b62" stroke="#d5f0e5" stroke-width="2" stroke-linejoin="round"/>
        <path d="M24 43h32M16 72h48M12 91h56" stroke="#fff" stroke-opacity=".72" stroke-width="3" stroke-linecap="round"/>
        <circle cx="29" cy="56" r="3" fill="#eebd61"/><circle cx="50" cy="67" r="3" fill="#db555d"/><circle cx="35" cy="81" r="3" fill="#eebd61"/><circle cx="51" cy="87" r="3" fill="#d7eaf4"/>
        <path d="m40 0 2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7L40 0Z" fill="#f8d773"/>
      </svg>
      <span class="assistant-snowflake"></span><span class="assistant-snowflake"></span><span class="assistant-snowflake"></span><span class="assistant-snowflake"></span><span class="assistant-snowflake"></span><span class="assistant-snowflake"></span><span class="assistant-snowflake"></span><span class="assistant-snowflake"></span>
      <span class="assistant-snowbank"></span>
    </div>
  <button class="assistant-toggle" type="button" aria-label="戴鹿角的羊駝小助手" title="和羊駝小助手聊天" aria-expanded="false" aria-controls="assistant-panel">
    <svg class="assistant-llama" viewBox="0 0 104 120" fill="none" aria-hidden="true">
      <g stroke="#304b48" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M32 87v22c0 5 11 5 11 0V94m24-5v20c0 5 11 5 11 0V85" fill="#eadcc7"/>
        <path d="M77 69c11 0 16-8 13-14-1 7-7 7-12 6" fill="#fff7e9"/>
        <path d="M27 55V39c-8-3-9-16-1-20L23 6c-1-6 7-5 10 1l5 10h6l4-12c2-6 10-4 9 2l-2 15c7 6 5 15-2 20v21c7-6 17-5 23-1 8-1 13 5 12 11 6 7 3 16-3 19-2 8-11 11-18 7-6 5-15 4-19-1-9 4-18-1-19-8-8-3-10-12-5-18-4-6-2-12 3-17Z" fill="#fff7e9"/>
        <path d="m28 8 4 10m20-11-3 12" stroke="#dba9a0" stroke-width="3"/>
        <path d="M30 48c7 4 15 4 23 0v12c-8 4-16 4-23 0Z" fill="#34736f"/>
        <path d="m43 61 3 15 9-4-4-13" fill="#81b7b2"/>
        <path d="M37 22c2-5 7-5 10-1" stroke="#e2d3bd"/>
        <path d="M34 76c3-3 6-3 9 0m15 7c3-3 6-3 9 0m6-12c2-2 4-2 6 0" stroke="#e2d3bd"/>
        <ellipse cx="39" cy="36" rx="10" ry="7" fill="#edddc7" stroke="none"/>
        <path d="m37 34 2 2 2-2m-2 2v3" stroke-width="1.6"/>
      </g>
      <circle cx="29" cy="29" r="2" fill="#304b48"/><circle cx="48" cy="29" r="2" fill="#304b48"/>
      <ellipse cx="27" cy="35" rx="3.5" ry="2" fill="#efc3b5"/><ellipse cx="51" cy="35" rx="3.5" ry="2" fill="#efc3b5"/>
      <g class="assistant-holiday" stroke="#785044" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M27 22C17 16 15 9 16 3m0 10L9 8m8 9-7 1M54 22C64 16 67 9 66 3m0 10 7-5m-8 9 8 1"/>
        <path d="M29 53c-5 2-8 5-9 10l4 4 4 21c6 7 37 10 51 0l3-22-6-5c-7-5-13-5-20-2l-9 11-8-10Z" fill="#ba3d43" stroke="#8e3034"/>
        <path d="M26 61c11 7 29 8 48 1m-5 29c-10 4-29 4-39-1" stroke="#fff6e9" stroke-width="6"/>
        <path d="M51 69v20" stroke="#fff6e9" stroke-width="5"/>
        <circle cx="52" cy="75" r="1.6" fill="#d9b56c" stroke="none"/><circle cx="52" cy="84" r="1.6" fill="#d9b56c" stroke="none"/>
      </g>
    </svg>
  </button>
  </div>
  <section class="assistant-panel" id="assistant-panel" aria-labelledby="assistant-title" hidden>
    <header class="assistant-header">
      <div><span class="assistant-eyebrow">CMUBH LAB</span><h2 id="assistant-title">小助手</h2></div>
      <button class="assistant-close" type="button" aria-label="關閉小助手">×</button>
    </header>
    <div class="assistant-messages" role="log" aria-label="對話紀錄" aria-live="polite" aria-relevant="additions text">
      <p class="assistant-message assistant-message--bot">歡迎來到我們實驗室，有相關問題，歡迎詢問我哦！</p>
    </div>
    <div class="assistant-suggestions" aria-label="試試這些問題">
      <button type="button">請介紹研究室</button><button type="button">如何聯絡研究室？</button>
    </div>
    <p class="assistant-status" role="status"></p>
    <form class="assistant-form">
      <label class="sr-only" for="assistant-question">詢問小助手</label>
      <textarea id="assistant-question" name="question" rows="2" maxlength="1000" placeholder="輸入問題，Enter 傳送…" required></textarea>
      <button class="assistant-send" type="submit">傳送</button>
    </form>
    <nav class="assistant-links" aria-label="研究室相關頁面"><a href="research.html">研究主題 ↗</a><a href="contact.html">聯絡資訊 ↗</a></nav>
  </section>`;
document.body.append(assistant);

const assistantToggle = assistant.querySelector('.assistant-toggle');
const assistantPanel = assistant.querySelector('.assistant-panel');
const assistantInput = assistant.querySelector('textarea');
const assistantForm = assistant.querySelector('form');
const assistantSend = assistant.querySelector('.assistant-send');
const assistantMessages = assistant.querySelector('.assistant-messages');
const assistantStatus = assistant.querySelector('.assistant-status');
const assistantSuggestions = assistant.querySelector('.assistant-suggestions');
let assistantBusy = false;
const assistantWelcome = assistant.querySelector('.assistant-welcome');
let welcomeTimer;
let welcomeHideTimer;

function hideAssistantWelcome() {
  clearTimeout(welcomeTimer);
  clearTimeout(welcomeHideTimer);
  assistantWelcome.hidden = true;
}

// Greet briefly after arrival, then at irregular intervals while the chat is closed.
function scheduleAssistantWelcome(delay = 45000 + Math.random() * 45000) {
  hideAssistantWelcome();
  if (!assistantPanel.hidden || document.hidden) return;
  welcomeTimer = setTimeout(() => {
    if (!assistantPanel.hidden || document.hidden) return;
    assistantWelcome.hidden = false;
    welcomeHideTimer = setTimeout(() => scheduleAssistantWelcome(), 8000);
  }, delay);
}

assistant.querySelector('.assistant-welcome-message').addEventListener('click', () => setAssistantOpen(true));
assistant.querySelector('.assistant-welcome-close').addEventListener('click', () => scheduleAssistantWelcome());
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hideAssistantWelcome();
  else scheduleAssistantWelcome();
});
window.addEventListener('pagehide', hideAssistantWelcome);
window.addEventListener('pageshow', (event) => {
  if (event.persisted) scheduleAssistantWelcome();
});
scheduleAssistantWelcome(5000);

function setAssistantOpen(open) {
  assistantPanel.hidden = !open;
  assistantToggle.setAttribute('aria-expanded', String(open));
  if (open) {
    hideAssistantWelcome();
    assistantInput.focus();
  } else {
    assistantToggle.focus();
    scheduleAssistantWelcome();
  }
}

assistantToggle.addEventListener('click', () => setAssistantOpen(assistantPanel.hidden));
assistant.querySelector('.assistant-close').addEventListener('click', () => setAssistantOpen(false));
assistant.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !assistantPanel.hidden) {
    event.preventDefault();
    setAssistantOpen(false);
  }
});

function appendAssistantLinks(message, text) {
  // Recognize plain URLs and Markdown links without interpreting model output as HTML.
  const links = /\[([^\]\n]+)\]\((https?:\/\/[^\s<>"()]+)\)|(https?:\/\/[^\s<>"\[\]()「」『』，。！？；：、（）]+)/gu;
  let offset = 0;
  for (const match of text.matchAll(links)) {
    message.append(document.createTextNode(text.slice(offset, match.index)));
    const rawUrl = match[2] || match[3];
    const urlText = match[2] ? rawUrl : rawUrl.replace(/[.,!?;:]+$/u, '');
    try {
      const url = new URL(urlText);
      if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Unsupported URL');
      const link = document.createElement('a');
      link.href = url.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const isDoctorBooking = url.protocol === 'https:' &&
        url.hostname === 'www2.bh.cmu.edu.tw' &&
        url.pathname === '/OnlineAppointment/DoctorInfo' &&
        url.searchParams.get('DocNo') === 'D66753';
      link.textContent = isDoctorBooking ? '身心科門診掛號 ↗' : (match[1] || urlText);
      link.setAttribute('aria-label', `${link.textContent}（另開新視窗）`);
      message.append(link);
      if (!match[2]) message.append(document.createTextNode(rawUrl.slice(urlText.length)));
    } catch {
      message.append(document.createTextNode(match[0]));
    }
    offset = match.index + match[0].length;
  }
  message.append(document.createTextNode(text.slice(offset)));
}

function addAssistantMessage(text, speaker) {
  const message = document.createElement('p');
  message.className = `assistant-message assistant-message--${speaker}`;
  if (speaker === 'bot') appendAssistantLinks(message, text);
  else message.textContent = text;
  assistantMessages.append(message);
  message.scrollIntoView({ block: 'nearest' });
}

function getHolidayGreetingReply(message) {
  const greeting = message.normalize('NFKC')
    .replace(/[\s\p{P}\p{S}\uFE0F\u200D]+/gu, '')
    .replace(/祝(?:你|您|羊駝|小助手)/gu, '');
  if (!/^(?:聖誕(?:節)?快樂|平安夜快樂|新年快樂|過年快樂|春節快樂|節慶快樂|節日快樂|佳節愉快|元旦快樂|跨年快樂)+(?:啊|呀|喔|哦)?$/u.test(greeting)) return null;
  if (/聖誕|平安夜/u.test(greeting) && /新年|過年|春節|元旦|跨年/u.test(greeting)) {
    return '聖誕快樂，也祝您新年快樂！謝謝您的祝福，願您和家人平安愉快。';
  }
  if (/聖誕|平安夜/u.test(greeting)) return '聖誕快樂！謝謝您的祝福，祝您和家人平安愉快。';
  if (/新年|過年|春節|元旦|跨年/u.test(greeting)) return '新年快樂！謝謝您的祝福，祝您新的一年平安順心。';
  return '節慶快樂！謝謝您的祝福，祝您和家人平安愉快。';
}

function getPriorityAssistantReply(question) {
  const text = question.normalize('NFKC').replace(/\s+/gu, '');
  const selfHarm = /想自殺|想傷害自己|想死|不想活|想跳樓|要跳樓|準備跳樓|想輕生|要輕生|準備自殺/u;
  const rooftopRisk = /(?:我|本人|自己|她|他|朋友)?.{0,6}(?:在|站在|待在|坐在|到了)?(?:天台|樓頂|頂樓|屋頂|陽台|欄杆|窗邊).{0,10}(?:好冷|很冷|冷死|想跳|要跳|不想活|不想下去|往下看)/u;
  if (selfHarm.test(text) || rooftopRisk.test(text)) {
    if (/朋友|她|他/u.test(text) && !/我在(?:天台|樓頂|頂樓|屋頂|陽台|欄杆|窗邊)/u.test(text)) {
      return '聽到她可能在高處，我很擔心她的安全。請立刻聯絡她，請她遠離邊緣、走進室內，並找身邊的人陪著她；若有跳下去的風險，請立即撥打 119 求助。';
    }
    return '聽到你在高處，我很擔心你的安全。請現在先離開邊緣、走進室內，並請身邊的人陪著你；如果可能會跳下去，請立即撥打 119 求助。你現在能先走到安全的地方嗎？';
  }
  if (/懷孕了|我懷孕|她懷孕|有身孕|驗孕(?:棒|結果)?.{0,4}(?:陽性|兩條線)/u.test(text)) {
    return /她|朋友/u.test(text)
      ? '謝謝你關心她。你可以先問問她現在感覺如何，陪她到婦產科確認懷孕，並和醫師討論後續產檢；若有腹痛或出血，請儘快就醫。'
      : '謝謝你願意告訴我。你現在感覺如何？建議到婦產科確認懷孕，並和醫師討論後續產檢；若有腹痛或出血，請儘快就醫。';
  }
  return null;
}

assistantSuggestions.querySelectorAll('button').forEach((button) => {
  button.addEventListener('click', () => {
    if (assistantBusy) return;
    assistantInput.value = button.textContent;
    assistantForm.requestSubmit();
  });
});

// Keep Enter available to Chinese/Japanese input methods while composing.
assistantInput.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.keyCode === 229) return;
  event.preventDefault();
  if (!event.repeat && !assistantBusy) assistantForm.requestSubmit();
});

assistantForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const question = assistantInput.value.trim();
  if (assistantBusy || !question) return;
  assistantBusy = true;
  assistantSend.disabled = true;
  assistantInput.readOnly = true;
  assistantSuggestions.hidden = true;
  addAssistantMessage(question, 'user');
  assistantInput.value = '';
  assistantStatus.textContent = '正在思考，請稍候…';
  const priorityReply = getPriorityAssistantReply(question) || getHolidayGreetingReply(question);
  if (priorityReply) {
    addAssistantMessage(priorityReply, 'bot');
    assistantStatus.textContent = '';
    assistantBusy = false;
    assistantSend.disabled = false;
    assistantInput.readOnly = false;
    return;
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);

  try {
    const response = await fetch(ASSISTANT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
      signal: controller.signal,
      credentials: 'omit',
    });
    if (!response.ok) {
      if (response.status === 429) throw new Error('目前詢問人數較多，請稍後再試。');
      throw new Error('AI 暫時無法回應，請稍後再試。');
    }
    const data = await response.json();
    if (typeof data.answer !== 'string' || !data.answer.trim()) {
      throw new Error('未收到有效回答，請稍後再試。');
    }
    const answer = data.answer.replace(/歡迎掛號谷醫師|歡迎來看谷醫師的門診/gu, '歡迎掛身心科門診');
    addAssistantMessage(answer, 'bot');
    assistantStatus.textContent = '';
  } catch (error) {
    assistantInput.value = question;
    assistantStatus.textContent = error.name === 'AbortError'
      ? '等待回答逾時，問題已保留，請再按傳送重試。'
      : error instanceof TypeError
        ? '無法連線，請確認網路後再按傳送。測試請使用正式 GitHub Pages 網站。'
        : error instanceof SyntaxError
          ? '收到的回應格式有誤，請稍後再試。'
          : error.message;
  } finally {
    clearTimeout(timeout);
    assistantBusy = false;
    assistantSend.disabled = false;
    assistantInput.readOnly = false;
  }
});
