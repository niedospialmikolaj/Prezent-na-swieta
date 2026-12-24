// =========================================================
// 1. KONFIGURACJA — TU WPISUJESZ HASŁO, ŻYCZENIA I PODPISY
// =========================================================

const CONFIG = {
  // Jednorazowe hasło (wielkość liter nie ma znaczenia)
  PASSWORD: "leni_prezent",

  // Jednorazowe życzenia świąteczne (wyświetlą się raz, od razu po pierwszym wpisaniu hasła)
  // Nowa linia to \n, pusty akapit to \n\n. Nie używaj w środku zwykłego znaku "
CHRISTMAS_TITLE: "Wesołych Świąt",
  CHRISTMAS_WISHES: `Kochanie, w te święta (następne już nie) życzę Ci przede wszystkim, żebyś została dokładnie taką Misią, jaką Cię poznałem i w jakiej się zakochałem.

Żebyś każdego dnia wstawała z tym swoim pięknym uśmiechem i z nim szła spać.

Przysięgam, że ten uśmiech tak mi poprawia humor, że I can't.

Do tego masy pięknych wspomnień z rodziną, znajomymi i ze mną

A jak o wspomnieniach mowa, to tutaj ich trochę znajdziesz \u{1F61B}`,

  // Harmonogram: 51 dni od 25 grudnia 2026 do 13 lutego 2027
  // (miesiące liczone od 0: 11 = grudzień, 1 = luty)
  START_YEAR: 2026,
  START_MONTH: 11,
  START_DAY: 25,

  // Data Walentynek dla dolnego licznika
  VALENTINES_YEAR: 2027,
  VALENTINES_MONTH: 1,
  VALENTINES_DAY: 14,

  // TESTY LOKALNE: wpisz np. "2026-12-25" albo "2026-12-28", żeby sprawdzić
  // działanie w wybrany dzień i zblurowane zaległe zdjęcia w Archiwum.
  // PRZED WRZUCENIEM NA GITHUBA ZOSTAW KONIECZNIE: null
  TEST_DATE: null,

  // 51 zdjęć (1.jpg – 51.jpg) oraz 77 utworów w folderze muzyka/ (1.m4a – 77.m4a)
  TOTAL_PHOTOS: 51,
  TOTAL_SONGS: 77,
  MIN_PHOTO_GAP: 5,

  // Foldery i rozszerzenia
  PHOTOS_DIR: "zdjecia",
  PHOTO_EXT: "jpg",
  MUSIC_DIR: "muzyka",
  MUSIC_EXT: "m4a",

  // Twoje podpisy pod 51 zdjęć (nowa linia to \n, nie używaj w środku zwykłego ")
  CAPTIONS: {
    1: "Chciałbym wstawać tak codziennie\u{1F63C}",
    2: "Najlepsze poranki to te przy tobie\u{1F61B}",
    3: "SOOO PRZEZNACZENIE\u{1F60D}",
    4: "Gotowanie pancake z Misia o poranku\u{1F61B}",
    5: "Cute Misia zawsze on top\u{1F51D}",
    6: "W drodzę na hellwin u Zuzki\u{1F63C}",
    7: "Cheeky rysix\u{1F608}",
    8: "Obvix że winner couple w gry małżeńskie, nie mogło być inaczej\u{1F60E}",
    9: "Main character Misix\u{1F60E}",
    10: "Pierwsze snusy 20mg!!\u{1F60E}",
    11: "Nawet wyjścia z Filipem przy tobie są fajne\u{1F609}",
    12: "Pumpkin spicy double randka na dzień dziewczyny",
    13: "Kocham Cię jeść\u{1F608}",
    14: "Power couple, przedstawiciele Kraków Airport\u{1F60E}",
    15: "Hihi",
    16: "Mega coolski gumki a ten warming to w ogóle hahahhaaha\u{1F61B}",
    17: "Śpiąca Misia mega cutee\u{1F97A}",
    18: "Nawet z lagami mogłbym gadać z tobą cały dzień\u{1F97A}",
    19: "MEGAA SŁODKIE",
    20: "Wschód słońca i moja piękna Misia. Zajebisty czas ten tydzień free house u mnie. Chyba najlepsze wspomnienie z tego roku",
    21: "That sex must have been incredible, nawet rysix przyszła\u{1F61B}",
    22: "Rybak byłby dumny że taką evil fine shyty zrizzowałem\u{1F61B}",
    23: "SUKKKAAAA",
    24: "Chyba prezent się udał hihi (mam nadzieje że ten też)",
    25: "UUU mocnee wtedy chyba na zaćmienie mieliśmy jechać ale wszyscy wiemy jak to się skończyło\u{1F609}",
    26: "Udawanie że nas nic nie łaczy hahahahah to było mega dobre a po odwiezieniu Zuzki i Magdy wisienka na torcie\u{1F608}",
    27: "Zajebiste jedzenie robisz, wife material w chuj\u{1F60D}",
    28: "Whatttheflipek so not me, ja jestem przecież nonchalant\u{1F644}",
    29: "Tu się zastanawiałem jak skończyłem w performative kawiarni hahahhhaha i najgo jeszcze to pytanie czy na mleku krowim\u{1F644}",
    30: "SUKKII, mega performative couple w performative kawiarni. Super randka\u{1F63C}",
    31: "Śniadanko a potem deser\u{1F608}",
    32: "Bro próbuje grać performatywnego z kotem żeby zrizzować bad bih\u{1F644}",
    33: "Wracasz sobie z siłowni a tu Misix z pizza, best thing ever",
    34: "Promieniejszzz, mega suczkaa\u{1F63C}",
    35: "zajebista kobieta, zajebista randka, zajebisty sex czego chceć więcej",
    36: "Check czy po annanasie jest słodsza sperma, just in case",
    37: "Me learning to cook cuz my future wife might poison me",
    38: "UUUU, wolałbym szminusie na innych żyłach\u{1F608} ale nie pogardzę na tych",
    39: "Spanie przy tobie jest tak 1000000x bardziej regenrujące, ciekawe dlaczego\u{1F914}",
    40: "Soo chajzerowie of us\u{1F63B}",
    41: "\"Makaron wydaje twoje odgłosy\"",
    42: "Ulubiony fotel w domu leni_priv i kocyk\u{1F63B}",
    43: "Wzrok rysixa hahahahhahaha",
    44: "Ciastka, melko, top model i moja misia\u{1F63B}",
    45: "The best puhing ever\u{1F609}",
    46: "W oczekwianiu na Zuzke i Madzie",
    47: "WHATTTHEE, Arabski szejk rizzler",
    48: "Kaonuts a potem nuting\u{1F608}",
    49: "Gwałcenie nogi przy Poli...",
    50: "Taki bicek na lepszy dzień\u{1F63C}",
    51: "SUKKKAA i the happiest man alive\u{1F61B}"
  }
};

