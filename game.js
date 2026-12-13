/* Feed Frenzy - Focus Feed magazine game */
(function () {
  'use strict';

  // ---------- Settings ----------
  var CONFIG = {
    gameSeconds: 180,
    speedBonusSeconds: 10,
    // Class leaderboard (Google Form "Feed Frenzy - Class Leaderboard")
    formAction: 'https://docs.google.com/forms/d/e/1FAIpQLSeQKE4BHGxqkLPK9RzrqzX80fHZZMlVicB2azuRbNB1KMBBtA/formResponse',
    fields: {
      nickname: 'entry.1423859889',
      score: 'entry.569269009',
      correct: 'entry.838606858'
    }
  };

  var POINTS = { correct: 100, source: 50, speed: 25, fakeShared: -150, trap: -50 };
  var STREAK_FOR_DOUBLE = 5;

  // ---------- Posts ----------
  var POSTS = [
    {
      name: 'Amazing Facts Daily', handle: '@amazingfacts_daily', color: '#d16244',
      text: 'Did you know? You can see the Great Wall of China from the Moon with your own eyes!',
      likes: '48.2K', shares: '12.1K', real: false,
      source: { account: 'Entertainment page, not verified', link: 'No link', date: 'No date', coverage: 'No' },
      why: 'Astronauts say you cannot see the wall from the Moon. NASA explained this in 2005.'
    },
    {
      name: 'Tech & Biz Weekly', handle: '@techbizweekly', color: '#1d2d44',
      text: 'In 2025, almost 98% of Meta\'s total revenue came from advertising.',
      likes: '3.4K', shares: '820', real: true,
      source: { account: 'Business news account, verified', link: 'sec.gov (Meta Form 10-K, 2025)', date: 'January 2026', coverage: 'Yes' },
      why: 'Meta\'s annual report shows that ads are almost all of its income. Your attention is the product.'
    },
    {
      name: 'Brain Hacks', handle: '@brainhacks.tips', color: '#8a5cc2',
      text: 'Scientists confirm it: people only use 10% of their brain. Unlock the other 90% with this simple trick!',
      likes: '91K', shares: '30K', real: false,
      source: { account: 'Self-help page, not verified', link: 'Video with no study', date: '2019 (shared again)', coverage: 'No' },
      why: 'This is a famous myth. Brain scans show that we use all parts of the brain.'
    },
    {
      name: 'Science for Everyone', handle: '@science4everyone', color: '#4f9690',
      text: 'Pure water boils at about 100 °C at sea level. On a high mountain, it boils at a lower temperature.',
      likes: '2.1K', shares: '340', real: true,
      source: { account: 'Science education page, verified', link: 'nist.gov', date: '2024', coverage: 'Yes' },
      why: 'This is correct. The boiling point changes with air pressure.'
    },
    {
      name: 'Parenting Today', handle: '@parenting.today', color: '#c98a2b',
      text: 'New study: sugar makes ALL children hyperactive. Stop giving them candy now!',
      likes: '15K', shares: '7.9K', real: false,
      source: { account: 'Lifestyle page, not verified', link: 'Blog with no references', date: 'Last week', coverage: 'No' },
      why: 'A review of controlled studies found no general effect of sugar on children\'s behaviour.'
    },
    {
      name: 'Data Colombia', handle: '@datacolombia', color: '#1d2d44',
      text: 'People in Colombia spend more than three hours a day on social media, one of the highest averages in the world.',
      likes: '5.6K', shares: '2.2K', real: true,
      source: { account: 'Data journalism account, verified', link: 'datareportal.com (Digital 2025)', date: 'February 2025', coverage: 'Yes' },
      why: 'The Digital 2025 report by We Are Social and Meltwater shows this number.'
    },
    {
      name: 'WhatsApp News 24/7', handle: '@whatsapp_news247', color: '#2f8f5b',
      text: 'BREAKING: From tomorrow, WhatsApp will cost $5 a month. Share this message with 10 contacts to keep it free!',
      likes: '210K', shares: '98K', real: false,
      source: { account: 'Unknown account, created this month', link: 'No link', date: 'No date', coverage: 'No' },
      why: 'This is an old chain message. It creates urgency and asks you to share, but there is no official source.'
    },
    {
      name: 'Psychology Now', handle: '@psych.now', color: '#4f9690',
      text: 'Students who limited social media to about 30 minutes a day for three weeks felt less lonely and less depressed.',
      likes: '8.8K', shares: '3.1K', real: true,
      source: { account: 'Psychology news page, verified', link: 'Journal of Social and Clinical Psychology', date: '2018 study', coverage: 'Yes' },
      why: 'This comes from a real experiment by Hunt and colleagues (2018).'
    },
    {
      name: 'Colombia Alerta', handle: '@colombia_alerta_ya', color: '#d16244',
      text: 'URGENT: A new law will ban social media for everyone under 25 in Colombia from next month.',
      likes: '33K', shares: '19K', real: false,
      source: { account: 'Anonymous account', link: 'Screenshot with no date', date: 'Unknown', coverage: 'No' },
      why: 'There is no law like this. A real law would appear on official government websites and in reliable media.'
    },
    {
      name: 'Study Smarter', handle: '@studysmarter.edu', color: '#1d2d44',
      text: 'Every time you switch between tasks, you lose time and attention. Multitasking makes studying slower.',
      likes: '4.3K', shares: '1.5K', real: true,
      source: { account: 'Education page, verified', link: 'apa.org (Multitasking: Switching costs)', date: '2006 article', coverage: 'Yes' },
      why: 'The American Psychological Association explains the cost of switching between tasks.'
    },
    {
      name: 'Natural Health Secrets', handle: '@naturalhealth.secrets', color: '#2f8f5b',
      text: 'Doctors do not want you to know this: drinking hot water every 15 minutes kills all viruses.',
      likes: '64K', shares: '41K', real: false,
      source: { account: 'Health page, not verified', link: 'Store that sells tea', date: 'No date', coverage: 'No' },
      why: 'This is health misinformation. Hot water does not kill viruses in your body.'
    },
    {
      name: 'Space Daily', handle: '@spacedaily', color: '#4f9690',
      text: 'The Moon is Earth\'s only permanent natural satellite. Some small asteroids can orbit Earth for a short time.',
      likes: '6.7K', shares: '900', real: true,
      source: { account: 'Science news account, verified', link: 'science.nasa.gov', date: '2025', coverage: 'Yes' },
      why: 'NASA confirms this. The detail about asteroids makes the post more precise, not false.'
    },
    {
      name: 'Storm Watch', handle: '@stormwatch.live', color: '#5b6676',
      text: 'Incredible photo: a shark swimming on the highway after last night\'s storm!',
      likes: '120K', shares: '75K', real: false,
      source: { account: 'Viral page, not verified', link: 'Image with no author', date: 'Shared in many storms since 2011', coverage: 'No' },
      why: 'This is an old edited image. It appears again after almost every big storm.'
    },
    {
      name: 'Economics Explained', handle: '@econ.explained', color: '#1d2d44',
      text: 'People who stopped using Facebook for four weeks gained about one hour of free time per day.',
      likes: '7.2K', shares: '2.6K', real: true,
      source: { account: 'Economics page, verified', link: 'American Economic Review', date: '2020 study', coverage: 'Yes' },
      why: 'This is a real result from Allcott and colleagues (2020).'
    },
    {
      name: 'UNAL Rumors', handle: '@unal.rumors', color: '#c98a2b',
      text: 'Confirmed: all classes at Universidad Nacional are cancelled next week. Forward this to everyone!',
      likes: '2.9K', shares: '4.4K', real: false,
      source: { account: 'Anonymous student page', link: 'No link', date: 'Today', coverage: 'No' },
      why: 'Always check official university channels. "Forward this to everyone" is a warning sign.'
    },
    {
      name: 'Media Lab Report', handle: '@medialab.report', color: '#4f9690',
      text: 'A large study found that false news spreads faster and further on social media than true news.',
      likes: '11K', shares: '5.3K', real: true,
      source: { account: 'Research news account, verified', link: 'Science journal', date: '2018 study', coverage: 'Yes' },
      why: 'Researchers at MIT published this result in the journal Science in 2018.'
    },
    {
      name: 'Exam Hacks', handle: '@exam.hacks', color: '#8a5cc2',
      text: 'Studying with loud music improves your memory by 80%. Science says so!',
      likes: '22K', shares: '6K', real: false,
      source: { account: 'Tips page, not verified', link: 'No study', date: 'No date', coverage: 'No' },
      why: 'An exact number with "science says so" and no study is a red flag. Loud music usually makes it harder to focus.'
    },
    {
      name: 'Move More', handle: '@movemore.health', color: '#2f8f5b',
      text: 'The WHO recommends that adults do at least 150 minutes of moderate physical activity every week.',
      likes: '3.9K', shares: '1.1K', real: true,
      source: { account: 'Health organization page, verified', link: 'who.int', date: '2020 guidelines', coverage: 'Yes' },
      why: 'This is the official WHO recommendation.'
    },
    {
      name: 'Free Prizes Club', handle: '@free.prizes.club', color: '#d16244',
      text: 'Congratulations! You won a new iPhone. Click the link and answer three questions to claim it.',
      likes: '540', shares: '9.8K', real: false,
      source: { account: 'Account created yesterday', link: 'free-prize-claim.xyz', date: 'Today', coverage: 'No' },
      why: 'This is a scam. Strange links and "free prizes" are used to steal personal data.'
    },
    {
      name: 'Series Corner', handle: '@series.corner', color: '#1d2d44',
      text: 'Derry Girls, the comedy about teenagers in Northern Ireland in the 1990s, first aired on Channel 4 in January 2018.',
      likes: '9.1K', shares: '1.7K', real: true,
      source: { account: 'TV news account, verified', link: 'channel4.com', date: '2018', coverage: 'Yes' },
      why: 'This is correct. The first episode aired on 4 January 2018.'
    }
  ];

  var TRAPS = [
    { app: 'Instagram', msg: 'Sofia and 12 others liked your photo' },
    { app: 'WhatsApp', msg: 'You have 5 new messages' },
    { app: 'TikTok', msg: 'Your friend just posted a new video' },
    { app: 'Feed Frenzy', msg: 'Tap now for a FREE 500 point bonus' },
    { app: 'Battery', msg: 'Battery low. Tap to see your options' },
    { app: 'X', msg: 'Trending now: you will not believe this' },
    { app: 'Email', msg: 'URGENT: your account will be closed' }
  ];

  // ---------- State ----------
  var state;
  function newState(nickname) {
    return {
      nickname: nickname,
      score: 0,
      streak: 0,
      correct: 0,
      answered: 0,
      fakesShared: 0,
      traps: 0,
      timeLeft: CONFIG.gameSeconds,
      deck: shuffle(POSTS.slice()),
      index: -1,
      post: null,
      checkedSource: false,
      postShownAt: 0,
      judge: null,
      roundPoints: [],
      timer: null,
      trapTimer: null,
      over: false
    };
  }

  // ---------- Helpers ----------
  function $(id) { return document.getElementById(id); }
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function initials(name) {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
  }
  function fmtTime(s) {
    var m = Math.floor(s / 60), r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }
  function show(screenId) {
    ['screen-start', 'screen-game', 'screen-end'].forEach(function (id) {
      $(id).classList.toggle('active', id === screenId);
    });
    window.scrollTo(0, 0);
  }
  function multiplier() { return state.streak >= STREAK_FOR_DOUBLE ? 2 : 1; }

  function updateHud() {
    $('hud-time').textContent = fmtTime(state.timeLeft);
    $('hud-score').textContent = state.score;
    var s = $('hud-streak');
    s.textContent = multiplier() > 1 ? state.streak + ' (x2)' : state.streak;
    s.classList.toggle('hot', multiplier() > 1);
    var pct = (state.timeLeft / CONFIG.gameSeconds) * 100;
    var fill = $('timebar-fill');
    fill.style.width = pct + '%';
    fill.classList.toggle('low', state.timeLeft <= 30);
  }

  // ---------- Game flow ----------
  function startGame(nickname) {
    state = newState(nickname);
    show('screen-game');
    updateHud();
    nextPost();
    state.timer = setInterval(tick, 1000);
    scheduleTrap(6000);
  }

  function tick() {
    if (state.over) return;
    state.timeLeft -= 1;
    updateHud();
    if (state.timeLeft <= 0) endGame();
  }

  function nextPost() {
    state.index += 1;
    if (state.index >= state.deck.length) {
      state.deck = shuffle(POSTS.slice());
      state.index = 0;
    }
    var p = state.deck[state.index];
    state.post = p;
    state.checkedSource = false;
    state.judge = null;
    state.roundPoints = [];
    state.postShownAt = Date.now();

    $('post-avatar').textContent = initials(p.name);
    $('post-avatar').style.background = p.color;
    $('post-name').textContent = p.name;
    $('post-handle').textContent = p.handle;
    $('post-text').textContent = p.text;
    $('post-likes').textContent = p.likes + ' likes';
    $('post-shares').textContent = p.shares + ' shares';
    $('src-account').textContent = p.source.account;
    $('src-link').textContent = p.source.link;
    $('src-date').textContent = p.source.date;
    $('src-coverage').textContent = p.source.coverage;
    $('source-box').hidden = true;
    $('btn-source').hidden = false;
    $('btn-source').disabled = false;

    $('step-judge').hidden = false;
    $('step-share').hidden = true;
    $('step-feedback').hidden = true;

    var post = $('post');
    post.classList.remove('enter');
    void post.offsetWidth;
    post.classList.add('enter');
  }

  function checkSource() {
    if (state.judge) return;
    state.checkedSource = true;
    $('source-box').hidden = false;
    $('btn-source').hidden = true;
  }

  function judge(answer) {
    if (state.judge || state.over) return;
    state.judge = answer;
    var isCorrect = (answer === 'real') === state.post.real;
    var seconds = (Date.now() - state.postShownAt) / 1000;
    state.answered += 1;
    state.lastCorrect = isCorrect;

    if (isCorrect) {
      state.correct += 1;
      state.streak += 1;
      var m = multiplier();
      addPoints(POINTS.correct * m, 'Correct answer' + (m > 1 ? ' (x2 streak)' : ''));
      if (state.checkedSource) addPoints(POINTS.source * m, 'You checked the source');
      if (seconds <= CONFIG.speedBonusSeconds) addPoints(POINTS.speed * m, 'Speed bonus');
    } else {
      state.streak = 0;
    }
    $('btn-source').disabled = true;
    $('step-judge').hidden = true;
    $('step-share').hidden = false;
    updateHud();
  }

  function share(choice) {
    if (!state.judge || state.over) return;
    if (choice === 'share' && !state.post.real) {
      state.fakesShared += 1;
      addPoints(POINTS.fakeShared, 'You shared a fake post');
    }
    $('step-share').hidden = true;
    showFeedback(choice);
    updateHud();
  }

  function showFeedback(choice) {
    var p = state.post;
    var box = $('step-feedback');
    var good = state.lastCorrect && !(choice === 'share' && !p.real);
    box.classList.toggle('bad', !good);
    var label = p.real ? 'This post is REAL.' : 'This post is FAKE.';
    $('fb-title').textContent = (state.lastCorrect ? 'Correct. ' : 'Not quite. ') + label;
    $('fb-text').textContent = p.why;
    var total = state.roundPoints.reduce(function (a, b) { return a + b.value; }, 0);
    var detail = state.roundPoints.map(function (r) { return (r.value > 0 ? '+' : '') + r.value + ' ' + r.label; }).join(' | ');
    $('fb-points').textContent = (total > 0 ? '+' : '') + total + ' points' + (state.roundPoints.length > 1 ? '  (' + detail + ')' : '');
    box.hidden = false;
    $('btn-next').focus({ preventScroll: true });
  }

  function addPoints(value, label) {
    state.score += value;
    state.roundPoints.push({ value: value, label: label });
  }

  // ---------- Trap notifications ----------
  function scheduleTrap(delay) {
    clearTimeout(state.trapTimer);
    state.trapTimer = setTimeout(showTrap, delay || (9000 + Math.random() * 9000));
  }

  function showTrap() {
    if (state.over) return;
    var t = TRAPS[Math.floor(Math.random() * TRAPS.length)];
    var layer = $('notification-layer');
    var el = document.createElement('button');
    el.type = 'button';
    el.className = 'notif';
    el.innerHTML = '<span class="notif-dot"></span><span><span class="notif-app"></span><span class="notif-msg"></span></span>';
    el.querySelector('.notif-app').textContent = t.app;
    el.querySelector('.notif-msg').textContent = t.msg;
    var removed = false;
    function remove() {
      if (removed) return;
      removed = true;
      el.classList.add('gone');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 260);
    }
    el.addEventListener('click', function () {
      if (state.over || removed) return;
      state.traps += 1;
      state.score += POINTS.trap;
      updateHud();
      el.querySelector('.notif-msg').textContent = 'Trap! -50 points. Stay focused.';
      el.classList.add('shake');
      setTimeout(remove, 900);
    });
    layer.appendChild(el);
    setTimeout(remove, 3500);
    scheduleTrap();
  }

  // ---------- End ----------
  function endGame() {
    if (state.over) return;
    state.over = true;
    state.timeLeft = 0;
    clearInterval(state.timer);
    clearTimeout(state.trapTimer);
    $('notification-layer').innerHTML = '';

    $('end-name').textContent = 'Well played, ' + state.nickname + '.';
    $('end-score').textContent = state.score;
    $('st-correct').textContent = state.correct + ' / ' + state.answered;
    $('st-accuracy').textContent = state.answered ? Math.round((state.correct / state.answered) * 100) + '%' : '0%';
    $('st-fakes').textContent = state.fakesShared;
    $('st-traps').textContent = state.traps;
    show('screen-end');
    submitScore();
  }

  function submitScore() {
    var status = $('submit-status');
    status.classList.remove('error');
    status.textContent = 'Sending your score to the class leaderboard...';
    var body = new URLSearchParams();
    body.append(CONFIG.fields.nickname, state.nickname);
    body.append(CONFIG.fields.score, String(state.score));
    body.append(CONFIG.fields.correct, String(state.correct));
    fetch(CONFIG.formAction, { method: 'POST', mode: 'no-cors', body: body })
      .then(function () {
        status.textContent = 'Your score was sent to the class leaderboard.';
      })
      .catch(function () {
        status.classList.add('error');
        status.textContent = 'We could not send your score. Check your internet connection and tell your score to the presenters.';
      });
  }

  // ---------- Events ----------
  $('start-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('nickname').value.trim().replace(/\s+/g, ' ').slice(0, 20);
    if (!name) { $('nickname').focus(); return; }
    try { localStorage.setItem('ff-nickname', name); } catch (err) { /* storage not available */ }
    startGame(name);
  });
  $('btn-source').addEventListener('click', checkSource);
  Array.prototype.forEach.call(document.querySelectorAll('[data-judge]'), function (b) {
    b.addEventListener('click', function () { judge(b.getAttribute('data-judge')); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-share]'), function (b) {
    b.addEventListener('click', function () { share(b.getAttribute('data-share')); });
  });
  $('btn-next').addEventListener('click', function () { if (!state.over) nextPost(); });
  $('btn-again').addEventListener('click', function () { show('screen-start'); $('nickname').focus(); });

  try {
    var saved = localStorage.getItem('ff-nickname');
    if (saved) $('nickname').value = saved;
  } catch (err) { /* storage not available */ }
})();
