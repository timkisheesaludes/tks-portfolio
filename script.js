/* -----------------------------------------------------------
   Smooth navigation, reveal animation, filters, and tiny UX touches
----------------------------------------------------------- */

const EMAIL_TO = "timkisheesaludes11@gmail.com";
const BEHANCE_URL = "https://www.behance.net/kisheesaludes";
const FIGMA_URL = "https://www.figma.com/design/zNg9CBv1qXVgsNXePXw5fk/Sakura-Care-Mobile-App-UI-UX?m=auto&t=dSnsXW5iLOzXFTdk-6";
const GITHUB_URL = "https://github.com/timkisheesaludes?tab=repositories";

// Update the URLs above any time you change your profiles.
// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle?.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu after clicking a link
navMenu?.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a) return;
  navMenu.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
});

// Active link highlighting
const navLinks = Array.from(document.querySelectorAll(".nav__link"));
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = "#" + entry.target.id;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
    });
  },
  { rootMargin: "-45% 0px -50% 0px", threshold: 0.02 }
);

sections.forEach((s) => observer.observe(s));

// Reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
const revealObs = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObs.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => revealObs.observe(el));

// Copy short bio
const copyBioBtn = document.getElementById("copyBioBtn");
const copyBioHint = document.getElementById("copyBioHint");

const SHORT_BIO =
  "Tim Kishee C. Saludes — UI/UX Web and Mobile Designer (BSIT 4th Year, LSPU Santa Cruz). Passionate about minimal, user-first web/mobile interfaces and creative layouts.";

copyBioBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(SHORT_BIO);
    copyBioHint.textContent = "Copied!";
  } catch {
    copyBioHint.textContent = "Copy failed — your browser may block clipboard access.";
  }
  window.setTimeout(() => (copyBioHint.textContent = ""), 2000);
});

