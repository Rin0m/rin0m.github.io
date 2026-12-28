(() => {
  "use strict";

  // Optional: Hier deinen LinkedIn-Profil-Link eintragen (z. B. "https://www.linkedin.com/in/monir-ghorbani").
  // Sobald eine URL eingetragen ist, erscheinen die LinkedIn-Buttons automatisch auf der gesamten Seite.
  const LINKEDIN_URL = "";

  const translations = {
    de: {
      pageTitle: "Monir Ghorbani — Softwareentwicklung & Portfolio",
      metaDesc:
        "Persönliches Portfolio von Monir Ghorbani — Student an der Westfälischen Hochschule Gelsenkirchen mit Fokus auf Java, Spring Boot und Webentwicklung.",
      skipToContent: "Zum Hauptinhalt springen",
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
      heroBadge: "Westfälische Hochschule Gelsenkirchen · seit 10/2025",
      heroSubtitle:
        "Student & Entwickler mit Fokus auf Java, Spring Boot und moderne Webanwendungen.",
      heroBio:
        "Ich entwickle gerne mit Java, JavaScript und HTML/CSS — von sauberen REST-APIs bis hin zu mehrsprachigen Echtzeit-Webapps. Neben der technischen Umsetzung beobachte ich aufmerksam, was im Alltag oder am Markt fehlt, und verwandle eigene Ideen in funktionierende Software.",
      ctaProjects: "Projekte ansehen",
      ctaEmail: "E-Mail schreiben",
      factStudyLabel: "Studium",
      factStudyValue: "Westfälische Hochschule Gelsenkirchen",
      factFocusLabel: "Fokus",
      factLanguagesLabel: "Sprachen",
      factLanguagesValue: "Deutsch · Englisch · Persisch / Dari",
      factContactLabel: "E-Mail",
      projectsEyebrow: "Ausgewählte Arbeiten",
      projectsTitle: "GitHub-Projekte",
      projectsLead:
        "Eigene Open-Source-Projekte aus den Bereichen Java-Bibliotheken, REST-APIs, CLI-Tools und Echtzeit-Webanwendungen.",
      pSwiftType: "Java Library · Concurrency",
      pSwiftDesc:
        "Leichtgewichtige, threadsichere In-Memory-LRU- & TTL-Cache-Bibliothek für Java 21 ohne externe Laufzeitabhängigkeiten – mit O(1)-LRU-Verdrängung, pro-Eintrag-TTL, Cache-Aside-Helper (getOrCompute) und Live-Metriken.",
      pSwiftH1: "Thread-sicher via ReentrantLock & CacheStats-Record (Hit-Rate, Evictions)",
      pSwiftH2: "Deterministische TTL-Tests per injizierbarer java.time.Clock & GitHub-Actions-CI",
      viewCodeSwiftCache: "Repository SwiftCache auf GitHub",
      p1Type: "Backend · REST API",
      p1Desc:
        "Produktionsnaher URL-Shortener als REST-API mit Spring Boot: erzeugt eindeutige 6-stellige Base62-Kurzlinks mit HTTP-302-Weiterleitung, Klick-Statistiken, Eingabevalidierung und zentraler JSON-Fehlerbehandlung.",
      p1H1: "OpenAPI / Swagger-UI & JUnit-/MockMvc-Integrationstests",
      p1H2: "Multi-Stage-Dockerfile & automatisierte GitHub-Actions-CI",
      viewCodeLinkForge: "Repository LinkForge auf GitHub",
      pDupType: "CLI-Tool · Filesystem",
      pDupDesc:
        "Schneller Duplikat-Dateifinder für die Kommandozeile mit zweistufigem Algorithmus: Vorfilterung nach Dateigröße und speicherschonendes 8-KB-Streaming-SHA-256-Hashing nur für Kandidaten.",
      pDupH1: "Filter nach Größe & Dateiendung (--min-size, --ext) sowie JSON-Ausgabe",
      pDupH2: "Ausführbare Fat-JAR (Maven Shade), JUnit-5-Tests (@TempDir) & CI",
      viewCodeDupSweep: "Repository DupSweep auf GitHub",
      p2Type: "Echtzeit-Webapp · Telegram Mini App",
      p2Desc:
        "Echtzeit-Multiplayer-Spieleplattform für Browser und Telegram mit 14 klassischen Brett-, Karten-, Logik- und Partyspielen (u. a. Schach, Backgammon, Ludo, Hokm, Codenames, Mafia und Sudoku).",
      p2H1: "Live-Lobbys, KI-Bots, monatliche Bestenlisten & modulare Plugin-Engine",
      p2H2: "Dreisprachige Oberfläche: Persisch (RTL), Deutsch & Englisch",
      viewCodeShahrbazi: "Repository Shahrbazi auf GitHub",
      p3Type: "Multiplayer-Browserspiel",
      p3Desc:
        "Kostenloses „Stadt, Land, Fluss“-Echtzeitspiel für 2–12 Personen ohne Anmeldung – mit frei anpassbaren Kategorien, Timern, Gastgeber-Auswertung und acht wählbaren persischen Teppich-Themes.",
      p3H1: "Automatisierter Mehrspieler-Simulationstest (3 Clients)",
      p3H2: "Vollständig lokalisiert auf Persisch, Deutsch & Englisch",
      viewCodeEsmFamil: "Repository Esm Famil auf GitHub",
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
      navLabel: "Primary",
      mobileNavLabel: "Mobile",
      langGroupLabel: "Choose language",
      profileCardLabel: "Quick profile",
      navProjects: "Projects",
      navExperience: "Experience",
      navEducation: "Education",
      navSkills: "Skills",
      navContact: "Contact",
      switchToDark: "Switch to dark mode",
      switchToLight: "Switch to light mode",
      toggleMenu: "Toggle menu",
      heroBadge: "Westfälische Hochschule Gelsenkirchen · since Oct 2025",
      heroSubtitle:
        "Student & developer focusing on Java, Spring Boot, and modern web applications.",
      heroBio:
        "I enjoy building software with Java, JavaScript, and HTML/CSS — from production-style REST APIs to multilingual real-time web apps. Beyond writing code, I love spotting gaps in the market and turning new ideas into working products.",
      ctaProjects: "View projects",
      ctaEmail: "Send email",
      factStudyLabel: "University",
      factStudyValue: "Westfälische Hochschule Gelsenkirchen",
      factFocusLabel: "Focus",
      factLanguagesLabel: "Languages",
      factLanguagesValue: "German · English · Persian / Dari",
      factContactLabel: "Email",
      projectsEyebrow: "Selected Work",
      projectsTitle: "GitHub Projects",
      projectsLead:
        "Personal open-source projects covering Java libraries, REST APIs, CLI tools, and real-time web applications.",
      pSwiftType: "Java Library · Concurrency",
      pSwiftDesc:
        "Lightweight, zero-dependency, thread-safe in-memory LRU + TTL cache library for Java 21 — featuring O(1) LRU eviction, per-entry TTL expiration, cache-aside getOrCompute helper, and live metrics.",
      pSwiftH1: "Thread-safe via ReentrantLock & immutable CacheStats record (hit rate, evictions)",
      pSwiftH2: "Deterministic TTL tests via injectable java.time.Clock & GitHub Actions CI",
      viewCodeSwiftCache: "SwiftCache repository on GitHub",
      p1Type: "Backend · REST API",
      p1Desc:
        "Production-style URL Shortener REST API built with Spring Boot: generates unique 6-character Base62 short codes with HTTP 302 redirects, click tracking, Bean Validation, and centralized JSON error handling.",
      p1H1: "OpenAPI / Swagger UI & JUnit / MockMvc integration tests",
      p1H2: "Multi-stage Dockerfile & automated GitHub Actions CI",
      viewCodeLinkForge: "LinkForge repository on GitHub",
      pDupType: "CLI Tool · Filesystem",
      pDupDesc:
        "Fast, lightweight duplicate file finder CLI built with Java 21 and Picocli using a two-stage pipeline: file-size pre-filtering followed by constant-memory 8 KB streaming SHA-256 hashing.",
      pDupH1: "Size & extension filters (--min-size, --ext) plus human-readable or --json output",
      pDupH2: "Runnable fat JAR (Maven Shade), JUnit 5 (@TempDir) tests & GitHub Actions CI",
      viewCodeDupSweep: "DupSweep repository on GitHub",
      p2Type: "Real-Time Web App · Telegram Mini App",
      p2Desc:
        "Real-time multiplayer game hub for browser and Telegram featuring 14 classic board, card, logic, and party games (including Chess, Backgammon, Ludo, Hokm, Codenames, Mafia, and Sudoku).",
      p2H1: "Live lobbies, AI bots, monthly leaderboards & modular plugin engine",
      p2H2: "Trilingual interface: Persian (RTL), German & English",
      viewCodeShahrbazi: "Shahrbazi repository on GitHub",
      p3Type: "Multiplayer Browser Game",
      p3Desc:
        "Free real-time Categories (Stadt, Land, Fluss) browser game for 2–12 players with no login required — customizable categories, timers, host moderation, and eight selectable Persian carpet themes.",
      p3H1: "Automated multi-player simulation test suite (3 clients)",
      p3H2: "Fully localized in Persian, German & English",
      viewCodeEsmFamil: "Esm Famil repository on GitHub",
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

  // Language switching (DE / EN)
  let currentLang = "de";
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

    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    try {
      localStorage.setItem("portfolio-lang", lang);
    } catch {}

    if (shouldAnnounce) announce(dict.langSwitched);
  }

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

  // Color scheme toggle (follows Modern Web Guidance two-state override pattern)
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

  // Progressive scroll reveal (elements stay visible if observer unsupported or reduced motion enabled)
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
