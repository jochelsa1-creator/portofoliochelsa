// 1. Inisialisasi Animasi Scroll (AOS)
AOS.init({
  duration: 800,
  once: true,
  offset: 60
});

// 2. Typing Effect di Hero Section
const roles = [
  "Information Systems Student",
  "Web Developer Enthusiast",
  "UI/UX Designer"
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing-text");

function typeEffect() {
  const currentRole = roles[roleIndex];
  if (isDeleting) {
    typingElement.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 45 : 90;

  if (!isDeleting && charIndex === currentRole.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}
document.addEventListener("DOMContentLoaded", () => {
  typeEffect();
  loadSavedProjects();
});

// 3. Filter Kategori Proyek
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filterValue = btn.getAttribute("data-filter");
    const projectItems = document.querySelectorAll(".project-item");

    projectItems.forEach((item) => {
      const category = item.getAttribute("data-category");
      if (filterValue === "all" || category === filterValue) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// 4. Modal Detail Proyek
function showProjectDetail(title, description) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalDesc").textContent = description;
  const projectModal = new bootstrap.Modal(document.getElementById("projectModal"));
  projectModal.show();
}

// 5. Fitur Tambah Karya / Foto Sendiri (Disimpan ke LocalStorage)
const addProjectForm = document.getElementById("addProjectForm");
const projectGrid = document.getElementById("project-grid");

function renderProjectCard(project, index) {
  const categoryLabels = {
    web: "Web App",
    ui: "UI/UX Design",
    data: "Business Intelligence"
  };

  const badgesHtml = project.tech
    .split(",")
    .map((t) => `<span class="tech-badge">${t.trim()}</span>`)
    .join("");

  const thumbContent = project.image
    ? `<img src="${project.image}" alt="${project.title}">`
    : `<i class="bi bi-stars fs-1 text-rose"></i>`;

  const cardCol = document.createElement("div");
  cardCol.className = "col-md-6 col-lg-4 project-item custom-added-project";
  cardCol.setAttribute("data-category", project.category);

  cardCol.innerHTML = `
    <div class="glass-card project-card h-100 overflow-hidden">
      <div class="project-thumb">
        <span class="project-tag">${categoryLabels[project.category] || "Karya"}</span>
        ${thumbContent}
      </div>
      <div class="p-4">
        <h5 class="fw-bold mb-2">${project.title}</h5>
        <p class="small text-secondary mb-3">${project.desc}</p>
        <div class="d-flex flex-wrap gap-1 mb-3">${badgesHtml}</div>
        <div class="d-flex justify-content-between align-items-center">
          <button class="btn btn-sm btn-outline-rose rounded-pill px-3" onclick="showProjectDetail('${project.title.replace(/'/g, "\\'")}', '${project.desc.replace(/'/g, "\\'")}')">Detail Proyek</button>
          <button class="btn btn-sm text-danger" title="Hapus karya" onclick="deleteCustomProject(${index})"><i class="bi bi-trash"></i></button>
        </div>
      </div>
    </div>
  `;
  projectGrid.appendChild(cardCol);
}

function loadSavedProjects() {
  document.querySelectorAll(".custom-added-project").forEach((el) => el.remove());
  const saved = JSON.parse(localStorage.getItem("chelsaCustomProjects")) || [];
  saved.forEach((proj, idx) => renderProjectCard(proj, idx));

  const totalCount = 5 + saved.length;
  const counterEl = document.getElementById("projectCountDisplay");
  if (counterEl) counterEl.textContent = totalCount + "+";
}

function deleteCustomProject(index) {
  const saved = JSON.parse(localStorage.getItem("chelsaCustomProjects")) || [];
  saved.splice(index, 1);
  localStorage.setItem("chelsaCustomProjects", JSON.stringify(saved));
  loadSavedProjects();
}

addProjectForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const title = document.getElementById("newProjectTitle").value.trim();
  const category = document.getElementById("newProjectCategory").value;
  const tech = document.getElementById("newProjectTech").value.trim();
  const desc = document.getElementById("newProjectDesc").value.trim();
  const imageInput = document.getElementById("newProjectImage");

  const saveAndClose = (imageDataUrl) => {
    const saved = JSON.parse(localStorage.getItem("chelsaCustomProjects")) || [];
    saved.push({ title, category, tech, desc, image: imageDataUrl });
    localStorage.setItem("chelsaCustomProjects", JSON.stringify(saved));

    loadSavedProjects();
    addProjectForm.reset();
    const modalEl = document.getElementById("addProjectModal");
    bootstrap.Modal.getInstance(modalEl).hide();
  };

  if (imageInput.files && imageInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function (event) {
      saveAndClose(event.target.result);
    };
    reader.readAsDataURL(imageInput.files[0]);
  } else {
    saveAndClose(null);
  }
});

// 6. Simulasi Pengiriman Form Kontak
const contactForm = document.getElementById("contactForm");
const formAlert = document.getElementById("formAlert");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();

  formAlert.textContent = `Terima kasih, ${name}! Pesan Anda telah berhasil terkirim kepada Chelsa Jo Agatha.`;
  formAlert.classList.remove("d-none");
  contactForm.reset();

  setTimeout(() => {
    formAlert.classList.add("d-none");
  }, 5000);
});