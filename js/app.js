// Interaksi Portofolio Fareluna Nazwa Hafeiz (v5)

document.addEventListener("DOMContentLoaded", () => {
  const { experiences } = PORTFOLIO;

  // 1. Toast & Salin Kontak
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(`${label} disalin: ${text}`));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(`${label} disalin: ${text}`);
    }
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.dataset.copy, btn.dataset.label || "Kontak"));
  });

  // 2. Render Daftar Pengalaman
  const workGrid = document.getElementById("workGrid");
  const filterPills = document.querySelectorAll(".filter-pill");
  const showAllWrap = document.getElementById("showAllWrap");
  const showAllBtn = document.getElementById("showAllBtn");
  let currentFilter = "featured";

  function getBadgeLabel(item) {
    if (item.youtubeVideos && item.youtubeVideos.length) {
      return `${item.youtubeVideos.length} video YouTube`;
    }
    if (item.localVideo && item.photos && item.photos.length) {
      return `${item.photos.length} foto & 1 video`;
    }
    if (item.localVideo) {
      return "Video Liputan";
    }
    return `${item.photos.length} foto`;
  }

  function renderWork() {
    const list = experiences.filter((item) => {
      if (currentFilter === "featured") return item.featured;
      if (currentFilter === "all") return true;
      return item.category === currentFilter;
    });

    workGrid.innerHTML = "";
    list.forEach((item) => {
      const card = document.createElement("article");
      card.className = "work-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Buka detail ${item.title}`);

      const posStyle = item.coverPos ? `style="object-position:${item.coverPos};"` : "";

      card.innerHTML = `
        <div class="work-media">
          <img src="${item.cover}" alt="${item.title}" loading="lazy" ${posStyle} />
          <span class="work-role-badge bg-${item.accent}">${item.role}</span>
          <span class="work-count-badge">${getBadgeLabel(item)}</span>
        </div>
        <div class="work-body">
          <div class="work-meta">${item.year} • ${item.location}</div>
          <h3 class="work-title">${item.title}</h3>
          <p class="work-summary">${item.summary}</p>
          <div class="work-foot">
            <span style="color: var(--muted); font-size: 0.8rem;">${item.organizer}</span>
            <span class="work-cta">Detail →</span>
          </div>
        </div>
      `;

      const openFn = () => openWorkDialog(item);
      card.addEventListener("click", openFn);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openFn();
        }
      });

      workGrid.appendChild(card);
    });

    showAllWrap.style.display = currentFilter === "featured" ? "block" : "none";
  }

  function setFilter(filterKey) {
    currentFilter = filterKey;
    filterPills.forEach((p) => p.classList.toggle("active", p.dataset.filter === filterKey));
    renderWork();
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => setFilter(pill.dataset.filter));
  });

  showAllBtn.addEventListener("click", () => setFilter("all"));

  renderWork();

  // 3. Dialog Detail Pengalaman (Fitted Gallery, Local MP4 Player & YouTube Podcast)
  const workDialog = document.getElementById("workDialog");
  const workDialogTitle = document.getElementById("workDialogTitle");
  const workDialogBody = document.getElementById("workDialogBody");

  function buildPhotoGrid(photos, isPortrait) {
    const countClass = `count-${Math.min(photos.length, 3)}`;
    const portraitClass = isPortrait ? " portrait" : "";
    return `
      <div class="detail-gallery ${countClass}${portraitClass}">
        ${photos.map((p) => `
          <figure class="detail-photo-card">
            <div class="detail-photo-frame">
              <img src="${p.src}" alt="${p.caption}" loading="lazy" />
            </div>
            <figcaption class="detail-photo-cap">${p.caption}</figcaption>
          </figure>
        `).join("")}
      </div>
    `;
  }

  function openWorkDialog(item) {
    workDialogTitle.textContent = item.title;
    let mediaMarkup = "";

    // Case A: YouTube podcast videos + host photos
    if (item.youtubeVideos && item.youtubeVideos.length) {
      mediaMarkup += `
        <div class="video-grid">
          ${item.youtubeVideos.map((v) => `
            <a class="video-card" href="${v.url}" target="_blank" rel="noopener noreferrer">
              <div class="video-thumb-wrap">
                <img src="${v.thumb}" alt="${v.title}" loading="lazy" />
                <span class="video-play-pill">▶ Tonton di YouTube</span>
              </div>
              <div class="video-body">
                <span class="video-channel">${v.channel}</span>
                <h3 class="video-title">${v.title}</h3>
                <p class="video-guest">${v.guest}</p>
                <span class="video-link-cta">Buka Episode ↗</span>
              </div>
            </a>
          `).join("")}
        </div>
      `;
      if (item.photos && item.photos.length) {
        mediaMarkup += `<div class="detail-subhead">Dokumentasi Sesi Rekaman</div>`;
        mediaMarkup += buildPhotoGrid(item.photos, false);
      }
    }
    // Case B: Photo + Local MP4 video side-by-side
    else if (item.localVideo && item.photos && item.photos.length) {
      const p = item.photos[0];
      mediaMarkup = `
        <div class="detail-media-split">
          <figure class="detail-photo-card">
            <div class="detail-photo-frame">
              <img src="${p.src}" alt="${p.caption}" loading="lazy" />
            </div>
            <figcaption class="detail-photo-cap">${p.caption}</figcaption>
          </figure>
          <figure class="detail-video-card">
            <video controls playsinline preload="metadata" poster="${item.localVideo.poster}">
              <source src="${item.localVideo.src}" type="video/mp4" />
              Browser Anda belum mendukung pemutar video HTML5.
            </video>
            <figcaption class="detail-photo-cap">${item.localVideo.caption}</figcaption>
          </figure>
        </div>
      `;
    }
    // Case C: Single Local MP4 video (e.g. Live Report)
    else if (item.localVideo) {
      mediaMarkup = `
        <div class="detail-video-single">
          <figure class="detail-video-card">
            <video controls playsinline preload="metadata" poster="${item.localVideo.poster}">
              <source src="${item.localVideo.src}" type="video/mp4" />
              Browser Anda belum mendukung pemutar video HTML5.
            </video>
            <figcaption class="detail-photo-cap">${item.localVideo.caption}</figcaption>
          </figure>
        </div>
      `;
    }
    // Case D: Fitted Photo Gallery
    else if (item.photos && item.photos.length) {
      mediaMarkup = buildPhotoGrid(item.photos, Boolean(item.portraitGallery));
    }

    workDialogBody.innerHTML = `
      <div class="detail-meta">
        <span class="chip bg-${item.accent}">${item.role}</span>
        <span class="chip bg-maize">${item.year}</span>
        <span style="font-size:0.86rem; font-weight:700; color:var(--muted);">${item.organizer} • ${item.location}</span>
      </div>
      <p class="detail-story">${item.story}</p>
      ${mediaMarkup}
    `;

    workDialog.showModal();
  }

  function stopDialogVideos() {
    workDialog.querySelectorAll("video").forEach((v) => v.pause());
  }

  workDialog.addEventListener("close", stopDialogVideos);
  document.getElementById("workDialogClose").addEventListener("click", () => workDialog.close());
  workDialog.addEventListener("click", (e) => {
    if (e.target === workDialog) workDialog.close();
  });
});
