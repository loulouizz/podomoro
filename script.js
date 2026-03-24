// ── i18n ──
const translations = {
  pt: {
    'nav.historia': 'História',
    'nav.funcionalidades': 'Funcionalidades',
    'nav.comoFunciona': 'Como Funciona',
    'hero.tagline': 'Timer de estudo',
    'hero.description': 'Implementação do método Pomodoro focando na experiência do usuário',
    'hero.cta': 'Baixar na Play Store',
    'story.title': 'Por que Podomoro?',
    'story.p1': 'A técnica Pomodoro original tem como símbolo um tomate. Mas durante meus estudos de coreano, descobri que <strong>포도 (podo)</strong> significa <strong>uva</strong> — então criei o nome brincando com a ordem das sílabas',
    'story.p2': 'Daí nasceu o Podomoro — um timer de estudo com tema de uva, feito para quem quer registrar sessões de foco de um jeito fácil, divertido e visual.',
    'story.p3': 'Criei o app que eu gostaria de usar, não porque já não existia ideia algo parecido, mas para experienciar o processo de desenvolvimento desde a ideia até o lançamento. Além de também, poder personalizar o quanto eu quiser.',
    'features.title': 'Funcionalidades',
    'features.timer.title': 'Timer Circular',
    'features.timer.desc': 'Progresso visual com timer de 5 a 120 minutos. Arraste para ajustar o tempo de foco.',
    'features.topics.title': 'Tópicos de Estudo',
    'features.topics.desc': 'Organize seus estudos com tópicos personalizáveis. Cada tópico com sua própria cor.',
    'features.heatmap.title': 'Histórico Heatmap',
    'features.heatmap.desc': 'Visualize seu progresso com um calendário estilo GitHub. Quanto mais estuda, mais escuro o roxo.',
    'features.streak.title': 'Streak de Foco',
    'features.streak.desc': 'Acompanhe sua sequência de sessões. 4 sessões de foco para uma pausa longa.',
    'features.background.title': 'Timer em Background',
    'features.background.desc': 'O timer continua rodando mesmo com o app minimizado. Som e vibração ao finalizar.',
    'features.darkmode.title': 'Modo Escuro',
    'features.darkmode.desc': 'Tema escuro elegante com tons de roxo. Ou modo claro se preferir.',
    'steps.title': 'Como Funciona',
    'steps.topic.title': 'Escolha um tópico',
    'steps.topic.desc': 'Selecione o que vai estudar',
    'steps.time.title': 'Ajuste o tempo',
    'steps.time.desc': 'De 5 a 120 minutos',
    'steps.focus.title': 'Foque',
    'steps.focus.desc': 'Timer roda, mesmo em background',
    'steps.analyze.title': 'Analise',
    'steps.analyze.desc': 'Veja seu progresso no heatmap',
    'roadmap.v1.badge': 'Lançamento',
    'roadmap.v1.desc': 'Timer Pomodoro, tópicos de estudo, histórico com heatmap, login com Google, 3 idiomas (PT-BR, EN, KO).',
    'roadmap.v2.badge': 'Em progresso',
    'roadmap.v2.title': 'Respostas aprimoradas',
    'roadmap.v2.desc': 'Feedback visual e háptico melhorado para cada ação do usuário. Animações mais fluidas e responsivas.',
    'roadmap.future': 'Futuro',
    'roadmap.v3.title': 'Interação entre usuários',
    'roadmap.v3.desc': 'Recursos sociais para estudar junto e compartilhar progresso com amigos.',
    'roadmap.v4.title': 'Cosméticos no app',
    'roadmap.v4.desc': 'Personalize seu timer com temas e elementos visuais exclusivos adquiríveis dentro do app.',
    'footer.tagline': 'Feito por Lou',
  },
  en: {
    'nav.historia': 'Story',
    'nav.funcionalidades': 'Features',
    'nav.comoFunciona': 'How It Works',
    'hero.tagline': 'Study Timer',
    'hero.description': 'Pomodoro method implementation focused on user experience',
    'hero.cta': 'Get on Play Store',
    'story.title': 'Why Podomoro?',
    'story.p1': 'The original Pomodoro technique uses a tomato as its symbol. But while studying Korean, I discovered that <strong>포도 (podo)</strong> means <strong>grape</strong> — so I created the name by playing with the syllable order',
    'story.p2': 'That\'s how Podomoro was born — a grape-themed study timer made for anyone who wants to track focus sessions in an easy, fun, and visual way.',
    'story.p3': 'I built the app I wanted to use, not because nothing similar existed, but to experience the entire development process from idea to launch. And also, to customize it as much as I want.',
    'features.title': 'Features',
    'features.timer.title': 'Circular Timer',
    'features.timer.desc': 'Visual progress with a 5 to 120 minute timer. Drag to adjust focus time.',
    'features.topics.title': 'Study Topics',
    'features.topics.desc': 'Organize your studies with customizable topics. Each topic with its own color.',
    'features.heatmap.title': 'Heatmap History',
    'features.heatmap.desc': 'Visualize your progress with a GitHub-style calendar. The more you study, the darker the purple.',
    'features.streak.title': 'Focus Streak',
    'features.streak.desc': 'Track your session streak. 4 focus sessions for a long break.',
    'features.background.title': 'Background Timer',
    'features.background.desc': 'The timer keeps running even with the app minimized. Sound and vibration when finished.',
    'features.darkmode.title': 'Dark Mode',
    'features.darkmode.desc': 'Elegant dark theme with purple tones. Or light mode if you prefer.',
    'steps.title': 'How It Works',
    'steps.topic.title': 'Choose a topic',
    'steps.topic.desc': 'Select what you\'ll study',
    'steps.time.title': 'Set the time',
    'steps.time.desc': '5 to 120 minutes',
    'steps.focus.title': 'Focus',
    'steps.focus.desc': 'Timer runs, even in background',
    'steps.analyze.title': 'Analyze',
    'steps.analyze.desc': 'See your progress on the heatmap',
    'roadmap.v1.badge': 'Released',
    'roadmap.v1.desc': 'Pomodoro timer, study topics, heatmap history, Google login, 3 languages (PT-BR, EN, KO).',
    'roadmap.v2.badge': 'In progress',
    'roadmap.v2.title': 'Enhanced feedback',
    'roadmap.v2.desc': 'Improved visual and haptic feedback for every user action. Smoother and more responsive animations.',
    'roadmap.future': 'Future',
    'roadmap.v3.title': 'User interaction',
    'roadmap.v3.desc': 'Social features to study together and share progress with friends.',
    'roadmap.v4.title': 'App cosmetics',
    'roadmap.v4.desc': 'Customize your timer with exclusive themes and visual elements available in-app.',
    'footer.tagline': 'Made by Lou',
  },
  ko: {
    'nav.historia': '이야기',
    'nav.funcionalidades': '기능',
    'nav.comoFunciona': '사용 방법',
    'hero.tagline': '공부 타이머',
    'hero.description': '사용자 경험에 중점을 둔 포모도로 기법 구현',
    'hero.cta': 'Play Store에서 다운로드',
    'story.title': '왜 포도모로?',
    'story.p1': '원래 포모도로 기법은 토마토를 상징으로 사용합니다. 하지만 한국어를 공부하면서 <strong>포도(podo)</strong>가 <strong>포도(grape)</strong>를 의미한다는 것을 알게 되었고 — 음절 순서를 바꿔 이름을 만들었습니다',
    'story.p2': '그렇게 포도모로가 탄생했습니다 — 집중 세션을 쉽고 재미있게 시각적으로 기록하고 싶은 사람들을 위한 포도 테마 공부 타이머입니다.',
    'story.p3': '비슷한 것이 없어서가 아니라, 아이디어부터 출시까지 전체 개발 과정을 경험하기 위해 제가 쓰고 싶은 앱을 만들었습니다. 그리고 원하는 만큼 커스터마이징할 수 있도록요.',
    'features.title': '기능',
    'features.timer.title': '원형 타이머',
    'features.timer.desc': '5분에서 120분까지 시각적 진행률 타이머. 드래그하여 집중 시간을 조절하세요.',
    'features.topics.title': '학습 주제',
    'features.topics.desc': '커스텀 주제로 학습을 정리하세요. 각 주제마다 고유한 색상이 있습니다.',
    'features.heatmap.title': '히트맵 기록',
    'features.heatmap.desc': 'GitHub 스타일 캘린더로 진행 상황을 시각화하세요. 더 많이 공부할수록 보라색이 진해집니다.',
    'features.streak.title': '집중 스트릭',
    'features.streak.desc': '세션 연속 기록을 추적하세요. 4번의 집중 세션 후 긴 휴식.',
    'features.background.title': '백그라운드 타이머',
    'features.background.desc': '앱이 최소화되어도 타이머가 계속 실행됩니다. 완료 시 소리와 진동.',
    'features.darkmode.title': '다크 모드',
    'features.darkmode.desc': '보라색 톤의 우아한 다크 테마. 원하시면 라이트 모드도 가능.',
    'steps.title': '사용 방법',
    'steps.topic.title': '주제 선택',
    'steps.topic.desc': '공부할 내용을 선택하세요',
    'steps.time.title': '시간 설정',
    'steps.time.desc': '5분에서 120분까지',
    'steps.focus.title': '집중',
    'steps.focus.desc': '백그라운드에서도 타이머 작동',
    'steps.analyze.title': '분석',
    'steps.analyze.desc': '히트맵에서 진행 상황 확인',
    'roadmap.v1.badge': '출시',
    'roadmap.v1.desc': '포모도로 타이머, 학습 주제, 히트맵 기록, Google 로그인, 3개 언어 (PT-BR, EN, KO).',
    'roadmap.v2.badge': '진행 중',
    'roadmap.v2.title': '향상된 피드백',
    'roadmap.v2.desc': '모든 사용자 동작에 대한 시각적·촉각적 피드백 개선. 더 부드럽고 반응성 높은 애니메이션.',
    'roadmap.future': '예정',
    'roadmap.v3.title': '사용자 간 상호작용',
    'roadmap.v3.desc': '함께 공부하고 친구들과 진행 상황을 공유하는 소셜 기능.',
    'roadmap.v4.title': '앱 꾸미기',
    'roadmap.v4.desc': '앱 내에서 획득할 수 있는 독점 테마와 시각 요소로 타이머를 커스터마이징하세요.',
    'footer.tagline': 'Lou가 만듦',
  },
};

