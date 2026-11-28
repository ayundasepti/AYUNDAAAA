/* =========================================================
   script.js - interaksi website portofolio Ayunda
   ========================================================= */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* 1. NAVIGASI */
  var nav = document.getElementById("nav");
  var brand = document.querySelector(".brand");
  var links = nav ? Array.prototype.slice.call(nav.querySelectorAll("a")) : [];

  links.forEach(function (a) {
    a.addEventListener("click", function (e) {
      var href = a.getAttribute("href");
      var target = href ? document.querySelector(href) : null;
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start"
        });
      }
    });
  });

  if (brand) {
    brand.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }

  var ids = links.map(function (a) {
    return (a.getAttribute("href") || "").replace(/^#/, "");
  }).filter(Boolean);
  var current = "";

  function onScroll() {
    var y = window.scrollY + 120;
    var cur = ids[0] || "";
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.offsetTop <= y) cur = id;
    });
    if (cur === current) return;
    current = cur;

    links.forEach(function (a) {
      var active = a.getAttribute("href") === "#" + cur;
      a.classList.toggle("on", active);
      if (active && nav && nav.scrollWidth > nav.clientWidth) {
        var left = a.getBoundingClientRect().left -
          nav.getBoundingClientRect().left + nav.scrollLeft;
        nav.scrollLeft = left - (nav.clientWidth - a.offsetWidth) / 2;
      }
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 2. EFEK FOTO 3D */
  var stage = document.getElementById("stage");
  var stack = document.getElementById("stack");

  if (stage && stack && !reduce) {
    stage.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      var y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      stack.style.setProperty("--ry", -14 + x * 16 + "deg");
      stack.style.setProperty("--rx", 5 - y * 12 + "deg");
      stage.style.setProperty("--mx", x.toFixed(3));
      stage.style.setProperty("--my", y.toFixed(3));
    });

    stage.addEventListener("pointerleave", function () {
      stack.style.removeProperty("--ry");
      stack.style.removeProperty("--rx");
      stage.style.setProperty("--mx", 0);
      stage.style.setProperty("--my", 0);
    });
  }

  /* 3. EFEK KARTU */
  if (fine && !reduce) {
    document.querySelectorAll("[data-tilt]").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform =
          "perspective(900px) rotateX(" + (-y * 7).toFixed(2) +
          "deg) rotateY(" + (x * 9).toFixed(2) +
          "deg) translateY(-3px)";
        el.classList.add("live");
      });

      el.addEventListener("pointerleave", function () {
        el.style.transform = "";
        el.classList.remove("live");
      });
    });
  }

  /* 4. DATA PENJELASAN IKON */
  var DATA = {
    tools: {
      html: {
        name: "HTML", tag: "Struktur halaman",
        p: [
          "HTML (HyperText Markup Language) adalah bahasa markup untuk menyusun struktur dan isi sebuah halaman website, seperti judul, paragraf, gambar, dan tautan.",
          "Setiap halaman web, termasuk portofolio ini, dimulai dari HTML."
        ]
      },
      css: {
        name: "CSS", tag: "Tampilan halaman",
        p: [
          "CSS (Cascading Style Sheets) mengatur tampilan website: warna, ukuran, tata letak, sampai animasi.",
          "Kalau HTML adalah kerangkanya, CSS adalah dandanannya."
        ]
      },
      php: {
        name: "PHP", tag: "Sisi server",
        p: [
          "PHP (Hypertext Preprocessor) adalah bahasa pemrograman yang berjalan di sisi server. Dengan PHP, website bisa memproses data, misalnya membaca isi formulir atau mengambil data dari database."
        ]
      },
      db: {
        name: "Database", tag: "Penyimpanan data",
        p: [
          "Database dipakai untuk menyimpan, mengelola, dan mengakses data dalam sebuah aplikasi.",
          "Saya belajar mengelola database, mulai dari membuat tabel sampai mengolah datanya."
        ]
      },
      xampp: {
        name: "XAMPP", tag: "Server lokal",
        p: [
          "XAMPP menyediakan lingkungan server lokal di komputer untuk menjalankan dan menguji aplikasi web, termasuk PHP dan MySQL/MariaDB, tanpa perlu diunggah ke internet dulu."
        ]
      },
      flutter: {
        name: "Flutter", tag: "Aplikasi mobile",
        p: [
          "Flutter adalah framework untuk mengembangkan aplikasi dengan satu basis kode yang dapat dipakai di berbagai platform.",
          "Saya memakainya untuk proyek News Reader dan Notes App."
        ]
      },
      figma: {
        name: "Figma", tag: "Desain antarmuka",
        p: [
          "Figma adalah aplikasi desain antarmuka untuk merancang tampilan website dan aplikasi sebelum dikodekan."
        ]
      },
      vscode: {
        name: "Visual Studio Code", tag: "Code editor",
        p: [
          "Visual Studio Code adalah code editor untuk menulis, mengedit, dan mengelola kode program."
        ]
      }
    },
    proj: {
      news: {
        name: "News Reader", tag: "Flutter",
        p: ["Proyek pengembangan aplikasi pembaca berita menggunakan Flutter."],
        shot: "Screenshot News Reader menyusul"
      },
      notes: {
        name: "Notes App", tag: "Flutter",
        p: ["Proyek pembuatan aplikasi catatan digital untuk menyimpan dan mengelola catatan, dibuat dengan Flutter."],
        shot: "Screenshot Notes App menyusul"
      },
      dbp: {
        name: "Praktik Database", tag: "Database",
        p: ["Praktik mengelola database, mulai dari pembuatan tabel hingga pengolahan data."],
        shot: "Dokumentasi database menyusul"
      },
      ui: {
        name: "Desain Figma", tag: "UI Design",
        p: ["Membuat rancangan antarmuka aplikasi menggunakan Figma."],
        shot: "Rancangan Figma menyusul"
      },
      other: {
        name: "Tugas Lainnya", tag: "Sekolah",
        p: ["Project atau tugas sekolah lainnya akan ditambahkan di sini."],
        shot: "Dokumentasi menyusul"
      }
    }
  };

  /* 5. POP-UP PENJELASAN IKON */
  document.querySelectorAll(".phone").forEach(function (phone) {
    var set = DATA[phone.getAttribute("data-set")];
    var sheet = phone.querySelector(".sheet");
    var scrim = phone.querySelector(".scrim");
    var closeBtn = phone.querySelector(".close");

    if (!set || !sheet || !scrim || !closeBtn) return;

    var body = sheet.querySelector(".body");
    var opener = null;

    function open(btn) {
      var d = set[btn.getAttribute("data-key")];
      if (!d || !body) return;

      opener = btn;
      var sourceIcon = btn.querySelector(".ico");
      var targetIcon = sheet.querySelector(".sheet-head .ico");

      if (sourceIcon && targetIcon) {
        targetIcon.className = sourceIcon.className;
        targetIcon.innerHTML = sourceIcon.innerHTML;
      }

      sheet.querySelector("h4").textContent = d.name;
      sheet.querySelector(".tag").textContent = d.tag;

      body.textContent = "";
      d.p.forEach(function (paragraph) {
        var p = document.createElement("p");
        p.className = "txt";
        p.textContent = paragraph;
        body.appendChild(p);
      });

      if (d.shot) {
        var shot = document.createElement("div");
        shot.className = "shot";
        shot.textContent = d.shot;
        body.appendChild(shot);
      }

      sheet.scrollTop = 0;
      sheet.removeAttribute("inert");
      sheet.classList.add("open");
      scrim.classList.add("open");
      closeBtn.focus({ preventScroll: true });
    }

    function close() {
      sheet.classList.remove("open");
      scrim.classList.remove("open");
      sheet.setAttribute("inert", "");

      if (opener) {
        opener.focus({ preventScroll: true });
        opener = null;
      }
    }

    phone.querySelectorAll(".app").forEach(function (button) {
      button.addEventListener("click", function () {
        open(button);
      });
    });

    closeBtn.addEventListener("click", close);
    scrim.addEventListener("click", close);

    phone.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && sheet.classList.contains("open")) {
        close();
      }
    });
  });

  /* 6. SALIN EMAIL */
  var copyBtn = document.getElementById("copy");
  var mail = document.getElementById("mail");

  if (copyBtn && mail) {
    copyBtn.addEventListener("click", function () {
      var email = mail.textContent.trim();

      function showResult(success) {
        copyBtn.textContent = success ? "Tersalin" : "Pilih teks";
        window.setTimeout(function () {
          copyBtn.textContent = "Salin";
        }, 1800);
      }

      function fallbackSelect() {
        var range = document.createRange();
        range.selectNodeContents(mail);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        showResult(false);
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(
          function () { showResult(true); },
          fallbackSelect
        );
      } else {
        fallbackSelect();
      }
    });
  }
})();
