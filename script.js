(() => {
  "use strict";

  // Optional: Hier deinen LinkedIn-Profil-Link eintragen (z. B. "https://www.linkedin.com/in/monir-ghorbani").
  // Sobald eine URL eingetragen ist, erscheinen die LinkedIn-Buttons automatisch im Kontaktbereich & Footer.
  const LINKEDIN_URL = "";

  const translations = {
    de: {
      pageTitle: "Monir Ghorbani — Softwareentwicklung & Portfolio",
      metaDesc:
        "Persönliches Portfolio von Monir Ghorbani — Student an der Westfälischen Hochschule Gelsenkirchen mit Fokus auf Java, Spring Boot und Webentwicklung.",
      skipToContent: "Zum Hauptinhalt springen",
      homeLinkLabel: "Startseite",
      navLabel: "Hauptnavigation",
      mobileNavLabel: "Mobile Navigation",
      langGroupLabel: "Sprache wählen",
      profileCardLabel: "Kurzprofil",
      navProjects: "Projekte",
      navExperience: "Erfahrung",
      navEducation: "Ausbildung",
      navSkills: "Kenntnisse",
      navContact: "Kontakt",
      switchToDark: "Zum Dunkelmodus wechseln",
      switchToLight: "Zum Hellmodus wechseln",
      toggleMenu: "Menü öffnen",
      heroSubtitle:
        "Student & Entwickler mit Fokus auf Java, Spring Boot und moderne Webanwendungen.",
      heroBio:
        "Ich entwickle gerne mit Java, JavaScript und HTML/CSS — von sauberen REST-APIs bis hin zu mehrsprachigen Echtzeit-Webapps. Neben der technischen Umsetzung beobachte ich aufmerksam, was im Alltag oder am Markt fehlt, und verwandle eigene Ideen in funktionierende Software.",
      factStudyLabel: "Studium",
      factStudyValue: "Westfälische Hochschule Gelsenkirchen",
      factFocusLabel: "Fokus",
      factLanguagesLabel: "Sprachen",
      factLanguagesValue: "Deutsch · Englisch · Persisch / Dari",
      projectsEyebrow: "Ausgewählte Arbeiten",
      projectsTitle: "GitHub-Projekte",
      projectsLead:
        "Nach links oder rechts wischen, um durch meine Java- und Web-Projekte zu blättern.",
      carouselPrev: "Vorheriges Projekt",
      carouselNext: "Nächstes Projekt",
      carouselSlidesLabel: "Projektkarten",
      carouselMarkersLabel: "Projekt auswählen",
      slidePos: "{n} von {total}: {name}",
      markerGoTo: "Zu Projekt {n} springen: {name}",
      pSwiftType: "Java Library · Concurrency",
      pSwiftDesc:
        "Leichtgewichtige, threadsichere In-Memory-LRU- & TTL-Cache-Bibliothek für Java 21 ohne externe Laufzeitabhängigkeiten – mit O(1)-LRU-Verdrängung, pro-Eintrag-TTL, Cache-Aside-Helper (getOrCompute) und Live-Metriken.",
      pSwiftH1: "Thread-sicher via ReentrantLock & CacheStats-Record (Hit-Rate, Evictions)",
      pSwiftH2: "Deterministische TTL-Tests per injizierbarer java.time.Clock & GitHub-Actions-CI",
      tagsSwiftCache: "Technologien für SwiftCache",
      viewCodeSwiftCache: "Repository SwiftCache auf GitHub",
      p1Type: "Backend · REST API",
      p1Desc:
        "Produktionsnaher URL-Shortener als REST-API mit Spring Boot: erzeugt eindeutige 6-stellige Base62-Kurzlinks mit HTTP-302-Weiterleitung, Klick-Statistiken, Eingabevalidierung und zentraler JSON-Fehlerbehandlung.",
      p1H1: "OpenAPI / Swagger-UI & JUnit-/MockMvc-Integrationstests",
      p1H2: "Multi-Stage-Dockerfile & automatisierte GitHub-Actions-CI",
      tagsLinkForge: "Technologien für LinkForge",
      viewCodeLinkForge: "Repository LinkForge auf GitHub",
      pDupType: "CLI-Tool · Filesystem",
      pDupDesc:
        "Schneller Duplikat-Dateifinder für die Kommandozeile mit zweistufigem Algorithmus: Vorfilterung nach Dateigröße und speicherschonendes 8-KB-Streaming-SHA-256-Hashing nur für Kandidaten.",
      pDupH1: "Filter nach Größe & Dateiendung (--min-size, --ext) sowie JSON-Ausgabe",
      pDupH2: "Ausführbare Fat-JAR (Maven Shade), JUnit-5-Tests (@TempDir) & CI",
      tagsDupSweep: "Technologien für DupSweep",
      viewCodeDupSweep: "Repository DupSweep auf GitHub",
      p2Type: "Echtzeit-Webapp · Telegram Mini App",
      p2Desc:
        "Echtzeit-Multiplayer-Spieleplattform für Browser und Telegram mit 14 klassischen Brett-, Karten-, Logik- und Partyspielen (u. a. Schach, Backgammon, Ludo, Hokm, Codenames, Mafia und Sudoku).",
      p2H1: "Live-Lobbys, KI-Bots, monatliche Bestenlisten & modulare Plugin-Engine",
      p2H2: "Dreisprachige Oberfläche: Persisch (RTL), Deutsch & Englisch",
      tagsShahrbazi: "Technologien für Shahrbazi",
      viewCodeShahrbazi: "Repository Shahrbazi auf GitHub",
      allRepos: "Alle Repositories auf GitHub (@Rin0m) ansehen",
      expEyebrow: "Werdegang",
      expTitle: "Praktische Erfahrung",
      exp1Role: "Gelenktes Praktikum zum Erwerb der Fachhochschulreife",
      exp2Role: "Praktikum im Architekturbüro",
      exp3Role: "Praktische Erfahrung & ehrenamtliche Mitarbeit",
      exp4Role: "Vollzeitbeschäftigung",
      eduEyebrow: "Bildungsweg",
      eduTitle: "Studium & Ausbildung",
      edu1Date: "Seit 10/2025",
      edu1Role: "Studium",
      edu2Role: "Fachhochschulreife",
      edu3Role: "Ausbildungsvorbereitung (Internationale Förderklasse)",
      edu4School: "Weiterführende Schule Rachnamai, Iran",
      edu4Role: "Schulische Ausbildung",
      edu5School: "Grundschule Sarasiab, Iran",
      edu5Role: "Grundschulbildung",
      skillsEyebrow: "Kompetenzen",
      skillsTitle: "Kenntnisse & Sprachen",
      skillCat1: "Programmiersprachen & Web",
      skillCat2: "Backend, Tools & Software",
      skillCat3: "Sprachen",
      skillCat4: "Interessen",
      langPersian: "Persisch / Dari",
      langGerman: "Deutsch",
      langEnglish: "Englisch",
      lvlNative: "Muttersprache",
      lvlGood: "Gut",
      hobbyMusic: "Musik",
      hobbyCooking: "Kochen",
      hobbyRunning: "Joggen",
      contactEyebrow: "Austausch & Zusammenarbeit",
      contactTitle: "Kontakt",
      contactLead:
        "Du möchtest dich über ein Projekt austauschen, zusammenarbeiten oder hast eine Frage? Schreib mir gerne per E-Mail oder schau auf GitHub vorbei.",
      copyEmail: "E-Mail kopieren",
      emailCopied: "E-Mail kopiert ✓",
      emailCopyFallback: "E-Mail-Adresse: mo.ghorbani@gmx.de",
      githubProfile: "GitHub-Profil",
      langSwitched: "Sprache auf Deutsch umgestellt."
    },
    en: {
      pageTitle: "Monir Ghorbani — Software Development & Portfolio",
      metaDesc:
        "Personal portfolio of Monir Ghorbani — Student at Westfälische Hochschule Gelsenkirchen focusing on Java, Spring Boot, and modern web applications.",
      skipToContent: "Skip to main content",
      homeLinkLabel: "Home",
      navLabel: "Primary",
      mobileNavLabel: "Mobile",
      langGroupLabel: "Choose language",
      profileCardLabel: "Quick Profile",
      navProjects: "Projects",
      navExperience: "Experience",
      navEducation: "Education",
      navSkills: "Skills",
      navContact: "Contact",
      switchToDark: "Switch to dark mode",
      switchToLight: "Switch to light mode",
      toggleMenu: "Toggle menu",
      heroSubtitle:
        "Student & developer focusing on Java, Spring Boot, and modern web applications.",
      heroBio:
        "I enjoy building software with Java, JavaScript, and HTML/CSS — from production-style REST APIs to multilingual real-time web apps. Beyond writing code, I love spotting gaps in the market and turning new ideas into working products.",
      factStudyLabel: "University",
      factStudyValue: "Westfälische Hochschule Gelsenkirchen",
      factFocusLabel: "Focus",
      factLanguagesLabel: "Languages",
      factLanguagesValue: "German · English · Persian / Dari",
      projectsEyebrow: "Selected Work",
      projectsTitle: "GitHub Projects",
      projectsLead:
        "Swipe left or right to browse my Java and web projects.",
      carouselPrev: "Previous project",
      carouselNext: "Next project",
      carouselSlidesLabel: "Project slides",
      carouselMarkersLabel: "Choose a project",
      slidePos: "{n} of {total}: {name}",
      markerGoTo: "Go to project {n}: {name}",
      pSwiftType: "Java Library · Concurrency",
      pSwiftDesc:
        "Lightweight, zero-dependency, thread-safe in-memory LRU + TTL cache library for Java 21 — featuring O(1) LRU eviction, per-entry TTL expiration, cache-aside getOrCompute helper, and live metrics.",
      pSwiftH1: "Thread-safe via ReentrantLock & immutable CacheStats record (hit rate, evictions)",
      pSwiftH2: "Deterministic TTL tests via injectable java.time.Clock & GitHub Actions CI",
      tagsSwiftCache: "Technologies for SwiftCache",
      viewCodeSwiftCache: "SwiftCache repository on GitHub",
      p1Type: "Backend · REST API",
      p1Desc:
        "Production-style URL Shortener REST API built with Spring Boot: generates unique 6-character Base62 short codes with HTTP 302 redirects, click tracking, Bean Validation, and centralized JSON error handling.",
      p1H1: "OpenAPI / Swagger UI & JUnit / MockMvc integration tests",
      p1H2: "Multi-stage Dockerfile & automated GitHub Actions CI",
      tagsLinkForge: "Technologies for LinkForge",
      viewCodeLinkForge: "LinkForge repository on GitHub",
      pDupType: "CLI Tool · Filesystem",
      pDupDesc:
        "Fast, lightweight duplicate file finder CLI built with Java 21 and Picocli using a two-stage pipeline: file-size pre-filtering followed by constant-memory 8 KB streaming SHA-256 hashing.",
      pDupH1: "Size & extension filters (--min-size, --ext) plus human-readable or --json output",
      pDupH2: "Runnable fat JAR (Maven Shade), JUnit 5 (@TempDir) tests & GitHub Actions CI",
      tagsDupSweep: "Technologies for DupSweep",
      viewCodeDupSweep: "DupSweep repository on GitHub",
      p2Type: "Real-Time Web App · Telegram Mini App",
      p2Desc:
        "Real-time multiplayer game hub for browser and Telegram featuring 14 classic board, card, logic, and party games (including Chess, Backgammon, Ludo, Hokm, Codenames, Mafia, and Sudoku).",
      p2H1: "Live lobbies, AI bots, monthly leaderboards & modular plugin engine",
      p2H2: "Trilingual interface: Persian (RTL), German & English",
      tagsShahrbazi: "Technologies for Shahrbazi",
      viewCodeShahrbazi: "Shahrbazi repository on GitHub",
      allRepos: "View all repositories on GitHub (@Rin0m)",
      expEyebrow: "Background",
      expTitle: "Practical Experience",
      exp1Role: "Guided internship for university entrance qualification (Fachhochschulreife)",
      exp2Role: "Architecture studio internship",
      exp3Role: "Practical & volunteer experience",
      exp4Role: "Full-time employment",
      eduEyebrow: "Academic Path",
      eduTitle: "Education",
      edu1Date: "Since 10/2025",
      edu1Role: "University Studies",
      edu2Role: "University of Applied Sciences Entrance Qualification (Fachhochschulreife)",
      edu3Role: "Vocational Preparation (International Support Class)",
      edu4School: "Rachnamai Secondary School, Iran",
      edu4Role: "Secondary Education",
      edu5School: "Sarasiab Primary School, Iran",
      edu5Role: "Primary Education",
      skillsEyebrow: "Capabilities",
      skillsTitle: "Skills & Languages",
      skillCat1: "Programming Languages & Web",
      skillCat2: "Backend, Tools & Software",
      skillCat3: "Languages",
      skillCat4: "Interests",
      langPersian: "Persian / Dari",
      langGerman: "German",
      langEnglish: "English",
      lvlNative: "Native",
      lvlGood: "Proficient",
      hobbyMusic: "Music",
      hobbyCooking: "Cooking",
      hobbyRunning: "Running",
      contactEyebrow: "Connect & Collaborate",
      contactTitle: "Contact",
      contactLead:
        "Interested in discussing a project, collaborating, or asking a question? Feel free to reach out via email or connect on GitHub.",
      copyEmail: "Copy email",
      emailCopied: "Email copied ✓",
      emailCopyFallback: "Email address: mo.ghorbani@gmx.de",
      githubProfile: "GitHub Profile",
      langSwitched: "Language switched to English."
    }
  };

  function formatTemplate(str, vars) {
    return str.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
  }

  let currentLang = "de";

  const liveStatus = document.getElementById("live-status");
  function announce(msg) {
    if (!liveStatus) return;
    liveStatus.textContent = "";
    requestAnimationFrame(() => {
      liveStatus.textContent = msg;
    });
  }

  // LinkedIn links (only shown when LINKEDIN_URL is configured)
  if (LINKEDIN_URL.trim()) {
    document.querySelectorAll(".linkedin-link").forEach((el) => {
      el.href = LINKEDIN_URL.trim();
      el.hidden = false;
    });
  }

  // Year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // =========================================================================
  // Projects Horizontal Swipe Carousel (scroll-snap + continuous looping)
  // =========================================================================
  const carouselRoot = document.querySelector(".projects-carousel");
  const track = carouselRoot?.querySelector(".carousel-track");
  const markersNav = carouselRoot?.querySelector(".carousel-markers");
  const counterEl = carouselRoot?.querySelector(".carousel-counter");
  const carouselStatus = carouselRoot?.querySelector(".carousel-status");
  const prevBtn = document.querySelector('.carousel-btn[data-direction="previous"]');
  const nextBtn = document.querySelector('.carousel-btn[data-direction="next"]');

  const slides = track ? Array.from(track.children) : [];
  let markerButtons = [];
  let activeSlideIdx = 0;
  let settledSlideIdx = 0;
  let pendingTargetIdx = null;
  let scrollStartPos = null;
  let queuedDirection = null;
  let isParking = false;
  let rafId = null;

  function updateCarouselLabels() {
    if (!slides.length) return;
    const dict = translations[currentLang];
    slides.forEach((slide, i) => {
      const name = slide.dataset.projectName || "";
      slide.setAttribute(
        "aria-label",
        formatTemplate(dict.slidePos, { n: i + 1, total: slides.length, name })
      );
      if (markerButtons[i]) {
        markerButtons[i].setAttribute(
          "aria-label",
          formatTemplate(dict.markerGoTo, { n: i + 1, name })
        );
      }
    });
  }

  if (track && slides.length >= 3) {
    if (!CSS.supports("order: sibling-count()")) {
      track.style.setProperty("--children-count", String(slides.length));
    }

    const prefersReducedMotion = () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Build marker buttons
    if (markersNav) {
      slides.forEach((slide, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "carousel-marker";
        btn.setAttribute("aria-current", i === 0 ? "true" : "false");
        btn.addEventListener("click", () => goToMarker(i));
        markersNav.appendChild(btn);
        markerButtons.push(btn);
      });
    }

    function getSlideCenterOffset(slide) {
      const trackRect = track.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();
      return (slideRect.left + slideRect.width / 2) - (trackRect.left + trackRect.width / 2);
    }

    function getNearestSlideIndex() {
      let bestIdx = 0;
      let bestDist = Infinity;
      slides.forEach((slide, i) => {
        const dist = Math.abs(getSlideCenterOffset(slide));
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });
      return bestIdx;
    }

    function getVisualOrderSlides() {
      return slides
        .map((el, idx) => ({ el, idx, left: el.getBoundingClientRect().left }))
        .sort((a, b) => a.left - b.left);
    }

    function setActiveUI(idx) {
      activeSlideIdx = idx;
      markerButtons.forEach((btn, i) => {
        btn.setAttribute("aria-current", i === idx ? "true" : "false");
      });
      slides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === idx);
      });
      if (counterEl) {
        counterEl.textContent = `${idx + 1} / ${slides.length}`;
      }
    }

    function applyParking(idx, { lockOverflow = true } = {}) {
      const targetStr = String(idx);
      if (track.style.getPropertyValue("--current") === targetStr) return false;
      const anchor = slides[idx];
      const before = getSlideCenterOffset(anchor);
      isParking = true;
      const prevSnap = track.style.scrollSnapType;
      const prevBehavior = track.style.scrollBehavior;
      track.style.scrollSnapType = "none";
      track.style.scrollBehavior = "auto";
      if (lockOverflow) track.style.overflowX = "hidden";
      track.style.setProperty("--current", targetStr);
      const after = getSlideCenterOffset(anchor);
      track.scrollLeft += after - before;
      track.style.scrollSnapType = prevSnap;
      track.style.scrollBehavior = prevBehavior;
      if (lockOverflow) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            track.style.overflowX = "";
            isParking = false;
          });
        });
      } else {
        isParking = false;
      }
      return true;
    }

    function resetParkingForMarkerTrip(anchorIdx) {
      if (!track.style.getPropertyValue("--current")) return;
      const anchor = slides[anchorIdx];
      const before = getSlideCenterOffset(anchor);
      isParking = true;
      const prevSnap = track.style.scrollSnapType;
      const prevBehavior = track.style.scrollBehavior;
      track.style.scrollSnapType = "none";
      track.style.scrollBehavior = "auto";
      track.style.removeProperty("--current");
      const after = getSlideCenterOffset(anchor);
      track.scrollLeft += after - before;
      track.style.scrollSnapType = prevSnap;
      track.style.scrollBehavior = prevBehavior;
      isParking = false;
    }

    function scrollToSlide(targetIdx) {
      const target = slides[targetIdx];
      if (!target) return;
      const delta = getSlideCenterOffset(target);
      pendingTargetIdx = targetIdx;
      scrollStartPos = track.scrollLeft;
      setActiveUI(targetIdx);
      track.scrollBy({
        left: delta,
        behavior: prefersReducedMotion() ? "auto" : "smooth"
      });
      if (Math.abs(delta) < 1) {
        handleSettled(false);
      }
    }

    function stepDirection(dir) {
      // If slides are temporarily unparked during a marker trip, queue wrap if needed
      const currentBase = pendingTargetIdx !== null ? pendingTargetIdx : getNearestSlideIndex();
      const visual = getVisualOrderSlides();
      const visPos = visual.findIndex((item) => item.idx === currentBase);
      const nextVisPos = visPos + dir;
      if (nextVisPos < 0 || nextVisPos >= visual.length) {
        queuedDirection = dir;
        return;
      }
      scrollToSlide(visual[nextVisPos].idx);
    }

    function goToMarker(targetIdx) {
      const currentIdx = pendingTargetIdx !== null ? pendingTargetIdx : getNearestSlideIndex();
      if (targetIdx === currentIdx) return;
      queuedDirection = null;
      resetParkingForMarkerTrip(getNearestSlideIndex());
      scrollToSlide(targetIdx);
    }

    function handleSettled(shouldAnnounce = true) {
      if (isParking) return;
      if (
        pendingTargetIdx !== null &&
        scrollStartPos !== null &&
        Math.abs(track.scrollLeft - scrollStartPos) < 1 &&
        getNearestSlideIndex() !== pendingTargetIdx
      ) {
        return;
      }

      const settled = getNearestSlideIndex();
      pendingTargetIdx = null;
      scrollStartPos = null;
      setActiveUI(settled);

      const hasQueued = queuedDirection !== null;
      applyParking(settled, { lockOverflow: !hasQueued });

      if (shouldAnnounce && settled !== settledSlideIdx && carouselStatus) {
        const dict = translations[currentLang];
        const name = slides[settled].dataset.projectName || "";
        carouselStatus.textContent = formatTemplate(dict.slidePos, {
          n: settled + 1,
          total: slides.length,
          name
        });
      }
      settledSlideIdx = settled;

      if (hasQueued) {
        const dir = queuedDirection;
        queuedDirection = null;
        stepDirection(dir);
      }
    }

    // Throttled live marker update during user swipe/scroll
    let scrollFallbackTimer = null;
    const supportsScrollEnd = "onscrollend" in window;

    track.addEventListener(
      "scroll",
      () => {
        if (isParking) return;
        if (pendingTargetIdx === null && !rafId) {
          rafId = requestAnimationFrame(() => {
            rafId = null;
            const nearest = getNearestSlideIndex();
            if (nearest !== activeSlideIdx) setActiveUI(nearest);
          });
        }
        if (!supportsScrollEnd) {
          clearTimeout(scrollFallbackTimer);
          scrollFallbackTimer = setTimeout(() => handleSettled(true), 120);
        }
      },
      { passive: true }
    );

    if (supportsScrollEnd) {
      track.addEventListener("scrollend", () => handleSettled(true));
    }

    prevBtn?.addEventListener("click", () => stepDirection(-1));
    nextBtn?.addEventListener("click", () => stepDirection(1));

    // Allow horizontal dragging with mouse on desktop
    let dragStartX = 0;
    let dragStartScroll = 0;
    let dragging = false;
    let draggedEnough = false;

    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (e.target.closest("a, button")) return;
      dragging = true;
      draggedEnough = false;
      dragStartX = e.clientX;
      dragStartScroll = track.scrollLeft;
      track.style.scrollSnapType = "none";
      track.style.scrollBehavior = "auto";
      track.setPointerCapture(e.pointerId);
    });

    track.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 6) draggedEnough = true;
      track.scrollLeft = dragStartScroll - dx;
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      track.style.scrollSnapType = "";
      track.style.scrollBehavior = "";
      try {
        track.releasePointerCapture(e.pointerId);
      } catch {}
      if (draggedEnough) {
        const nearest = getNearestSlideIndex();
        scrollToSlide(nearest);
      }
    }

    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);

    // Initial silent setup: park last slide before first, snap cleanly to slide 0
    setActiveUI(0);
    applyParking(0, { lockOverflow: false });
    const initDelta = getSlideCenterOffset(slides[0]);
    if (Math.abs(initDelta) > 1) {
      const prevBeh = track.style.scrollBehavior;
      track.style.scrollBehavior = "auto";
      track.scrollLeft += initDelta;
      track.style.scrollBehavior = prevBeh;
    }
    settledSlideIdx = 0;
  }

  // Language switching (DE / EN)
  const langButtons = document.querySelectorAll(".lang-btn");

  function applyLanguage(lang, shouldAnnounce = false) {
    if (!translations[lang]) return;
    currentLang = lang;
    const dict = translations[lang];

    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    updateCarouselLabels();

    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    try {
      localStorage.setItem("portfolio-lang", lang);
    } catch {}

    if (shouldAnnounce) announce(dict.langSwitched);
  }

  updateCarouselLabels();

  try {
    const savedLang = localStorage.getItem("portfolio-lang");
    if (savedLang === "de" || savedLang === "en") {
      applyLanguage(savedLang, false);
    } else if (navigator.language && navigator.language.toLowerCase().startsWith("en")) {
      applyLanguage("en", false);
    }
  } catch {}

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.lang;
      if (next && next !== currentLang) applyLanguage(next, true);
    });
  });

  // Color scheme toggle (Modern Web Guidance two-state override pattern)
  const themeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById("theme-toggle");
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredScheme() {
    try {
      const v = localStorage.getItem("color-scheme");
      return v === "light" || v === "dark" ? v : null;
    } catch {
      return null;
    }
  }

  function applySchemeMeta(scheme) {
    if (themeMeta) {
      themeMeta.content = scheme ?? "light dark";
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const systemScheme = darkQuery.matches ? "dark" : "light";
      const renderedScheme = getStoredScheme() ?? systemScheme;
      const targetScheme = renderedScheme === "dark" ? "light" : "dark";

      if (targetScheme === systemScheme) {
        try {
          localStorage.removeItem("color-scheme");
        } catch {}
        applySchemeMeta(null);
      } else {
        try {
          localStorage.setItem("color-scheme", targetScheme);
        } catch {}
        applySchemeMeta(targetScheme);
      }
    });
  }

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      applySchemeMeta(e.newValue === "light" || e.newValue === "dark" ? e.newValue : null);
    } else if (e.key === "portfolio-lang" && (e.newValue === "de" || e.newValue === "en")) {
      applyLanguage(e.newValue, false);
    }
  });

  // Mobile navigation toggle
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });

    const desktopMedia = window.matchMedia("(min-width: 761px)");
    desktopMedia.addEventListener("change", (e) => {
      if (e.matches) {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileNav.hidden) {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
        menuToggle.focus();
      }
    });
  }

  // Copy email button
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    let resetTimer;
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "mo.ghorbani@gmx.de";
      const dict = translations[currentLang];
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = dict.emailCopied;
        announce(dict.emailCopied);
      } catch {
        copyBtn.textContent = email;
        announce(dict.emailCopyFallback);
      }
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.textContent = translations[currentLang].copyEmail;
      }, 2200);
    });
  }

  // Progressive scroll reveal
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js-reveal");
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    items.forEach((el) => observer.observe(el));
  }
})();