// =========================================================
// 2. LOGIKA APLIKACJI — PONIŻEJ NIE MUSISZ NIC ZMIENIAĆ
// =========================================================

const STORAGE_KEYS = {
  AUTH: "album_device_unlocked_v3",
  WISHES_SEEN: "album_christmas_wishes_seen_v3",
  STATE: "album_calendar_state_v3"
};

const els = {
  lockScreen: document.getElementById("lock-screen"),
  lockForm: document.getElementById("lock-form"),
  passwordInput: document.getElementById("password-input"),
  lockError: document.getElementById("lock-error"),
  lockCard: document.querySelector(".lock-card"),

  wishesScreen: document.getElementById("wishes-screen"),
  wishesTitle: document.getElementById("wishes-title"),
  wishesBody: document.getElementById("wishes-body"),
  wishesContinueBtn: document.getElementById("wishes-continue-btn"),

  menuScreen: document.getElementById("menu-screen"),
  menuProgress: document.getElementById("menu-progress"),
  archiveBadge: document.getElementById("archive-badge"),
  menuReady: document.getElementById("menu-ready"),
  menuLocked: document.getElementById("menu-locked"),
  menuFinished: document.getElementById("menu-finished"),
  readyEyebrow: document.getElementById("ready-eyebrow"),
  lockedEyebrow: document.getElementById("locked-eyebrow"),
  lockedNote: document.getElementById("locked-note"),
  finishedEyebrow: document.getElementById("finished-eyebrow"),
  finishedTitle: document.getElementById("finished-title"),
  finishedNote: document.getElementById("finished-note"),
  countdown: document.getElementById("countdown"),
  valentinesCountdown: document.getElementById("valentines-countdown"),
  openArchiveBtn: document.getElementById("open-archive-btn"),
  lockedArchiveBtn: document.getElementById("locked-archive-btn"),
  finishedArchiveBtn: document.getElementById("finished-archive-btn"),

  viewerScreen: document.getElementById("viewer-screen"),
  viewerBackBtn: document.getElementById("viewer-back-btn"),
  viewerBackLabel: document.getElementById("viewer-back-label"),
  viewerMeta: document.getElementById("viewer-meta"),
  viewerImg: document.getElementById("viewer-img"),
  viewerCaption: document.getElementById("viewer-caption"),
  audioToggleBtn: document.getElementById("audio-toggle-btn"),
  iconSoundOn: document.getElementById("icon-sound-on"),
  iconSoundOff: document.getElementById("icon-sound-off"),

  archiveScreen: document.getElementById("archive-screen"),
  archiveBackBtn: document.getElementById("archive-back-btn"),
  archiveCount: document.getElementById("archive-count"),
  archiveEmpty: document.getElementById("archive-empty"),
  archiveGrid: document.getElementById("archive-grid")
};

