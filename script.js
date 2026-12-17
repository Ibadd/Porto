(() => {
  "use strict";

  const EMAIL = "muhammaditsfan@gmail.com";
  const THEME_KEY = "porto-theme";
  const LANG_KEY = "porto-lang";

  const translations = {
    en: {
      "nav.expertise": "Expertise",
      "nav.experience": "Experience",
      "nav.credentials": "Credentials",
      "nav.contact": "Contact",

      "hero.badge": "Open to Remote AI Evaluation & QA Roles",
      "hero.subtitle": "AI Evaluation & QA Specialist · Informatics Engineering Graduate",
      "hero.description":
        "Independent contractor specializing in AI model evaluation, fact-checking, multimodal quality assessment, and robotics video annotation QA — backed by an Informatics Engineering background and web development fundamentals.",
      "hero.ctaContact": "Get in Touch",
      "hero.ctaExperience": "Explore Experience",

      "snapshot.label": "PROFILE SNAPSHOT",
      "snapshot.m1": "Remote AI & QA",
      "snapshot.m2": "GPA",
      "snapshot.m3": "Text · Image · Video",
      "snapshot.langId": "Indonesian",
      "snapshot.langJv": "Javanese",
      "snapshot.langEn": "English",
      "snapshot.focusLabel": "CORE FOCUS",
      "snapshot.f1": "LLM Fact-Checking & Claim Verification",
      "snapshot.f2": "Robotics Video Temporal & Action QA",
      "snapshot.f3": "Instruction Following, Safety & Rubric QA",

      "expertise.eyebrow": "CAPABILITIES",
      "expertise.title": "How I Contribute to AI & Software Quality",
      "expertise.desc":
        "Combining rigorous rubric-based evaluation with a technical computer science foundation.",
      "expertise.c1Title": "LLM Evaluation & Fact-Checking",
      "expertise.c1Body":
        "Assessing prompt viability, verifying model claims against up-to-date sources, deflecting hallucinations, and grading responses for instruction following, safety, and relevance.",
      "expertise.c2Title": "Multimodal & Video QA Review",
      "expertise.c2Body":
        "Auditing robot manipulation video datasets for hierarchical action labels and temporal segmentation, alongside evaluating AI-generated images and annotator submissions.",
      "expertise.c3Title": "Software & Web Foundations",
      "expertise.c3Body":
        "Informatics Engineering graduate experienced with Python, PHP, Laravel, HTML/CSS, SQL fundamentals, and Git-based bug resolution alongside QA teams.",

      "experience.eyebrow": "WORK HISTORY",
      "experience.title": "Experience Timeline",
      "filter.all": "All",
      "filter.ai": "AI & QA",
      "filter.tech": "Software",
      "tag.ai": "AI & QA",
      "tag.tech": "Software",
      "meta.remote": "Remote",

      "exp.welo.date": "Nov 2026",
      "exp.welo.role": "QA Reviewer — Video Annotation (Project-Based)",
      "exp.welo.p1":
        "Reviewed robot manipulation videos to verify action labels, temporal segmentation, and annotation accuracy.",
      "exp.welo.p2":
        "Assessed hierarchical action labels across atomic motions, subtasks, and overall task objectives.",
      "exp.welo.p3":
        "Identified and corrected inaccurate action descriptions, temporal boundaries, and labeling inconsistencies under project QA guidelines.",

      "exp.tsAnnotator.date": "Jul 2024 – Present",
      "exp.tsAnnotator.role": "Data Annotator",
      "exp.tsAnnotator.p1": "Evaluated whether prompts are viable for reliable fact-checking.",
      "exp.tsAnnotator.p2": "Assessed AI model responses against strict evaluation guidelines.",
      "exp.tsAnnotator.p3":
        "Fact-checked model claims using up-to-date sources and deflected inaccurate claims.",

      "exp.oneforma.date": "Mar 2025 – Oct 2026",
      "exp.oneforma.role": "Data Annotator",
      "exp.oneforma.p1":
        "Evaluated AI-generated text and visual content across multiple annotation workflows using defined metrics and criteria.",
      "exp.oneforma.p2":
        "Graded model outputs for instruction following, factuality, safety, localization, relevance, and comparative response quality.",
      "exp.oneforma.p3":
        "Assessed AI-generated images against prompts, conducted English proofreading, and reviewed AI communication alignment with user intent.",

      "exp.tsQa.date": "Dec 2024 – Sep 2025",
      "exp.tsQa.role": "Reviewer / QA",
      "exp.tsQa.p1":
        "Reviewed completed annotations produced by fellow annotators to ensure rubric compliance.",
      "exp.tsQa.p2":
        "Provided corrected and higher-quality annotations when submissions fell short of quality standards.",

      "exp.intern.date": "Aug 2022 – Sep 2022",
      "exp.intern.role": "Software & QA Intern",
      "exp.intern.p1":
        "Supported the central programming and QA team in diagnosing and fixing bugs and errors flagged by QA and pushed to Git.",

      "cred.eyebrow": "BACKGROUND",
      "cred.title": "Education, Certifications & Skills",
      "cred.eduLabel": "EDUCATION",
      "cred.eduDegree": "Bachelor of Informatics Engineering",
      "cred.eduDate": "September 2019 – September 2024",
      "cred.certLabel": "CERTIFICATIONS",
      "cred.oracleDate": "May 2021 – Present",
      "cred.webCertTitle": "Web Developer — Certificate of Competence",
      "cred.webCertDesc": "Software Development (Web Developer) · Reg. No. TIK 1220 06163 2022",
      "cred.webCertDate": "Issued March 2023 (Valid through March 2026)",
      "cred.skillsLabel": "SKILLS & STACK",
      "cred.aiSkillsTitle": "AI Evaluation & Quality Assurance",
      "cred.techSkillsTitle": "Technical & Productivity",
      "cred.langLabel": "LANGUAGES",
      "lang.fluent": "Fluent",
      "lang.native": "Native",

      "contact.eyebrow": "CONTACT",
      "contact.title": "Let’s Connect",
      "contact.desc":
        "Available for remote AI evaluation, data annotation QA, and entry-level software or QA collaborations. Eligible to work in Indonesia and open to global remote teams.",
      "contact.copy": "Copy",
      "contact.copied": "Copied",
      "contact.linkedin": "Connect on LinkedIn",
      "contact.github": "View GitHub",
      "footer.note": "Malang, Indonesia · CV Portfolio",
      "toast.emailCopied": "Email address copied to clipboard.",
      "toast.copyError": "Could not copy automatically. Please use the email link."
    },

    id: {
      "nav.expertise": "Keahlian",
      "nav.experience": "Pengalaman",
      "nav.credentials": "Pendidikan & Skill",
      "nav.contact": "Kontak",

      "hero.badge": "Terbuka untuk Peran Remote AI Evaluation & QA",
      "hero.subtitle": "Spesialis Evaluasi AI & QA · Lulusan Teknik Informatika",
      "hero.description":
        "Kontraktor independen yang berfokus pada evaluasi model AI, fact-checking, penilaian kualitas konten multimodal, dan QA anotasi video robotik — didukung latar belakang Teknik Informatika serta fundamental pengembangan web.",
      "hero.ctaContact": "Hubungi Saya",
      "hero.ctaExperience": "Lihat Pengalaman",

      "snapshot.label": "RINGKASAN PROFIL",
      "snapshot.m1": "AI & QA Remote",
      "snapshot.m2": "IPK",
      "snapshot.m3": "Teks · Gambar · Video",
      "snapshot.langId": "Indonesia",
      "snapshot.langJv": "Jawa",
      "snapshot.langEn": "Inggris",
      "snapshot.focusLabel": "FOKUS UTAMA",
      "snapshot.f1": "Fact-Checking & Verifikasi Klaim LLM",
      "snapshot.f2": "QA Segmentasi Temporal & Aksi Video Robotik",
      "snapshot.f3": "Instruction Following, Safety & Rubric QA",

      "expertise.eyebrow": "KAPABILITAS",
      "expertise.title": "Kontribusi Saya pada Kualitas AI & Perangkat Lunak",
      "expertise.desc":
        "Menggabungkan ketelitian evaluasi berbasis panduan dengan fondasi teknis ilmu komputer.",
      "expertise.c1Title": "Evaluasi LLM & Fact-Checking",
      "expertise.c1Body":
        "Menilai kelayakan prompt, memverifikasi klaim model dengan sumber terkini, menyanggah klaim keliru, serta menilai kepatuhan instruksi, keamanan, dan relevansi respons.",
      "expertise.c2Title": "QA Multimodal & Anotasi Video",
      "expertise.c2Body":
        "Mengaudit dataset video manipulasi robot untuk label aksi hierarkis dan segmentasi temporal, serta mengevaluasi gambar AI dan hasil kerja annotator.",
      "expertise.c3Title": "Fondasi Software & Web",
      "expertise.c3Body":
        "Lulusan Teknik Informatika dengan pengalaman Python, PHP, Laravel, HTML/CSS, dasar basis data, serta perbaikan bug berbasis Git bersama tim QA.",

      "experience.eyebrow": "RIWAYAT KERJA",
      "experience.title": "Linimasa Pengalaman",
      "filter.all": "Semua",
      "filter.ai": "AI & QA",
      "filter.tech": "Software",
      "tag.ai": "AI & QA",
      "tag.tech": "Software",
      "meta.remote": "Remote",

      "exp.welo.date": "Nov 2026",
      "exp.welo.role": "QA Reviewer — Video Annotation (Berbasis Proyek)",
      "exp.welo.p1":
        "Meninjau video manipulasi robot untuk memverifikasi label aksi, segmentasi temporal, dan akurasi anotasi.",
      "exp.welo.p2":
        "Mengevaluasi label aksi hierarkis mulai dari gerakan atomik, subtugas, hingga tujuan tugas secara keseluruhan.",
      "exp.welo.p3":
        "Mengidentifikasi dan memperbaiki deskripsi aksi, batas waktu temporal, dan inkonsistensi pelabelan sesuai panduan QA proyek.",

      "exp.tsAnnotator.date": "Jul 2024 – Sekarang",
      "exp.tsAnnotator.role": "Data Annotator",
      "exp.tsAnnotator.p1":
        "Mengevaluasi apakah sebuah prompt layak dan valid untuk dilakukan fact-checking.",
      "exp.tsAnnotator.p2":
        "Menilai setiap respons model AI berdasarkan pedoman evaluasi yang ditetapkan.",
      "exp.tsAnnotator.p3":
        "Melakukan fact-checking klaim model dengan sumber terkini dan menyanggah klaim yang tidak akurat.",

      "exp.oneforma.date": "Mar 2025 – Okt 2026",
      "exp.oneforma.role": "Data Annotator",
      "exp.oneforma.p1":
        "Mengevaluasi konten teks dan visual buatan AI di berbagai alur anotasi menggunakan metrik dan kriteria mutu proyek.",
      "exp.oneforma.p2":
        "Menilai output model dari sisi kepatuhan instruksi, faktualitas, keamanan, lokalisasi, relevansi, dan evaluasi komparatif.",
      "exp.oneforma.p3":
        "Mengevaluasi gambar AI terhadap prompt, melakukan proofreading bahasa Inggris, serta menilai kesesuaian komunikasi AI dengan maksud pengguna.",

      "exp.tsQa.date": "Des 2024 – Sep 2025",
      "exp.tsQa.role": "Reviewer / QA",
      "exp.tsQa.p1":
        "Meninjau hasil anotasi yang dikerjakan oleh para annotator untuk memastikan kepatuhan terhadap standar kualitas.",
      "exp.tsQa.p2":
        "Memberikan koreksi dan anotasi yang lebih akurat apabila hasil awal belum memenuhi standar proyek.",

      "exp.intern.date": "Agu 2022 – Sep 2022",
      "exp.intern.role": "Magang Software & QA",
      "exp.intern.p1":
        "Membantu tim programmer pusat dan tim QA dalam memperbaiki bug serta error yang ditandai oleh QA dan di-push ke Git.",

      "cred.eyebrow": "LATAR BELAKANG",
      "cred.title": "Pendidikan, Sertifikasi & Keahlian",
      "cred.eduLabel": "PENDIDIKAN",
      "cred.eduDegree": "S1 Teknik Informatika",
      "cred.eduDate": "September 2019 – September 2024",
      "cred.certLabel": "SERTIFIKASI",
      "cred.oracleDate": "Mei 2021 – Sekarang",
      "cred.webCertTitle": "Web Developer — Sertifikat Kompetensi",
      "cred.webCertDesc": "Pengembangan Perangkat Lunak (Web Developer) · No. Reg. TIK 1220 06163 2022",
      "cred.webCertDate": "Terbit Maret 2023 (Berlaku hingga Maret 2026)",
      "cred.skillsLabel": "KEAHLIAN & TEKNOLOGI",
      "cred.aiSkillsTitle": "Evaluasi AI & Quality Assurance",
      "cred.techSkillsTitle": "Teknis & Produktivitas",
      "cred.langLabel": "BAHASA",
      "lang.fluent": "Fasih",
      "lang.native": "Penutur Asli",

      "contact.eyebrow": "KONTAK",
      "contact.title": "Mari Terhubung",
      "contact.desc":
        "Terbuka untuk peluang remote AI evaluation, data annotation QA, maupun kolaborasi software atau QA tingkat awal. Berdomisili di Indonesia dan siap bekerja dengan tim remote global.",
      "contact.copy": "Salin",
      "contact.copied": "Tersalin",
      "contact.linkedin": "Terhubung di LinkedIn",
      "contact.github": "Lihat GitHub",
      "footer.note": "Malang, Indonesia · Portofolio Pendukung CV",
      "toast.emailCopied": "Alamat email berhasil disalin.",
      "toast.copyError": "Gagal menyalin otomatis. Silakan klik tautan email langsung."
    }
  };

  let currentLang = "en";
  let toastTimer = null;
  let copyResetTimer = null;
  let isEmailCopied = false;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = Boolean(window.gsap && window.ScrollTrigger);
  let gsapMotionActive = false;
  let timelineNodeTriggers = [];
  let refreshRaf = null;

  function refreshScrollTriggers() {
    if (!hasGsap) return;
    if (refreshRaf) window.cancelAnimationFrame(refreshRaf);
    refreshRaf = window.requestAnimationFrame(() => {
      window.ScrollTrigger.refresh();
      refreshRaf = null;
    });
  }

  function clearTimelineNodeTriggers() {
    timelineNodeTriggers.forEach((st) => st.kill());
    timelineNodeTriggers = [];
  }

  function syncTimelineNodeTriggers() {
    if (!hasGsap || !gsapMotionActive) return;
    clearTimelineNodeTriggers();

    const visibleCards = Array.from(timelineCards).filter(
      (card) => !card.classList.contains("is-hidden")
    );

    visibleCards.forEach((card) => {
      const trigger = window.ScrollTrigger.create({
        trigger: card,
        start: "top 70%",
        end: "bottom top",
        onEnter: () => card.classList.add("is-node-active"),
        onEnterBack: () => card.classList.add("is-node-active"),
        onLeaveBack: () => card.classList.remove("is-node-active")
      });
      timelineNodeTriggers.push(trigger);
    });
  }

  const htmlEl = document.documentElement;
  const headerEl = document.querySelector(".site-header");
  const scrollProgressEl = document.getElementById("scroll-progress");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const langToggleBtn = document.getElementById("lang-toggle");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailLabel = copyEmailBtn ? copyEmailBtn.querySelector(".copy-label") : null;
  const toastEl = document.getElementById("toast");
  const toastTextEl = document.getElementById("toast-text");
  const filterBar = document.getElementById("filter-bar");
  const filterIndicator = document.getElementById("filter-indicator");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const timelineCards = document.querySelectorAll(".timeline-card");

  function showToast(message, isError = false) {
    if (!toastEl) return;
    if (toastTextEl) {
      toastTextEl.textContent = message;
    } else {
      toastEl.textContent = message;
    }
    toastEl.classList.toggle("is-error", isError);
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  function updateFilterIndicator(activeBtn) {
    if (!filterIndicator || !filterBar) return;
    const target = activeBtn || filterBar.querySelector(".filter-btn.is-active");
    if (!target) return;
    filterIndicator.style.width = `${target.offsetWidth}px`;
    filterIndicator.style.transform = `translateX(${target.offsetLeft}px)`;
    filterIndicator.style.opacity = "1";
  }

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
  }

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    currentLang = lang === "id" ? "id" : "en";
    htmlEl.setAttribute("lang", currentLang);

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) {
        node.textContent = dict[key];
      }
    });

    if (isEmailCopied && copyEmailLabel) {
      copyEmailLabel.textContent = dict["contact.copied"];
    }

    if (langToggleBtn) {
      langToggleBtn.querySelectorAll(".lang-option").forEach((opt) => {
        opt.classList.toggle("is-active", opt.dataset.lang === currentLang);
      });
    }

    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch (_) {}

    window.requestAnimationFrame(() => {
      updateFilterIndicator();
      refreshScrollTriggers();
    });
  }

  function initLanguage() {
    let saved = "en";
    try {
      const stored = localStorage.getItem(LANG_KEY);
      if (stored === "id" || stored === "en") {
        saved = stored;
      }
    } catch (_) {}
    applyLanguage(saved);
  }

  // Theme toggle
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }

  // Language toggle (default EN)
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      const nextLang = currentLang === "en" ? "id" : "en";
      applyLanguage(nextLang);
    });
  }

  // Mobile menu
  function closeMobileMenu() {
    if (!navLinks || !mobileMenuBtn) return;
    navLinks.classList.remove("is-open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", (e) => {
      if (
        navLinks.classList.contains("is-open") &&
        !navLinks.contains(e.target) &&
        !mobileMenuBtn.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navLinks.classList.contains("is-open")) {
        closeMobileMenu();
        mobileMenuBtn.focus();
      }
    });
  }

  // Experience category filter with sliding indicator & staggered re-entry
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      updateFilterIndicator(btn);

      let visibleIndex = 0;
      const matchedCards = [];
      timelineCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        card.classList.remove("is-filtering");
        card.style.animationDelay = "";

        if (match) {
          matchedCards.push(card);
          card.classList.add("is-visible");
          if (!prefersReducedMotion && !(hasGsap && gsapMotionActive)) {
            void card.offsetWidth;
            card.style.animationDelay = `${Math.min(visibleIndex * 55, 220)}ms`;
            card.classList.add("is-filtering");
          }
          visibleIndex += 1;
        } else {
          card.classList.remove("is-node-active");
        }
      });

      if (hasGsap && gsapMotionActive) {
        const { gsap, ScrollTrigger } = window;
        ScrollTrigger.getAll().forEach((st) => {
          if (
            st.trigger &&
            st.trigger.classList &&
            st.trigger.classList.contains("timeline-card") &&
            st.vars &&
            st.vars.once
          ) {
            st.kill();
          }
        });
        gsap.killTweensOf(timelineCards);

        timelineCards.forEach((card) => {
          card.classList.remove("is-gsap-animating");
          if (card.classList.contains("is-hidden")) {
            gsap.set(card, { clearProps: "transform,opacity,visibility" });
          }
        });

        if (matchedCards.length) {
          gsap.fromTo(
            matchedCards,
            { autoAlpha: 0, y: 14, scale: 0.99 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.36,
              stagger: 0.055,
              ease: "power2.out",
              overwrite: "auto",
              clearProps: "transform,opacity,visibility",
              onStart() {
                matchedCards.forEach((c) => c.classList.add("is-gsap-animating"));
              },
              onComplete() {
                matchedCards.forEach((c) => c.classList.remove("is-gsap-animating"));
              }
            }
          );
        }

        syncTimelineNodeTriggers();
        refreshScrollTriggers();
      }
    });
  });

  function fallbackCopy(text) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(temp);
    if (!ok) {
      throw new Error("Copy failed");
    }
  }

  // Copy email button
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const dict = translations[currentLang] || translations.en;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(EMAIL);
        } else {
          fallbackCopy(EMAIL);
        }

        isEmailCopied = true;
        copyEmailBtn.classList.add("is-copied");
        if (copyEmailLabel) {
          copyEmailLabel.textContent = dict["contact.copied"];
        } else {
          copyEmailBtn.textContent = dict["contact.copied"];
        }
        showToast(dict["toast.emailCopied"], false);

        window.clearTimeout(copyResetTimer);
        copyResetTimer = window.setTimeout(() => {
          isEmailCopied = false;
          copyEmailBtn.classList.remove("is-copied");
          const latestDict = translations[currentLang] || translations.en;
          if (copyEmailLabel) {
            copyEmailLabel.textContent = latestDict["contact.copy"];
          } else {
            copyEmailBtn.textContent = latestDict["contact.copy"];
          }
        }, 2000);
      } catch (_) {
        showToast(dict["toast.copyError"], true);
      }
    });
  }

  // Scroll progress bar & header glass transition (rAF throttled)
  function initScrollEffects() {
    let ticking = false;

    function updateScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      if (headerEl) {
        headerEl.classList.toggle("is-scrolled", scrollTop > 16);
      }
      if (scrollProgressEl) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
        scrollProgressEl.style.transform = `scaleX(${progress})`;
      }
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateScroll);
        }
      },
      { passive: true }
    );

    updateScroll();
  }

  // Subtle pointer spotlight for fine-pointer desktop cards
  function initCardSpotlight() {
    if (prefersReducedMotion) return;
    if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const cards = document.querySelectorAll(
      ".hero-card, .feature-card, .info-card, .timeline-card, .contact-card"
    );

    cards.forEach((card) => {
      card.addEventListener(
        "pointermove",
        (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
          card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        },
        { passive: true }
      );
    });
  }

  // Assign staggered reveal delays to grouped sibling cards
  function assignRevealStagger() {
    const groups = document.querySelectorAll(
      ".hero-grid, .cards-grid, .timeline, .stack-col"
    );
    groups.forEach((group) => {
      const items = group.querySelectorAll(":scope > .reveal");
      items.forEach((el, idx) => {
        el.style.setProperty("--reveal-delay", `${Math.min(idx * 75, 260)}ms`);
      });
    });
  }

  // Cinematic GSAP + ScrollTrigger choreography (progressive enhancement)
  function initGsapAnimations() {
    if (!hasGsap) return false;

    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    function withCleanTransition(targets, vars) {
      const els = gsap.utils.toArray(targets);
      const userOnStart = vars.onStart;
      const userOnComplete = vars.onComplete;
      return {
        ...vars,
        onStart() {
          els.forEach((el) => el.classList.add("is-gsap-animating"));
          if (userOnStart) userOnStart.call(this);
        },
        onComplete() {
          els.forEach((el) => el.classList.remove("is-gsap-animating"));
          if (userOnComplete) userOnComplete.call(this);
        }
      };
    }

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsapMotionActive = true;
      htmlEl.classList.add("has-gsap");

      // 1. Orchestrated Hero Entrance Timeline
      const heroTl = gsap.timeline({
        defaults: { ease: "power3.out", clearProps: "transform,opacity,visibility" }
      });

      const heroBadge = document.querySelector(".hero-content .status-badge");
      const heroTitle = document.querySelector(".hero-content .hero-title");
      const heroSubtitle = document.querySelector(".hero-content .hero-subtitle");
      const heroDesc = document.querySelector(".hero-content .hero-description");
      const heroCtas = document.querySelectorAll(".hero-content .hero-cta > .btn");
      const heroCard = document.querySelector(".hero-card");
      const heroMetrics = document.querySelectorAll(".hero-card .metric-item");
      const heroFocusItems = document.querySelectorAll(".hero-card .focus-list li");

      if (heroBadge) {
        heroTl.from(heroBadge, withCleanTransition(heroBadge, { y: 16, autoAlpha: 0, duration: 0.52 }));
      }
      if (heroTitle) {
        heroTl.from(heroTitle, withCleanTransition(heroTitle, { y: 26, autoAlpha: 0, duration: 0.68 }), "-=0.34");
      }
      if (heroSubtitle) {
        heroTl.from(heroSubtitle, withCleanTransition(heroSubtitle, { y: 18, autoAlpha: 0, duration: 0.52 }), "-=0.42");
      }
      if (heroDesc) {
        heroTl.from(heroDesc, withCleanTransition(heroDesc, { y: 16, autoAlpha: 0, duration: 0.52 }), "-=0.38");
      }
      if (heroCtas.length) {
        heroTl.from(
          heroCtas,
          withCleanTransition(heroCtas, { y: 14, autoAlpha: 0, duration: 0.48, stagger: 0.08 }),
          "-=0.34"
        );
      }
      if (heroCard) {
        heroTl.from(
          heroCard,
          withCleanTransition(heroCard, { y: 28, scale: 0.975, autoAlpha: 0, duration: 0.7 }),
          "-=0.56"
        );
      }
      if (heroMetrics.length) {
        heroTl.from(
          heroMetrics,
          withCleanTransition(heroMetrics, { y: 12, autoAlpha: 0, duration: 0.44, stagger: 0.06 }),
          "-=0.38"
        );
      }
      if (heroFocusItems.length) {
        heroTl.from(
          heroFocusItems,
          withCleanTransition(heroFocusItems, { x: -10, autoAlpha: 0, duration: 0.4, stagger: 0.06 }),
          "-=0.3"
        );
      }

      // 2. Section Headers Reveal
      gsap.utils.toArray(".section-header, .section-header-split").forEach((header) => {
        gsap.from(
          header,
          withCleanTransition(header, {
            y: 22,
            autoAlpha: 0,
            duration: 0.64,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: header,
              start: "top 88%",
              once: true,
              fastScrollEnd: true
            }
          })
        );
      });

      // 3. Expertise Cards Stagger Reveal
      const expertiseGrid = document.querySelector("#expertise .cards-grid");
      const expertiseCards = gsap.utils.toArray("#expertise .feature-card");
      if (expertiseGrid && expertiseCards.length) {
        gsap.from(
          expertiseCards,
          withCleanTransition(expertiseCards, {
            y: 28,
            scale: 0.985,
            autoAlpha: 0,
            duration: 0.68,
            stagger: 0.11,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: expertiseGrid,
              start: "top 86%",
              once: true,
              fastScrollEnd: true
            }
          })
        );
      }

      // 4. Scroll-Linked Experience Timeline Rail + Card Reveals + Node Glow
      const timelineEl = document.getElementById("experience-list");
      const railFillEl = document.getElementById("timeline-rail-fill");
      if (timelineEl && railFillEl) {
        gsap.fromTo(
          railFillEl,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineEl,
              start: "top 70%",
              end: "bottom 75%",
              scrub: 0.65,
              invalidateOnRefresh: true
            }
          }
        );
      }

      gsap.utils.toArray(".timeline-card").forEach((card, idx) => {
        gsap.from(
          card,
          withCleanTransition(card, {
            y: 24,
            autoAlpha: 0,
            duration: 0.62,
            delay: Math.min(idx * 0.04, 0.12),
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              once: true,
              fastScrollEnd: true
            }
          })
        );
      });

      syncTimelineNodeTriggers();

      // 5. Credentials Cards Stagger Reveal + Skill Pills Wave
      const credGrid = document.querySelector("#credentials .credentials-grid");
      const credCards = gsap.utils.toArray("#credentials .info-card");
      if (credGrid && credCards.length) {
        gsap.from(
          credCards,
          withCleanTransition(credCards, {
            y: 26,
            scale: 0.985,
            autoAlpha: 0,
            duration: 0.68,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: credGrid,
              start: "top 86%",
              once: true,
              fastScrollEnd: true
            }
          })
        );
      }

      const skillPills = gsap.utils.toArray("#credentials .skill-pill");
      if (skillPills.length) {
        const skillsCard = skillPills[0].closest(".info-card") || credGrid;
        gsap.from(
          skillPills,
          withCleanTransition(skillPills, {
            y: 10,
            autoAlpha: 0,
            duration: 0.42,
            stagger: 0.028,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: skillsCard,
              start: "top 84%",
              once: true,
              fastScrollEnd: true
            }
          })
        );
      }

      // 6. Contact Card Reveal
      const contactCard = document.querySelector("#contact .contact-card");
      if (contactCard) {
        gsap.from(
          contactCard,
          withCleanTransition(contactCard, {
            y: 28,
            scale: 0.985,
            autoAlpha: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: contactCard,
              start: "top 88%",
              once: true,
              fastScrollEnd: true
            }
          })
        );
      }

      return () => {
        gsapMotionActive = false;
        htmlEl.classList.remove("has-gsap");
        clearTimelineNodeTriggers();
        document.querySelectorAll(".is-gsap-animating").forEach((el) => {
          el.classList.remove("is-gsap-animating");
        });
      };
    });

    // Desktop-only subtle ambient parallax (disabled on mobile < 768px)
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const orb1 = document.querySelector(".bg-orb-1");
      const orb2 = document.querySelector(".bg-orb-2");
      const bgGrid = document.querySelector(".bg-grid");

      if (orb1) {
        gsap.to(orb1, {
          y: -90,
          x: 28,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.9
          }
        });
      }

      if (orb2) {
        gsap.to(orb2, {
          y: 110,
          x: -32,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1
          }
        });
      }

      if (bgGrid) {
        gsap.to(bgGrid, {
          y: -42,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8
          }
        });
      }
    });

    return true;
  }

  // Fallback CSS scroll reveal (when GSAP CDN is unavailable) + active navigation tracking
  function initObservers(useCssRevealFallback) {
    const revealEls = document.querySelectorAll(".reveal");
    const sections = document.querySelectorAll("main section[id]");
    const navItems = document.querySelectorAll(".nav-link");

    if (useCssRevealFallback) {
      assignRevealStagger();

      if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        revealEls.forEach((el) => el.classList.add("is-visible"));
      } else {
        htmlEl.classList.add("has-css-reveal");
        const revealObserver = new IntersectionObserver(
          (entries, observer) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
        );

        revealEls.forEach((el) => revealObserver.observe(el));
      }
    }

    if ("IntersectionObserver" in window) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navItems.forEach((item) => {
                item.classList.toggle("is-active", item.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-38% 0px -50% 0px" }
      );

      sections.forEach((sec) => navObserver.observe(sec));
    }
  }

  // Keep sliding filter indicator aligned on resize / font load
  let resizeRaf = null;
  window.addEventListener("resize", () => {
    if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
    resizeRaf = window.requestAnimationFrame(() => updateFilterIndicator());
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      updateFilterIndicator();
      refreshScrollTriggers();
    });
  }

  initLanguage();
  initScrollEffects();
  initCardSpotlight();
  const gsapInitialized = initGsapAnimations();
  initObservers(!gsapInitialized);
  window.requestAnimationFrame(() => {
    updateFilterIndicator();
    refreshScrollTriggers();
  });
})();
