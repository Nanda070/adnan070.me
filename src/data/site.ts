import type { Locale } from '../i18n/ui';
import { huProjects, huStats, huContacts } from './hu';

export const siteMeta = {
  name: 'Adnan Huseynli',
  shortName: 'Adnan',
  aka: 'Nanda',
  githubUser: 'Nanda070',
  location: {
    en: 'Budapest, Hungary · open to EU, remote',
    ru: 'Будапешт, Венгрия · открыт к EU, remote',
    hu: 'Budapest, Magyarország · nyitott az EU-ra és a távmunkára',
  },
  email: 'adnan.huseynli1@gmail.com',
  phoneDisplay: '+36 30 406 2072',
  phoneHref: 'tel:+36304062072',
  telegram: 'nanda070',
  telegramHref: 'https://t.me/nanda070',
  githubHref: 'https://github.com/Nanda070',
  discord: 'nandak070',
  discordId: '1219803151180370021',
  discordProfile: 'https://discord.com/users/1219803151180370021',
  cardHref: 'https://nanda.is-a.dev/',
} as const;

/** en and ru are written inline; hu is merged in from `hu.ts` at the bottom of this file. */
type Copy = { en: string; ru: string; hu?: string };

export const homeCopy: Record<
  Locale,
  { role: string; lede: string; about: string }
> = {
  en: {
    role: 'Backend Developer — Discord & community platforms',
    lede: 'I design and ship Discord products used by large communities. Creator and development lead of Val Qauym, the bot that runs the largest VALORANT community in Kazakhstan; former core developer of Juniper (2019–2025), a Discord bot that served 1.29M servers; founder of Cheterin. Based in Budapest, Hungary.',
    about:
      'Born in Azerbaijan. Based in Budapest, Hungary, reading Computer Science at ELTE, open to the EU and remote. I build bots, community platforms, and the systems around them.',
  },
  ru: {
    role: 'Backend Developer — Discord и платформы сообществ',
    lede: 'Проектирую и выпускаю Discord-продукты для больших сообществ. Создатель и руководитель разработки Val Qauym — бота, который ведёт крупнейшее казахстанское сообщество по VALORANT; бывший core-разработчик Juniper (2019–2025), Discord-бота, обслужившего 1,29 млн серверов; основатель Cheterin. Живу в Будапеште, Венгрия.',
    about:
      'Родился в Азербайджане. Живу в Будапеште, Венгрия, бакалавриат Computer Science в ELTE, открыт к EU и remote. Делаю ботов, платформы для сообществ и системы вокруг них.',
  },
  hu: {
    role: 'Backend fejlesztő — Discord- és közösségi platformok',
    lede: 'Nagy közösségek által használt Discord-termékeket tervezek és építek. A Val Qauym alkotója és fejlesztési vezetője — a bot, amely Kazahsztán legnagyobb VALORANT-közösségét vezeti; a Juniper egykori core fejlesztője (2019–2025), amelyet 1,29 millió szerver használt; a Cheterin alapítója. Budapesten élek.',
    about:
      'Azerbajdzsánban születtem. Budapesten élek, az ELTE-n tanulok informatikát, nyitott vagyok az EU-s és a távmunka lehetőségekre. Botokat, közösségi platformokat és a körülöttük lévő rendszereket építem.',
  },
};

export const resumeCopy: Record<
  Locale,
  {
    title: string;
    summary: string;
    education: { school: string; detail: string; dates: string };
    skillGroups: { name: string; items: string }[];
    languages: { name: string; level: string }[];
  }