const photoCardEl = document.querySelector(".photo-card");

const audio = new Audio();
audio.loop = true;
audio.preload = "auto";

let isMuted = false;
let menuTimer = null;
let viewerReturnTo = "menu";

function getNow() {
  if (CONFIG.TEST_DATE) {
    const [y, m, d] = CONFIG.TEST_DATE.split("-").map(Number);
    const real = new Date();
    return new Date(y, m - 1, d, real.getHours(), real.getMinutes(), real.getSeconds());
  }
  return new Date();
}

function getDayIndex(dateObj) {
  const startUtc = Date.UTC(CONFIG.START_YEAR, CONFIG.START_MONTH, CONFIG.START_DAY);
  const curUtc = Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
  return Math.floor((curUtc - startUtc) / (24 * 60 * 60 * 1000));
}

function getDateForDayIndex(dayIndex) {
  return new Date(CONFIG.START_YEAR, CONFIG.START_MONTH, CONFIG.START_DAY + dayIndex);
}

function formatDayDate(dayIndex) {
  return getDateForDayIndex(dayIndex).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

const SCHEDULE_SEED = 20261225;

function createSeededRandom(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleArray(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generatePhotoOrder(total, minGap, rng) {
  for (let attempt = 0; attempt < 200; attempt++) {
    const pool = Array.from({ length: total }, (_, i) => i + 1);
    const order = [];
    let ok = true;

    while (pool.length > 0) {
      let candidates = pool;
      if (order.length > 0) {
        const last = order[order.length - 1];
        const far = pool.filter((id) => Math.abs(id - last) >= minGap);
        if (far.length === 0) {
          ok = false;
          break;
        }
        candidates = far;
      }
      const picked = candidates[Math.floor(rng() * candidates.length)];
      order.push(picked);
      pool.splice(pool.indexOf(picked), 1);
    }

    if (ok) return order;
  }
  return shuffleArray(Array.from({ length: total }, (_, i) => i + 1), rng);
}

function createDeterministicSchedule() {
  const rng = createSeededRandom(SCHEDULE_SEED);
  const photos = generatePhotoOrder(CONFIG.TOTAL_PHOTOS, CONFIG.MIN_PHOTO_GAP, rng);
  const songs = shuffleArray(Array.from({ length: CONFIG.TOTAL_SONGS }, (_, i) => i + 1), rng);

  return photos.map((photoId, idx) => ({
    dayIndex: idx,
    photoId,
    songId: songs[idx % songs.length],
    opened: false,
    openedAt: null
  }));
}

function loadState() {
  const schedule = createDeterministicSchedule();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STATE);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.openedMap === "object" && parsed.openedMap !== null) {
        schedule.forEach((entry) => {
          if (parsed.openedMap[entry.dayIndex]) {
            entry.opened = true;
            entry.openedAt = parsed.openedMap[entry.dayIndex];
          }
        });
      }
    }
  } catch (_) {}
  return { schedule };
}

function saveState(st) {
  const openedMap = {};
  st.schedule.forEach((entry) => {
    if (entry.opened) {
      openedMap[entry.dayIndex] = entry.openedAt || Date.now();
    }
  });
  try {
    localStorage.setItem(STORAGE_KEYS.STATE, JSON.stringify({ openedMap }));
  } catch (_) {}
}