const langLabels = { pt: 'PT', en: 'EN', ko: 'KO' };
const htmlLangMap = { pt: 'pt-BR', en: 'en', ko: 'ko' };

function setLanguage(lang) {
  const t = translations[lang];
  if (!t) return;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (t[key] != null) el.textContent = t[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key] != null) el.innerHTML = t[key];
  });

  document.documentElement.lang = htmlLangMap[lang];
  document.documentElement.classList.toggle('lang-ko', lang === 'ko');

  const currentLabel = document.querySelector('.lang-current');
  if (currentLabel) currentLabel.textContent = langLabels[lang];

  localStorage.setItem('podomoro-lang', lang);
}

// Language selector
const langBtn = document.querySelector('.lang-btn');
const langDropdown = document.querySelector('.lang-dropdown');

if (langBtn && langDropdown) {
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langDropdown.classList.toggle('open');
  });

  langDropdown.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setLanguage(btn.getAttribute('data-lang'));
      langDropdown.classList.remove('open');
    });
  });

  document.addEventListener('click', () => {
    langDropdown.classList.remove('open');
  });
}

// Apply saved language
const savedLang = localStorage.getItem('podomoro-lang') || 'pt';
if (savedLang !== 'pt') setLanguage(savedLang);
else {
  const currentLabel = document.querySelector('.lang-current');
  if (currentLabel) currentLabel.textContent = langLabels[savedLang];
}

// Scroll Reveal
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((el) => {
  revealObserver.observe(el);
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });

      // Close mobile nav if open
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
    }
  });
});

// Mobile Nav Toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Timer Ring Animation on scroll
const timerRing = document.querySelector('.timer-ring');
if (timerRing) {
  const timerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          timerRing.classList.add('animated');
        }
      });
    },
    { threshold: 0.5 }
  );
  timerObserver.observe(timerRing);
}