> = {
  en: {
    title: 'Resume',
    summary:
      'Backend and systems developer focused on Discord platforms and native tooling at scale. Author of PhoeCord (native Discord mod loader in Rust + WASM); creator and dev lead of Val Qauym; core developer of Juniper 2019–2025 (1.29M servers and 4.9M users served; cut p95 query time from 1.4 s to 18 ms and peak database CPU from 85% to 15%). Founder of Cheterin and partner developer on Discord Quests for VALORANT. Looking for part-time backend / platform roles in Hungary, the EU, or remote (up to 30 hours per week) alongside full-time CS studies at ELTE.',
    education: {
      school: 'Eötvös Loránd University (ELTE)',
      detail: 'BSc, Computer Science · Faculty of Informatics · Budapest, Hungary',
      dates: '2026 — 2029 (expected)',
    },
    skillGroups: [
      { name: 'Primary', items: 'Python, TypeScript / Node.js, Rust, Go, Java, SQL (PostgreSQL)' },
      { name: 'Familiar', items: 'Dart (Flutter), C#, C++, Swift, WASM' },
      { name: 'Platforms', items: 'Discord API, GPUI, aiohttp, FastAPI, React, Next.js, Linux, Docker, nginx, systemd, GitHub Actions' },
      { name: 'Focus', items: 'Database performance, bot architecture, native tooling and proxies, reverse engineering, community infrastructure' },
    ],
    languages: [
      { name: 'Azerbaijani', level: 'Native' },
      { name: 'Russian', level: 'Native' },
      { name: 'German', level: 'C1' },
      { name: 'English', level: 'B2 (IELTS)' },
      { name: 'Turkish', level: 'B2' },
    ],
  },
  ru: {
    title: 'Резюме',
    summary:
      'Backend- и системный разработчик, Discord-платформы и нативный тулинг для больших сообществ. Автор PhoeCord (нативный мод-лоадер для Discord на Rust + WASM); создатель и руководитель разработки Val Qauym; core-разработчик Juniper 2019–2025 (1,29 млн серверов и 4,9 млн пользователей; сократил p95 с 1,4 с до 18 мс и пик CPU БД с 85% до 15%). Основатель Cheterin и партнёр-разработчик Discord Quests для VALORANT. Ищу part-time backend / platform роли в Венгрии, EU или remote (до 30 часов в неделю), параллельно с очным обучением на CS в ELTE.',
    education: {
      school: 'Университет Этвеша Лоранда (ELTE)',
      detail: 'Бакалавриат, Computer Science · Faculty of Informatics · Будапешт, Венгрия',
      dates: '2026 — 2029 (ожидается)',
    },
    skillGroups: [
      { name: 'Основные', items: 'Python, TypeScript / Node.js, Rust, Go, Java, SQL (PostgreSQL)' },
      { name: 'Знаком', items: 'Dart (Flutter), C#, C++, Swift, WASM' },
      { name: 'Платформы', items: 'Discord API, GPUI, aiohttp, FastAPI, React, Next.js, Linux, Docker, nginx, systemd, GitHub Actions' },
      { name: 'Фокус', items: 'Производительность БД, архитектура ботов, нативный тулинг и прокси, реверс-инжиниринг, инфраструктура сообществ' },
    ],
    languages: [
      { name: 'Азербайджанский', level: 'родной' },
      { name: 'Русский', level: 'родной' },
      { name: 'Немецкий', level: 'C1' },
      { name: 'Английский', level: 'B2 (IELTS)' },
      { name: 'Турецкий', level: 'B2' },
    ],
  },
  hu: {
    title: 'Önéletrajz',
    summary:
      'Backend és rendszerfejlesztő, Discord-platformokra és natív eszközökre specializálódva. A PhoeCord szerzője (natív Discord mod loader Rust + WASM alapon); a Val Qauym alkotója; a Juniper core fejlesztője 2019–2025 között (1,29 millió szerver és 4,9 millió felhasználó; p95 lekérdezési idő 1,4 s-ról 18 ms-ra, CPU-terhelés 85%-ról 15%-ra csökkentve). A Cheterin alapítója és partnerfejlesztő a VALORANT Discord Quests projektjében. Részmunkaidős backend / platform szerepeket keresek Magyarországon, az EU-ban vagy távmunkában (heti 30 óráig), az ELTE-s informatikai tanulmányaim mellett.',
    education: {
      school: 'Eötvös Loránd Tudományegyetem (ELTE)',
      detail: 'BSc, Informatika · Informatikai Kar · Budapest, Magyarország',
      dates: '2026 — 2029 (várható)',
    },
    skillGroups: [
      { name: 'Elsődleges', items: 'Python, TypeScript / Node.js, Rust, Go, Java, SQL (PostgreSQL)' },
      { name: 'Ismerős', items: 'Dart (Flutter), C#, C++, Swift, WASM' },
      { name: 'Platformok', items: 'Discord API, GPUI, aiohttp, FastAPI, React, Next.js, Linux, Docker, nginx, systemd, GitHub Actions' },
      { name: 'Fókusz', items: 'Adatbázis-teljesítmény, botarchitektúra, natív eszközök és proxyk, visszafejtés, közösségi infrastruktúra' },
    ],
    languages: [
      { name: 'Azerbajdzsáni', level: 'Anyanyelvi' },
      { name: 'Orosz', level: 'Anyanyelvi' },
      { name: 'Német', level: 'C1' },
      { name: 'Angol', level: 'B2 (IELTS)' },
      { name: 'Török', level: 'B2' },
    ],
  },
};

export type Project = {
  id: string;
  name: string;
  href?: string;
  featured: boolean;
  group: 'lead' | 'other';
  dates: Copy;
  role: Copy;
  summary: Copy;
  bullets: { en: string[]; ru: string[]; hu?: string[] };
  /** Public repository, when it differs from `href` (e.g. `href` is the live site). */
  github?: string;
  stack?: string;
  /** Keep on the portfolio pages but leave off the printed resume. */
  offResume?: boolean;
};

export type ProjectLink = { kind: 'site' | 'github'; url: string; label: string; text: string };

export function projectLinks(p: Project): ProjectLink[] {
  const bare = (u: string) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const isGithub = (u: string) => u.startsWith('https://github.com/');
  const links: ProjectLink[] = [];
  if (p.href) {
    const kind = isGithub(p.href) ? 'github' : 'site';
    links.push({ kind, url: p.href, label: kind === 'github' ? 'GitHub' : bare(p.href), text: bare(p.href) });
  }
  if (p.github && p.github !== p.href) {
    links.push({ kind: 'github', url: p.github, label: 'GitHub', text: bare(p.github) });
  }
  return links;
}

export type Stat = { value: number; suffix?: string; label: Copy };

/** Headline numbers shown on the home page. */
export const stats: Stat[] = [
  {
    value: 1291495,
    label: { en: 'Servers served by Juniper to date', ru: 'Серверов обслужил Juniper за всё время' },
  },
  {
    value: 198459460,
    label: { en: 'Commands processed by Juniper to date', ru: 'Команд обработал Juniper за всё время' },
  },
  {
    value: 518,
    label: { en: 'Servers running Cheterin', ru: 'Серверов с Cheterin' },
  },
  {
    value: 370000,
    label: { en: 'Peak ChetMedia visitors per day', ru: 'Посетителей ChetMedia в день на пике' },
  },
];

export const marqueeStack = [
  'Python',
  'TypeScript',
  'Node.js',
  'Rust',
  'Go',
  'Java',
  'PostgreSQL',
  'discord.py',
  'discord.js',
  'Next.js',
  'React',
  'Prisma',
  'Docker',
  'nginx',
  'systemd',
  'GitHub Actions',
  'Flutter',
];