let state = loadState();

function photoPath(id) {
  return `${CONFIG.PHOTOS_DIR}/${id}.${CONFIG.PHOTO_EXT}`;
}

function songPath(id) {
  return `${CONFIG.MUSIC_DIR}/${id}.${CONFIG.MUSIC_EXT}`;
}

function formatCountdown(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
  const s = String(totalSec % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function getNextMidnightMs(now) {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
  return Math.max(0, next - now);
}

function getStartMs(now) {
  const start = new Date(CONFIG.START_YEAR, CONFIG.START_MONTH, CONFIG.START_DAY, 0, 0, 0);
  return Math.max(0, start - now);
}

function updateValentinesCountdown() {
  if (!els.valentinesCountdown) return;

  const now = getNow();
  const targetStart = new Date(
    CONFIG.VALENTINES_YEAR,
    CONFIG.VALENTINES_MONTH,
    CONFIG.VALENTINES_DAY,
    0, 0, 0
  );
  const targetEnd = new Date(
    CONFIG.VALENTINES_YEAR,
    CONFIG.VALENTINES_MONTH,
    CONFIG.VALENTINES_DAY + 1,
    0, 0, 0
  );

  if (now >= targetStart && now < targetEnd) {
    els.valentinesCountdown.textContent = "Szczęśliwych Walentynek!";
    return;
  }

  if (now >= targetEnd) {
    els.valentinesCountdown.textContent = `Walentynki ${CONFIG.VALENTINES_YEAR}`;
    return;
  }

  const diff = targetStart - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);

  if (days > 0) {
    const dayWord = days === 1 ? "dzień" : "dni";
    els.valentinesCountdown.textContent =
      `Do Walentynek: ${days} ${dayWord} · ${String(hours).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m`;
  } else {
    els.valentinesCountdown.textContent =
      `Do Walentynek: ${String(hours).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m`;
  }
}

function getCounts(todayIdx) {
  const openedCount = state.schedule.filter((e) => e.opened).length;
  const pastLimit = Math.max(0, Math.min(todayIdx, CONFIG.TOTAL_PHOTOS));
  const missedCount = state.schedule.filter((e) => e.dayIndex < pastLimit && !e.opened).length;
  return { openedCount, missedCount };
}

function updatePhotoRatio() {
  const { naturalWidth: w, naturalHeight: h } = els.viewerImg;
  if (!w || !h || !photoCardEl) return;
  const ratio = w / h;
  photoCardEl.style.setProperty("--photo-ratio", ratio);
  photoCardEl.style.setProperty("--photo-sqrt", Math.sqrt(ratio));
}

els.viewerImg.addEventListener("load", updatePhotoRatio);

function updateAudioIcon() {
  els.iconSoundOn.classList.toggle("hidden", isMuted);
  els.iconSoundOff.classList.toggle("hidden", !isMuted);
}

function playSong(songId) {
  if (!songId) return;
  audio.src = songPath(songId);
  audio.currentTime = 0;
  audio.muted = isMuted;
  updateAudioIcon();
  audio.play().catch(() => {});
}

function stopAudio() {
  audio.pause();
  audio.currentTime = 0;
}

function showOnly(screenEl) {
  [els.lockScreen, els.wishesScreen, els.menuScreen, els.viewerScreen, els.archiveScreen].forEach((s) => {
    s.classList.toggle("hidden", s !== screenEl);
  });
}

function stopMenuTimer() {
  if (menuTimer) {
    clearInterval(menuTimer);
    menuTimer = null;
  }
}

function showWishesOrMenu() {
  const hasWishes = (CONFIG.CHRISTMAS_WISHES || "").trim().length > 0;
  const alreadySeen = localStorage.getItem(STORAGE_KEYS.WISHES_SEEN) === "true";

  if (hasWishes && !alreadySeen) {
    els.wishesTitle.textContent = CONFIG.CHRISTMAS_TITLE || "Wesołych Świąt";
    els.wishesBody.textContent = CONFIG.CHRISTMAS_WISHES.trim();
    showOnly(els.wishesScreen);
  } else {
    renderMenu();
  }
}

function renderMenu() {
  stopAudio();
  stopMenuTimer();
  showOnly(els.menuScreen);

  const now = getNow();
  const todayIdx = getDayIndex(now);
  const { openedCount, missedCount } = getCounts(todayIdx);

  els.menuProgress.textContent = `${openedCount} / ${CONFIG.TOTAL_PHOTOS}`;

  if (missedCount > 0) {
    els.archiveBadge.textContent = String(missedCount);
    els.archiveBadge.classList.remove("hidden");
  } else {
    els.archiveBadge.classList.add("hidden");
  }

  els.menuReady.classList.add("hidden");
  els.menuLocked.classList.add("hidden");
  els.menuFinished.classList.add("hidden");

  updateValentinesCountdown();

  let countdownMode = null; // "start" | "midnight" | null

  if (todayIdx < 0) {
    // Przed 25 grudnia
    countdownMode = "start";
    els.lockedEyebrow.textContent = "PIERWSZE WSPOMNIENIE ZA";
    els.lockedNote.textContent = "Pierwsze wspomnienie otworzy się o północy 25 grudnia.";
    els.lockedArchiveBtn.classList.add("hidden");
    els.countdown.textContent = formatCountdown(getStartMs(now));
    els.menuLocked.classList.remove("hidden");
  } else if (todayIdx < CONFIG.TOTAL_PHOTOS) {
    const todayEntry = state.schedule[todayIdx];

    if (!todayEntry.opened) {
      els.readyEyebrow.textContent = `DZIEŃ ${todayIdx + 1} Z ${CONFIG.TOTAL_PHOTOS}`;
      els.menuReady.classList.remove("hidden");
    } else if (todayIdx < CONFIG.TOTAL_PHOTOS - 1) {
      countdownMode = "midnight";
      els.lockedEyebrow.textContent = "KOLEJNE WSPOMNIENIE ZA";
      els.lockedNote.textContent = missedCount > 0
        ? "Dzisiejsza chwila została już odkryta.\nW archiwum czekają jeszcze nieodkryte dni."
        : "Dzisiejsza chwila została już odkryta.\nMożesz wrócić do niej w archiwum.";
      els.lockedArchiveBtn.classList.remove("hidden");
      els.countdown.textContent = formatCountdown(getNextMidnightMs(now));
      els.menuLocked.classList.remove("hidden");
    } else {
      // 13 lutego i dzisiejsze zdjęcie już odkryte
      renderFinishedBlock(missedCount);
    }
  } else {
    // 14 lutego i później
    renderFinishedBlock(missedCount);
  }

  menuTimer = setInterval(() => {
    const tickNow = getNow();
    updateValentinesCountdown();

    if (getDayIndex(tickNow) !== todayIdx) {
      renderMenu();
      return;
    }

    if (countdownMode === "start") {
      const left = getStartMs(tickNow);
      if (left <= 0) renderMenu();
      else els.countdown.textContent = formatCountdown(left);
    } else if (countdownMode === "midnight") {
      const left = getNextMidnightMs(tickNow);
      if (left <= 0) renderMenu();
      else els.countdown.textContent = formatCountdown(left);
    }
  }, 1000);
}

function renderFinishedBlock(missedCount) {
  if (missedCount > 0) {
    els.finishedEyebrow.textContent = "ZALEGŁE WSPOMNIENIA";
    els.finishedTitle.textContent = "Czekają w archiwum";
    els.finishedNote.textContent =
      "Wszystkie dni już nadeszły, ale w archiwum czekają jeszcze nieodkryte zdjęcia.";
  } else {
    els.finishedEyebrow.textContent = "WSZYSTKIE ODKRYTE";
    els.finishedTitle.textContent = "Pełna kolekcja";
    els.finishedNote.textContent =
      `Odkryłaś już wszystkie ${CONFIG.TOTAL_PHOTOS} wspomnień.\nWszystkie czekają na Ciebie w archiwum.`;
  }
  els.menuFinished.classList.remove("hidden");
}

function openViewer(entry, returnTo) {
  stopMenuTimer();
  viewerReturnTo = returnTo;
  els.viewerBackLabel.textContent = returnTo === "archive" ? "Archiwum" : "Menu";
  els.viewerMeta.textContent = formatDayDate(entry.dayIndex);
  els.viewerImg.src = photoPath(entry.photoId);
  if (els.viewerImg.complete && els.viewerImg.naturalWidth) {
    updatePhotoRatio();
  }
  els.viewerCaption.textContent = (CONFIG.CAPTIONS[entry.photoId] || "").trim();

  showOnly(els.viewerScreen);
  playSong(entry.songId);
}

function unlockTodayMemory() {
  const todayIdx = getDayIndex(getNow());
  if (todayIdx < 0 || todayIdx >= CONFIG.TOTAL_PHOTOS) {
    renderMenu();
    return;
  }

  const entry = state.schedule[todayIdx];
  if (!entry || entry.opened) {
    renderMenu();
    return;
  }

  entry.opened = true;
  entry.openedAt = Date.now();
  saveState(state);

  openViewer(entry, "menu");
}

function renderArchive() {
  stopAudio();
  stopMenuTimer();
  showOnly(els.archiveScreen);

  const todayIdx = getDayIndex(getNow());
  const { openedCount } = getCounts(todayIdx);
  const pastLimit = Math.max(0, Math.min(todayIdx, CONFIG.TOTAL_PHOTOS));

  els.archiveCount.textContent = `${openedCount} / ${CONFIG.TOTAL_PHOTOS}`;
  els.archiveGrid.innerHTML = "";

  // W archiwum pokazujemy wszystkie odkryte dni + zblurowane dni z przeszłości
  const visibleEntries = state.schedule
    .filter((entry) => entry.opened || entry.dayIndex < pastLimit)
    .reverse();

  if (visibleEntries.length === 0) {
    els.archiveEmpty.classList.remove("hidden");
    return;
  }

  els.archiveEmpty.classList.add("hidden");

  visibleEntries.forEach((entry) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const isMissed = !entry.opened;
    btn.className = isMissed ? "archive-item is-blurred" : "archive-item";

    btn.innerHTML = `
      <div class="archive-thumb">
        <img src="${photoPath(entry.photoId)}" alt="Wspomnienie" loading="lazy" />
        ${isMissed ? '<div class="blur-overlay"><span class="blur-pill">✿ Odkryj</span></div>' : ""}
      </div>
      <span class="archive-date">${formatDayDate(entry.dayIndex)}</span>
    `;

    btn.addEventListener("click", () => {
      if (!entry.opened) {
        entry.opened = true;
        entry.openedAt = Date.now();
        saveState(state);
      }
      openViewer(entry, "archive");
    });

    els.archiveGrid.appendChild(btn);
  });
}

