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
      "snapshot.m2": "Informatics GPA",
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
      "footer.note": "Malang, Indonesia · Supporting CV Portfolio",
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
      "snapshot.m2": "IPK Informatika",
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
      "footer.note": "Malang, Indonesia · Portofolio Pendukung CV",
      "toast.emailCopied": "Alamat email berhasil disalin.",
      "toast.copyError": "Gagal menyalin otomatis. Silakan klik tautan email langsung."
    }
  };

  let currentLang = "en";
  let toastTimer = null;

  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const langToggleBtn = document.getElementById("lang-toggle");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const toastEl = document.getElementById("toast");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const timelineCards = document.querySelectorAll(".timeline-card");

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2600);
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

    if (langToggleBtn) {
      langToggleBtn.querySelectorAll(".lang-option").forEach((opt) => {
        opt.classList.toggle("is-active", opt.dataset.lang === currentLang);
      });
    }

    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch (_) {}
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
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Experience category filter
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      timelineCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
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
        copyEmailBtn.textContent = dict["contact.copied"];
        showToast(dict["toast.emailCopied"]);
        window.setTimeout(() => {
          copyEmailBtn.textContent = (translations[currentLang] || translations.en)["contact.copy"];
        }, 2000);
      } catch (_) {
        showToast(dict["toast.copyError"]);
      }
    });
  }

  // Scroll reveal + active navigation tracking
  function initObservers() {
    const revealEls = document.querySelectorAll(".reveal");
    const sections = document.querySelectorAll("main section[id]");
    const navItems = document.querySelectorAll(".nav-link");

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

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
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  initLanguage();
  initObservers();
})();