export const projects: Project[] = [
  {
    id: 'phoecord',
    name: 'PhoeCord',
    href: 'https://phoecord.dev/',
    github: 'https://github.com/Nanda070/phoecord',
    featured: true,
    group: 'lead',
    dates: { en: '2026 — Present', ru: '2026 — н. в.' },
    stack: 'Rust, WASM, GPUI, rustls, rcgen',
    role: { en: 'Author & lead developer', ru: 'Автор и ведущий разработчик' },
    summary: {
      en: 'Next-generation native mod loader for Discord (Project Phoenix in Rust + GPUI, plus today’s client) with a local MITM proxy and sandboxed WASM plugins.',
      ru: 'Нативный мод-лоадер нового поколения для Discord (Project Phoenix на Rust + GPUI и текущий клиент) с локальным MITM-прокси и WASM-плагинами в песочнице.',
    },
    bullets: {
      en: [
        'Two-layer architecture: a local REST/Gateway proxy (rustls + rcgen) handles most of the 150+ plugins across client updates, paired with an in-process GPUI loader for themes, settings pages and on-screen plugins on Windows, Linux and macOS. Used by 50,000+ people.',
        'Sandboxed WASM plugin runtime supporting third-party plugins in Rust or TypeScript without rebuilding, plus self-updating signed releases for Windows, macOS and Linux.',
        'Hooks into a compiled Rust client are located from its own machine code instead of fixed addresses, so most Discord updates need no changes. I lead an open-source team of a dozen-plus contributors: 4,300+ commits, 55+ releases, 4,900+ automated tests in CI on three platforms.',
      ],
      ru: [
        'Двухслойная архитектура: локальный REST/Gateway-прокси (rustls + rcgen) тянет большую часть из 150+ плагинов независимо от обновлений клиента, а in-process GPUI-лоадер отвечает за темы, страницы настроек и плагины на экране в Windows, Linux и macOS. Им пользуются 50 000+ человек.',
        'Изолированный WASM-рантайм для сторонних плагинов на Rust или TypeScript без пересборки, плюс автообновление с проверкой подписи для Windows, macOS и Linux.',
        'Хуки в скомпилированный Rust-клиент находятся по его машинному коду, а не по фиксированным адресам, поэтому большинство обновлений Discord не требуют правок. Руковожу open source командой из десятка с лишним контрибьюторов: 4300+ коммитов, 55+ релизов, 4900+ автотестов в CI на трёх платформах.',
      ],
    },
  },
  {
    id: 'valqauym',
    name: 'Val Qauym',
    href: 'https://valqauym.kz/',
    featured: true,
    group: 'lead',
    dates: { en: '2026 — Present', ru: '2026 — н. в.' },
    stack: 'Python, discord.py, aiohttp, React, Vite, TypeScript, SQLite, nginx, systemd',
    role: { en: 'Creator, development team lead', ru: 'Создатель, руководитель команды разработки' },
    summary: {
      en: 'The bot that runs the whole discord.gg/valqauym server, the largest VALORANT community in Kazakhstan, plus its website, admin panel and economy.',
      ru: 'Бот, который управляет всем сервером discord.gg/valqauym, крупнейшим казахстанским сообществом по VALORANT, а также его сайт, админ-панель и экономика.',
    },
    bullets: {
      en: [
        'Created the project and lead its development team; ownership later passed to another person, who became its public face. Authorship is listed in the credits on valqauym.kz.',
        'The bot runs the server end to end: newcomers and roles, XP, coins, shop, pets and families, seasons and challenges, private voice rooms, moderation with automod and anti-raid, events and tournaments.',
        'Auto customs 5v5 from a voice channel: rank-balanced teams, voice moves, match stats pulled from the HenrikDev API and a seasonal Elo; 700+ auto customs so far.',
        'One Python process runs the bot (~33 modules) and the aiohttp API (~44 groups) behind a React site: a staff panel with Discord sign-in and public pages for lobbies, matches, tables and profiles. 1,000+ members.',
      ],
      ru: [
        'Создал проект и руковожу командой разработки; владение позже перешло другому человеку, который стал его публичным лицом. Авторство указано в credits на valqauym.kz.',
        'Бот ведёт сервер целиком: новички и роли, XP, монеты, магазин, питомцы и семьи, сезоны и челленджи, приватные войсы, модерация с автомодом и антирейдом, ивенты и турниры.',
        'Автокастомки 5v5 из голосового канала: баланс команд по рангу, перенос по войсам, статистика матча из HenrikDev API и сезонное эло; уже 700+ автокастомок.',
        'Один Python-процесс держит бота (~33 модуля) и aiohttp API (~44 группы) за React-сайтом: панель администрации со входом через Discord и публичные страницы лобби, матчей, таблиц и профилей. 1000+ участников.',
      ],
    },
  },
  {
    id: 'juniper',
    name: 'Juniper',
    href: 'https://juniper.bot/',
    stack: 'Python, discord.py, PostgreSQL · GalaxyGate',
    featured: true,
    group: 'lead',
    dates: { en: '2019 — 2025', ru: '2019 — 2025' },
    role: {
      en: 'Core developer — backend, frontend, database',
      ru: 'Core-разработчик — backend, frontend, база данных',
    },
    summary: {
      en: 'Multipurpose Discord bot for large communities — moderation and utilities.',
      ru: 'Многоцелевой Discord-бот для больших сообществ — модерация и утилиты.',
    },
    bullets: {
      en: [
        'Production bot at scale; to date: 1,291,495 servers, 4,928,753 users, 198M+ commands processed.',
        'Cut p95 query latency from 1.4 s to 18 ms (~77x) and peak database CPU from 85% to 15%: found a Seq Scan on deep history pages and season leaderboards via EXPLAIN ANALYZE, moved to keyset pagination (WHERE id < last_seen_id) and added a covering index on (server_id, created_at DESC) INCLUDE (user_id, points).',
      ],
      ru: [
        'Боевой бот на большом масштабе; за всё время: 1 291 495 серверов, 4 928 753 пользователей, 198 млн+ обработанных команд.',
        'Сократил p95 времени запроса с 1,4 с до 18 мс (в ~77 раз) и пиковую нагрузку на CPU базы с 85% до 15%: через EXPLAIN ANALYZE нашёл Seq Scan на глубокой истории и топе игроков за сезон, перешёл на keyset-пагинацию (WHERE id < last_seen_id) и добавил покрывающий индекс (server_id, created_at DESC) INCLUDE (user_id, points).',
      ],
    },
  },
  {
    id: 'orbs',
    name: 'Discord Quests × VALORANT (Orbs)',
    featured: true,
    group: 'lead',
    dates: { en: '2026 — Present', ru: '2026 — н. в.' },
    role: { en: 'Partner developer — code structure', ru: 'Партнёр-разработчик — структура кода' },
    summary: {
      en: 'Discord Quests for VALORANT, built in partnership: connecting Discord Orbs to VALORANT.',
      ru: 'Discord Quests для VALORANT в рамках партнёрства: подключение Discord Orbs к VALORANT.',
    },
    bullets: {
      en: [
        'Partnership work on Discord Quests on behalf of VALORANT; designed the code structure of the Orbs connection.',
      ],
      ru: [
        'Партнёрская работа над Discord Quests от лица VALORANT; спроектировал структуру кода подключения Orbs.',
      ],
    },
  },
  {
    id: 'cheterin',
    name: 'Cheterin',
    href: 'https://cheterin.online/',
    github: 'https://github.com/Nanda070/Cheterin-Bot',
    featured: true,
    group: 'lead',
    dates: { en: '2026 — Present', ru: '2026 — н. в.' },
    stack: 'Python, aiohttp, TypeScript, React (Vite), nginx, systemd, GitHub Actions',
    role: { en: 'Founder & lead developer', ru: 'Founder и lead developer' },
    summary: {
      en: 'Public multi-server Discord bot with a web dashboard, plus Lookup in the same ecosystem.',
      ru: 'Публичный мульти-серверный Discord-бот с веб-дашбордом, плюс Lookup в той же экосистеме.',
    },
    bullets: {
      en: [
        'Own system, built and run by me since its founding; authorship is listed in the credits on the sites. Public multi-guild Discord bot with a web dashboard, now on 518 servers: admins enable modules per server in the browser, members use slash commands, each guild is isolated. Open source (Apache-2.0), 360+ commits: github.com/Nanda070/Cheterin-Bot.',
        'Modules: moderation (logs, antispam, automod, verification, antiraid), levels and XP, economy and shop, giveaways and polls, VALORANT tools (Premier applications, role panels, Customs lobbies). EN/RU interface.',
        'Cheterin Lookup: separate public service with its own SPA and API running as an independent process, for resolving Discord IDs and profiles; also hosts Vencord userplugins.',
        'ChetMedia (discontinued): own anime streaming product, catalog and watch, 370,000 visitors per day at its peak.',
        'CI with pytest and frontend builds on GitHub Actions; deployed with systemd units behind nginx.',
      ],
      ru: [
        'Собственная система, которую я строю и веду с момента основания; авторство указано в credits на сайтах. Публичный мульти-серверный Discord-бот с веб-дашбордом, сейчас на 518 серверах: админ включает модули для сервера в браузере, участники пользуются slash-командами, каждый сервер изолирован. Open source (Apache-2.0), 360+ коммитов: github.com/Nanda070/Cheterin-Bot.',
        'Модули: модерация (логи, антиспам, automod, верификация, antiraid), уровни и XP, экономика и магазин, розыгрыши и опросы, VALORANT-инструменты (заявки Premier, панели ролей, Customs-лобби). Интерфейс EN/RU.',
        'Cheterin Lookup: отдельный публичный сервис со своим SPA и API в независимом процессе, резолвит Discord ID и профили; там же Vencord userplugins.',
        'ChetMedia (закрыт): собственный аниме-стриминг, каталог и просмотр, 370 000 посетителей в день на пике.',
        'CI на GitHub Actions: pytest и сборка фронтенда; деплой через systemd за nginx.',
      ],
    },
  },
  {
    id: 'chetmedia',
    name: 'ChetMedia',
    href: 'https://github.com/Nanda070/cheterin-media',
    github: 'https://github.com/Nanda070/cheterin-media',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: '2026, discontinued', ru: '2026, закрыт' },
    role: { en: 'Founder', ru: 'Founder' },
    summary: {
      en: 'Anime streaming site with a catalog and player. Discontinued, no longer maintained; the code stays public.',
      ru: 'Аниме-стриминг с каталогом и плеером. Закрыт и больше не поддерживается, код остаётся открытым.',
    },
    bullets: {
      en: ['370,000 visitors per day at its peak.'],
      ru: ['370 000 посетителей в день на пике.'],
    },
  },
  {
    id: 'lookup',
    name: 'Discord Lookup',
    href: 'https://cheterin.online/lookup/',
    github: 'https://github.com/Nanda070/cheterin.online',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: '2026 — Present', ru: '2026 — н. в.' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Lookup service for Discord entities — IDs, profiles, context on demand.',
      ru: 'Поиск Discord-сущностей — ID, профили и контекст по запросу.',
    },
    bullets: {
      en: ['Part of the Cheterin stack for resolving Discord IDs and profiles.'],
      ru: ['Часть стека Cheterin для резолва Discord ID и профилей.'],
    },
  },
  {
    id: 'card-site',
    name: 'Digital Business Card',
    href: 'https://nanda.is-a.dev/',
    github: 'https://github.com/Nanda070/nanda.is-a.dev',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: 'Ongoing', ru: 'В работе' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Personal digital card — compact public face for links and first contact.',
      ru: 'Персональная цифровая визитка — компактное лицо со ссылками и контактом.',
    },
    bullets: {
      en: ['Lightweight public card at nanda.is-a.dev.'],
      ru: ['Лёгкая публичная визитка на nanda.is-a.dev.'],
    },
  },
  {
    id: 'vencord',
    name: 'Vencord Userplugins',
    href: 'https://cheterin.online/lookup/plugins',
    github: 'https://github.com/Nanda070/SoundboardToVoice',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: 'Ongoing', ru: 'В работе' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Custom Vencord userplugins — client-side upgrades for people who tweak Discord.',
      ru: 'Кастомные Vencord userplugins — клиентские улучшения под свой Discord.',
    },
    bullets: {
      en: [
        'Plugins such as SoundboardToVoice, vc-followUser, vc-voiceChatUtilities, vc-betterActivities and vencord-antirickroll, published as separate public repositories.',
      ],
      ru: [
        'Плагины SoundboardToVoice, vc-followUser, vc-voiceChatUtilities, vc-betterActivities, vencord-antirickroll и другие, в отдельных публичных репозиториях.',
      ],
    },
  },
  {
    id: 'phoecord-portable',
    name: 'PhoeCord Portable',
    href: 'https://github.com/Nanda070/phoecord-portable',
    stack: 'Rust, Windows',
    featured: false,
    group: 'other',
    dates: { en: 'Pet project of PhoeCord', ru: 'Пет-проект PhoeCord' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Discord Phoenix with PhoeCord built in, in one folder: no installer, no admin rights.',
      ru: 'Discord Phoenix со встроенным PhoeCord в одной папке: без установщика и прав администратора.',
    },
    bullets: {
      en: ['A small Rust launcher that downloads the signed PhoeCord release, keeps it updated and stores sign-in, settings and plugins in its own folder, so it runs from a USB stick.'],
      ru: ['Небольшой лаунчер на Rust: сам скачивает подписанный релиз PhoeCord, обновляет его и хранит вход, настройки и плагины в своей папке, поэтому работает и с флешки.'],
    },
  },
  {
    id: 'tg-caller',
    name: 'tg-caller',
    href: 'https://github.com/Nanda070/tg-caller',
    stack: 'Python, TypeScript, ONNX',
    featured: false,
    group: 'other',
    dates: { en: '2026', ru: '2026' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Telegram voice and text bridge for Claude Code: talk to your coding sessions by phone call.',
      ru: 'Голосовой и текстовый мост между Telegram и Claude Code: со своими сессиями можно говорить по звонку.',
    },
    bullets: {
      en: ['Real-time calls with local speech recognition and synthesis, interruptions handled naturally, and spoken tasks passed on to Claude Code sessions on the PC.'],
      ru: ['Звонки в реальном времени с локальным распознаванием и синтезом речи, бота можно перебивать, а сказанные вслух задачи уходят в сессии Claude Code на ПК.'],
    },
  },
  {
    id: 'ghosttype-hid',
    name: 'GhostType-HID',
    href: 'https://github.com/Nanda070/GhostType-HID',
    stack: 'Python, C++, ESP32-S3, FastAPI, aiogram',
    featured: false,
    group: 'other',
    dates: { en: '2026', ru: '2026' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Types text and code snippets sent from Telegram on a PC through an ESP32-S3 USB keyboard.',
      ru: 'Печатает на ПК текст и фрагменты кода из Telegram через ESP32-S3 в роли USB-клавиатуры.',
    },
    bullets: {
      en: ['Non-blocking ESP32-S3 firmware with a PSRAM buffer, a rotary encoder for speed and haptic feedback, a FastAPI WebSocket server, and a Python simulator to work without the board.'],
      ru: ['Неблокирующая прошивка ESP32-S3 с буфером в PSRAM, энкодером скорости и виброоткликом, WebSocket-сервер на FastAPI и симулятор на Python для работы без платы.'],
    },
  },
  {
    id: 'neptun',
    name: 'Neptun ELTE',
    href: 'https://github.com/Nanda070/Neptun-ELTE',
    stack: 'Flutter, Dart',
    featured: false,
    group: 'other',
    dates: { en: 'University project', ru: 'Университетский проект' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Unofficial Flutter client for ELTE Neptun — calendar, marks, mail.',
      ru: 'Неофициальный Flutter-клиент ELTE Neptun — расписание, оценки, почта.',
    },
    bullets: {
      en: ['University project: a mobile client around ELTE student systems.'],
      ru: ['Учебный проект: мобильный клиент вокруг студенческих систем ELTE.'],
    },
  },
  {
    id: 'lumen',
    name: 'Lumen',
    href: 'https://github.com/Nanda070/Lumen',
    stack: 'Flutter, Dart',
    featured: false,
    group: 'other',
    dates: { en: 'Ongoing', ru: 'В работе' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Local-first Flutter life OS — calendar, tasks, habits, finance. Data stays on device.',
      ru: 'Локальный Flutter life OS — календарь, задачи, привычки, финансы. Данные на устройстве.',
    },
    bullets: {
      en: ['Personal product: iOS-first, local data, EN/RU.'],
      ru: ['Личный продукт: iOS-first, локальные данные, EN/RU.'],
    },
  },
  {
    id: 'rp-state-mirror',
    name: 'RP-State-Mirror',
    href: 'https://github.com/Nanda070/RP-State-Mirror',
    stack: 'TypeScript, discord.js, Next.js, Prisma, PostgreSQL, Docker Compose',
    featured: true,
    group: 'other',
    dates: { en: 'Ongoing', ru: 'В работе' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Discord bot and web dashboard for state factions on the Mirror server of GTA5RP, in use by government structures there. Documents, wanted lists, fines, vehicle and uniform registration, personnel audit, forms and appeals. 145 commits.',
      ru: 'Discord-бот и веб-дашборд для государственных фракций сервера Mirror проекта GTA5RP, используется в гос. структурах. Документы, розыск, штрафы, регистрация транспорта и формы, аудит персонала, обращения. 145 коммитов.',
    },
    bullets: {
      en: ['Used by state structures on the GTA5RP Mirror server.'],
      ru: ['Используется гос. структурами на сервере Mirror проекта GTA5RP.'],
    },
  },
  {
    id: 'sofra',
    name: 'Sofra',
    href: 'https://github.com/Nanda070/Sofra',
    stack: 'Next.js, React, TypeScript, Prisma, PostgreSQL, Tailwind, Auth.js',
    featured: false,
    group: 'other',
    dates: { en: 'In progress', ru: 'В разработке' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Cloud POS and back-office platform for restaurants and cafés in Azerbaijan: cashier terminal, waiter app, kitchen display, inventory, QR table ordering, multi-tenant, Open API. UI in AZ, RU, TR and EN.',
      ru: 'Облачная POS и back-office платформа для ресторанов и кафе в Азербайджане: касса, приложение официанта, кухонный экран, склад, заказ по QR, multi-tenant, Open API. Интерфейс на AZ, RU, TR и EN.',
    },
    bullets: {
      en: ['Work in progress; 33 commits.'],
      ru: ['В разработке; 33 коммита.'],
    },
  },
  {
    id: 'gta5rp-wiki-api',
    name: 'GTA5RP-Wiki-API',
    href: 'https://github.com/Nanda070/GTA5RP-Wiki-API',
    stack: 'TypeScript, Node.js, GitHub Actions',
    featured: false,
    group: 'other',
    dates: { en: '2026', ru: '2026' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Unofficial TypeScript client for the GTA5RP wiki: live map and property snapshots. MIT, documented in EN and RU.',
      ru: 'Неофициальный TypeScript-клиент для вики GTA5RP: живая карта и снимки недвижимости. MIT, документация на EN и RU.',
    },
    bullets: {
      en: ['Typed client with docs, changelog and CI.'],
      ru: ['Типизированный клиент с документацией, changelog и CI.'],
    },
  },
  {
    id: 'astra',
    name: 'ASTRA plugin suite',
    href: 'https://github.com/Nanda070/AstraSMP',
    featured: false,
    group: 'other',
    dates: { en: 'Ongoing', ru: 'В работе' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Four Minecraft server plugins (SMP, build, operator and IP tools) for live servers.',
      ru: 'Четыре плагина для Minecraft-серверов (SMP, строительство, оператор, IP-утилиты) для живых серверов.',
    },
    bullets: {
      en: ['AstraSMP, AstraBuild, AstraOP and AstraIP.'],
      ru: ['AstraSMP, AstraBuild, AstraOP и AstraIP.'],
    },
  },
  {
    id: 'astrasmp',
    name: 'AstraSMP',
    href: 'https://github.com/Nanda070/AstraSMP',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: 'Ongoing', ru: 'В работе' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'ASTRA Minecraft plugin — survival / SMP systems for live servers.',
      ru: 'Плагин ASTRA — системы survival / SMP для живых серверов.',
    },
    bullets: {
      en: ['Server-side systems for survival and SMP gameplay.'],
      ru: ['Серверные системы для survival и SMP.'],
    },
  },
  {
    id: 'astrabuild',
    name: 'AstraBuild',
    href: 'https://github.com/Nanda070/AstraBuild',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: 'Ongoing', ru: 'В работе' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'ASTRA build toolkit — creative and construction helpers for Minecraft worlds.',
      ru: 'Инструменты строительства ASTRA — креатив и застройка Minecraft.',
    },
    bullets: {
      en: ['Build and creative helpers in the ASTRA plugin family.'],
      ru: ['Инструменты строительства в семействе плагинов ASTRA.'],
    },
  },
  {
    id: 'astraop',
    name: 'AstraOP',
    href: 'https://github.com/Nanda070/AstraOP',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: 'Ongoing', ru: 'В работе' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Operator ASTRA plugin — admin power tools for Minecraft servers.',
      ru: 'Админ-плагин ASTRA — операторские инструменты для Minecraft-серверов.',
    },
    bullets: {
      en: ['Operator utilities without a fake full admin panel.'],
      ru: ['Операторские утилиты без фейковой полной админ-панели.'],
    },
  },
  {
    id: 'astraip',
    name: 'AstraIP',
    href: 'https://github.com/Nanda070/AstraIP',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: 'Ongoing', ru: 'В работе' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'IP / network utilities in the ASTRA family for Minecraft identity and access.',
      ru: 'IP / сетевые утилиты ASTRA для доступа и идентичности Minecraft.',
    },
    bullets: {
      en: ['Network and identity helpers for Minecraft servers.'],
      ru: ['Сетевые утилиты и идентичность для Minecraft-серверов.'],
    },
  },
  {
    id: 'idus',
    name: 'IDUS',
    href: 'https://github.com/Nanda070/IDUS',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: 'Ongoing', ru: 'В работе' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Home AI assistant experiment — voice, automation, local intelligence.',
      ru: 'Домашний ИИ-ассистент — голос, автоматизация, локальный интеллект.',
    },
    bullets: {
      en: ['Self-hosted AI home assistant experiments.'],
      ru: ['Эксперименты с self-hosted домашним ИИ-ассистентом.'],
    },
  },
  {
    id: 'pepegago',
    name: 'PepegaGO',
    href: 'https://github.com/Nanda070/PepegaGo',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: 'Ongoing', ru: 'В работе' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Mobile location-based game — memes as first-class game fuel.',
      ru: 'Мобильная игра PepegaGO — мемы как полноценное игровое топливо.',
    },
    bullets: {
      en: ['Location-based mobile game inspired by Pokémon GO energy.'],
      ru: ['Мобильная location-based игра в духе Pokémon GO.'],
    },
  },
  {
    id: 'arcana',
    name: 'Arcana',
    href: 'https://github.com/Nanda070/Arcana',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: 'Ongoing', ru: 'В работе' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Thaumcraft-inspired mod fork — older magic systems on newer Minecraft.',
      ru: 'Форк в духе Thaumcraft — старая магия на новых версиях Minecraft.',
    },
    bullets: {
      en: ['Minecraft magic mod work bringing older systems forward.'],
      ru: ['Работа над Minecraft-модом магии на новых версиях.'],
    },
  },
  {
    id: 'odysseus',
    name: 'Odysseus',
    href: 'https://github.com/Nanda070/prometheus',
    stack: 'Python, Node.js, Docker, SearXNG',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: '2026', ru: '2026' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Self-hosted AI workspace: chat and agents with tools and MCP, deep research, documents, email, notes, calendar. AGPL-3.0.',
      ru: 'Self-hosted AI-воркспейс: чат и агенты с инструментами и MCP, deep research, документы, почта, заметки, календарь. AGPL-3.0.',
    },
    bullets: {
      en: ['Runs locally through Docker Compose.'],
      ru: ['Запускается локально через Docker Compose.'],
    },
  },
  {
    id: 'reverse-proxy',
    name: 'Zero-Allocation Reverse Proxy',
    href: 'https://github.com/Nanda070/Zero-Allocation-Reverse-Proxy',
    stack: 'C#, .NET 8, System.IO.Pipelines',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: 'Early stage', ru: 'Ранняя стадия' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Reverse proxy on .NET 8 built around System.IO.Pipelines, aiming at zero heap allocations on the request path.',
      ru: 'Reverse proxy на .NET 8 вокруг System.IO.Pipelines, цель: ноль аллокаций в куче на пути запроса.',
    },
    bullets: {
      en: ['Benchmarks and load balancing are still on the roadmap.'],
      ru: ['Бенчмарки и балансировка пока в планах.'],
    },
  },
  {
    id: 'tg-ds-bridge',
    name: 'TG-DS-Bridge',
    href: 'https://github.com/Nanda070/TG-DS-Bridge',
    stack: 'Python, discord.py, aiogram, SQLAlchemy (async)',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: '2026', ru: '2026' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Two-way Telegram ↔ Discord sync: messages, media, edits and deletes, with message IDs persisted across restarts.',
      ru: 'Двусторонняя синхронизация Telegram ↔ Discord: сообщения, медиа, правки и удаления, ID сообщений хранятся между перезапусками.',
    },
    bullets: {
      en: ['Dynamic webhooks post Telegram messages under the sender’s name and avatar.'],
      ru: ['Динамические webhooks показывают сообщения из Telegram с именем и аватаром отправителя.'],
    },
  },
  {
    id: 'casino-plugin',
    name: 'Casino-Plugin',
    href: 'https://github.com/Nanda070/Casino-Plugin',
    stack: 'Java',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: '2026', ru: '2026' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Casino plugin for Minecraft 1.21.11 servers.',
      ru: 'Казино-плагин для серверов Minecraft 1.21.11.',
    },
    bullets: {
      en: ['Server-side casino games for survival servers.'],
      ru: ['Серверные казино-игры для survival-серверов.'],
    },
  },
  {
    id: 'rmcord',
    name: 'rmcord',
    href: 'https://github.com/Nanda070/rmcord',
    stack: 'TypeScript',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: '2026', ru: '2026' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Bulk delete your Discord messages from a floating panel.',
      ru: 'Массовое удаление своих сообщений в Discord из плавающей панели.',
    },
    bullets: {
      en: ['Client-side tool for cleaning up Discord message history with a floating UI.'],
      ru: ['Клиентский инструмент для очистки истории сообщений Discord через плавающую панель.'],
    },
  },
  {
    id: 'livewall',
    name: 'LiveWall',
    href: 'https://github.com/Nanda070/LiveWall',
    stack: 'Swift, GLSL, macOS',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: '2026', ru: '2026' },
    role: { en: 'Fork / contributor', ru: 'Форк / контрибьютор' },
    summary: {
      en: 'Live wallpapers for macOS: video, web, GLSL shaders and interactive scenes in Swift.',
      ru: 'Живые обои для macOS: видео, веб, GLSL-шейдеры и интерактивные сцены на Swift.',
    },
    bullets: {
      en: ['Native macOS Wallpaper Engine alternative built with Swift and GLSL shaders.'],
      ru: ['Нативный аналог Wallpaper Engine для macOS на Swift с поддержкой GLSL-шейдеров.'],
    },
  },
  {
    id: 'v-shift',
    name: 'V-Shift',
    href: 'https://github.com/Nanda070/V-Shift',
    stack: 'Go, Windows',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: '2026', ru: '2026' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Riot Games account switcher for Windows.',
      ru: 'Быстрый переключатель аккаунтов Riot Games для Windows.',
    },
    bullets: {
      en: ['Lightweight Go utility to switch Riot Games accounts without re-entering credentials.'],
      ru: ['Лёгкая утилита на Go для переключения аккаунтов Riot Games без повторного ввода пароля.'],
    },
  },
  {
    id: 'valorant-utils',
    name: 'VALORANT-Utils',
    href: 'https://github.com/Nanda070/VALORANT-Utils',
    stack: 'Python',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: '2026', ru: '2026' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'VALORANT utilities packaged in a clean desktop GUI.',
      ru: 'Набор утилит для VALORANT с аккуратным десктопным GUI.',
    },
    bullets: {
      en: ['Desktop helper utilities for VALORANT written in Python.'],
      ru: ['Десктопные утилиты для VALORANT на Python.'],
    },
  },
  {
    id: 'valq-legends',
    name: 'ValqLegends',
    href: 'https://github.com/Nanda070/ValqLegends',
    stack: 'Java, Python, Paper 1.21.11',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: '2026', ru: '2026' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Thirteen legendary weapons with active abilities for Paper 1.21.11.',
      ru: 'Тринадцать легендарных оружий с активными способностями для Paper 1.21.11.',
    },
    bullets: {
      en: ['Custom active abilities and item mechanics for Paper 1.21.11 servers.'],
      ru: ['Кастомные активные способности и механики предметов для серверов Paper 1.21.11.'],
    },
  },
  {
    id: 'valq-upgrader',
    name: 'ValqUpgrader',
    href: 'https://github.com/Nanda070/ValqUpgrader',
    stack: 'Java, Paper 1.21.5',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: '2026', ru: '2026' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Item upgrade wheel with a custom resource pack for Paper 1.21.5 (VALQAUYM).',
      ru: 'Колесо апгрейда предметов с ресурспаком для Paper 1.21.5 (VALQAUYM).',
    },
    bullets: {
      en: ['Interactive upgrade wheel UI driven by a custom Minecraft resource pack.'],
      ru: ['Интерактивное колесо улучшения предметов на базе кастомного ресурспака.'],
    },
  },
  {
    id: 'rattle-type',
    name: 'rattle-type',
    href: 'https://github.com/Nanda070/rattle-type',
    stack: 'Rattle, Rust',
    featured: false,
    group: 'other',
    offResume: true,
    dates: { en: '2026', ru: '2026' },
    role: { en: 'Author', ru: 'Автор' },
    summary: {
      en: 'Typing-speed trainer for the terminal, written in Rattle.',
      ru: 'Тренажёр скорости печати для терминала, написан на Rattle.',
    },
    bullets: {
      en: ['Counts mistakes by Levenshtein distance, so one skipped letter is one mistake, and shows accuracy, time and words per minute.'],
      ru: ['Считает ошибки по расстоянию Левенштейна: пропущенная буква — это одна ошибка. Показывает точность, время и скорость.'],
    },
  },
];