// Contact: open mailto
// Form -> mailto
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (!name || !email || !message) {
    formNote.textContent = "Please fill in all fields.";
    return;
  }

  const subject = `Message from ${name} (Portfolio)`;
  const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${encodeURIComponent(message)}`;
  window.location.href = `mailto:${encodeURIComponent(EMAIL_TO)}?subject=${encodeURIComponent(subject)}&body=${body}`;

  formNote.textContent = "Opening your email app…";
  window.setTimeout(() => (formNote.textContent = ""), 2500);
});

// Project filters
const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
const projects = Array.from(document.querySelectorAll(".project"));

function applyFilter(filter) {
  projects.forEach((p) => {
    const tags = (p.dataset.tags || "").split(/\s+/).filter(Boolean);
    const show = filter === "all" || tags.includes(filter);
    p.classList.toggle("is-hidden", !show);
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
    applyFilter(btn.dataset.filter);
  });
});

// Modal content (replace links with your real project URLs)
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalLink = document.getElementById("modalLink");
const modalClose = document.getElementById("modalClose");

const PROJECTS = {
  replica: {
    title: "Replica Photobooth — Layout Artist",
    body: "Photobooth layout designs for events. This links to the Replica Photobooth page.",
    url: "https://www.facebook.com/replicaphotobooth",
  },
  invites: {
    title: "Invitation Layouts (Digital Image & Video)",
    body: "Digital invitation layouts and video animation style samples (Drive folder).",
    url: "https://drive.google.com/drive/folders/1sfrHT9kKSGqtOo0TpUpcnB-Oa7Erun0_?usp=sharing",
  },
  niana: {
    title: "NIANA SARRY – Invitation (Web & Mobile)",
    body: "Invitation UI/UX concept designed in Figma — responsive layout and clean hierarchy.",
    url: "https://www.figma.com/design/ypdIQbNf8WBocGFpjKlt8S/NIANA-SARRY--7?m=auto&t=dSnsXW5iLOzXFTdk-6",
  },
  wedding: {
    title: "Wedding Invitation – Mylene & Jerick",
    body: "Wedding invitation UI/UX (web + mobile style) with readable sections and RSVP flow.",
    url: "https://www.figma.com/design/2ncF04JitWt0Q67XjMlvjt/WEDDING-INVITATION--MYLENE-AND-JERICK--WEB-AND-MOBILE-STYLE?m=auto&t=dSnsXW5iLOzXFTdk-6",
  },
  probeauty: {
    title: "Pro Beauty – Curves (Web & Mobile)",
    body: "Beauty brand UI screens (web + mobile) exploring modern layout, spacing, and hierarchy.",
    url: "https://www.figma.com/design/X5f179sEoXqtDohll8AxLR/Pro-Beauty---Curves--Web-and-Mobile?m=auto&t=dSnsXW5iLOzXFTdk-6",
  },
  ryle: {
    title: "Ryle Turns 6 – Invitation (Web & Mobile)",
    body: "Birthday invitation concept with playful layout and clear information structure.",
    url: "https://www.figma.com/design/CXa1grDaBl6GLCRTlUtVU3/Ryle-turns-6-Invitation--Web-and-Mobile-?m=auto&t=dSnsXW5iLOzXFTdk-6",
  },
  cubic: {
    title: "Cubic Bean – Web & Mobile Design",
    body: "Cafe/brand UI designed in Figma — clean structure, friendly flow, and modern screens.",
    url: "https://www.figma.com/design/MD9PzTowKbiu1bkP1RFCMf/CUBIC-BEAN-PROJECT---WEB-AND-MOBILE-DESIGN--Copy-?m=auto&t=dSnsXW5iLOzXFTdk-6",
  },
  etindahan: {
    title: "E‑Tindahan Website",
    body: "E-commerce style website UI with product-first layout and clean navigation.",
    url: "https://www.figma.com/design/NxeRl5i02wGUAPVjfFftu2/E--TINDAHAN-WEBSITE?m=auto&t=dSnsXW5iLOzXFTdk-6",
  },
  kopicat: {
    title: "Kopi Cat – Restaurant Mobile App",
    body: "Restaurant mobile UI concept: menu browsing, ordering flow, and a clean visual system.",
    url: "https://www.figma.com/design/Ynz4MDZExWqijFfQ7akrHk/KOPI-CAT---RESTAURANT-MOBILE-APP?m=auto&t=dSnsXW5iLOzXFTdk-6",
  },
  sakura: {
    title: "Sakura Care – Mobile App UI/UX",
    body: "Mobile app UI/UX concept with calm layout, readable type, and consistent spacing.",
    url: "https://www.figma.com/design/zNg9CBv1qXVgsNXePXw5fk/Sakura-Care-Mobile-App-UI-UX?m=auto&t=dSnsXW5iLOzXFTdk-6",
  },
};

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-modal]");
  if (!btn) return;

  const key = btn.getAttribute("data-modal");
  const info = PROJECTS[key];
  if (!info) return;

  modalTitle.textContent = info.title;
  modalBody.textContent = info.body;
  modalLink.href = info.url || "#";

  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    alert(info.title + "\n\n" + info.body);
  }
});

modalClose?.addEventListener("click", () => modal.close());
modal?.addEventListener("click", (e) => {
  // click outside to close
  const rect = modal.querySelector(".modal__inner")?.getBoundingClientRect();
  if (!rect) return;
  const inDialog =
    rect.top <= e.clientY && e.clientY <= rect.bottom && rect.left <= e.clientX && e.clientX <= rect.right;
  if (!inDialog) modal.close();
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (modal?.open) modal.close();
  const imgModalEl = document.getElementById("imgModal");
  if (imgModalEl?.open) imgModalEl.close();
});


// Gallery image modal
const imgModal = document.getElementById("imgModal");
const imgModalImg = document.getElementById("imgModalImg");
const imgModalTitle = document.getElementById("imgModalTitle");
const imgModalClose = document.getElementById("imgModalClose");

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".gimg");
  if (!btn) return;

  const src = btn.getAttribute("data-img");
  const alt = btn.querySelector("img")?.getAttribute("alt") || "Preview";

  imgModalTitle.textContent = alt;
  imgModalImg.src = src;
  imgModalImg.alt = alt;

  if (typeof imgModal.showModal === "function") {
    imgModal.showModal();
  } else {
    window.open(src, "_blank");
  }
});

imgModalClose?.addEventListener("click", () => imgModal.close());
imgModal?.addEventListener("click", (e) => {
  const rect = imgModal.querySelector(".modal__inner")?.getBoundingClientRect();
  if (!rect) return;
  const inDialog =
    rect.top <= e.clientY && e.clientY <= rect.bottom && rect.left <= e.clientX && e.clientX <= rect.right;
  if (!inDialog) imgModal.close();
});


// Secondary email button (Contact section)
const emailBtn2 = document.getElementById("emailBtn2");
emailBtn2?.addEventListener("click", () => {
  window.location.href = `mailto:${encodeURIComponent(EMAIL_TO)}?subject=${encodeURIComponent("Portfolio inquiry")}`;
});