// --- ZDARZENIA ---

els.lockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = els.passwordInput.value.trim().toLowerCase();
  const expected = CONFIG.PASSWORD.trim().toLowerCase();

  if (entered === expected) {
    localStorage.setItem(STORAGE_KEYS.AUTH, "true");
    els.lockError.textContent = "";
    showWishesOrMenu();
  } else {
    els.lockError.textContent = "Nieprawidłowe hasło — spróbuj ponownie.";
    els.lockCard.classList.remove("shake");
    void els.lockCard.offsetWidth;
    els.lockCard.classList.add("shake");
    els.passwordInput.select();
  }
});

els.wishesContinueBtn.addEventListener("click", () => {
  localStorage.setItem(STORAGE_KEYS.WISHES_SEEN, "true");
  renderMenu();
});

els.menuReady.addEventListener("click", unlockTodayMemory);
els.menuReady.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    unlockTodayMemory();
  }
});

els.openArchiveBtn.addEventListener("click", renderArchive);
els.lockedArchiveBtn.addEventListener("click", renderArchive);
els.finishedArchiveBtn.addEventListener("click", renderArchive);

els.archiveBackBtn.addEventListener("click", renderMenu);

els.viewerBackBtn.addEventListener("click", () => {
  if (viewerReturnTo === "archive") {
    renderArchive();
  } else {
    renderMenu();
  }
});

els.audioToggleBtn.addEventListener("click", () => {
  isMuted = !isMuted;
  audio.muted = isMuted;
  if (!isMuted && audio.paused && audio.src) {
    audio.play().catch(() => {});
  }
  updateAudioIcon();
});

// Start aplikacji
if (localStorage.getItem(STORAGE_KEYS.AUTH) === "true") {
  showWishesOrMenu();
} else {
  showOnly(els.lockScreen);
  els.passwordInput.focus();
}