export type ContactItem = {
  id: string;
  label: Copy;
  value: string;
  href?: string;
  copyValue?: string;
};

export const contacts: ContactItem[] = [
  {
    id: 'email',
    label: { en: 'Email', ru: 'Почта' },
    value: siteMeta.email,
    href: `mailto:${siteMeta.email}`,
  },
  {
    id: 'phone',
    label: { en: 'Phone', ru: 'Телефон' },
    value: siteMeta.phoneDisplay,
    href: siteMeta.phoneHref,
  },
  {
    id: 'telegram',
    label: { en: 'Telegram', ru: 'Telegram' },
    value: `@${siteMeta.telegram}`,
    href: siteMeta.telegramHref,
  },
  {
    id: 'github',
    label: { en: 'GitHub', ru: 'GitHub' },
    value: siteMeta.githubUser,
    href: siteMeta.githubHref,
  },
  {
    id: 'discord',
    label: { en: 'Discord', ru: 'Discord' },
    value: siteMeta.discord,
    href: siteMeta.discordProfile,
    copyValue: siteMeta.discord,
  },
  {
    id: 'card',
    label: { en: 'Card', ru: 'Визитка' },
    value: 'nanda.is-a.dev',
    href: siteMeta.cardHref,
  },
];

// Merge the Hungarian copy in; a missing entry should fail the build, not ship English on /hu.
for (const p of projects) {
  const hu = huProjects[p.id];
  if (!hu) throw new Error(`Missing Hungarian copy for project "${p.id}" in src/data/hu.ts`);
  p.dates.hu = hu.dates;
  p.role.hu = hu.role;
  p.summary.hu = hu.summary;
  p.bullets.hu = hu.bullets;
}

stats.forEach((stat, i) => {
  const label = huStats[i];
  if (!label) throw new Error(`Missing Hungarian stat label #${i} in src/data/hu.ts`);
  stat.label.hu = label;
});

for (const c of contacts) {
  const label = huContacts[c.id];
  if (!label) throw new Error(`Missing Hungarian contact label "${c.id}" in src/data/hu.ts`);
  c.label.hu = label;
}

export function featuredProjects() {
  return projects.filter((p) => p.featured);
}

export function projectsByGroup(group: Project['group']) {
  return projects.filter((p) => p.group === group);
}

export function resumeProjects() {
  return projects.filter((p) => p.group === 'other' && !p.offResume);
}

export function experienceForResume() {
  return projects.filter((p) => p.group === 'lead');
}
