/**
 * Admin Thành (TThanh2412) — Core Static Blog Logic
 * Handles shared layout, theme toggle, search, category filtering, and post rendering.
 */

(function () {
  "use strict";

  const THEME_KEY = "tthanh_theme";

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return String(str ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .trim();
  }

  function formatDate(isoDate) {
    if (!isoDate) return "";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function getCategoryById(catId) {
    return CATEGORIES.find((c) => c.id === catId) || { id: catId, name: catId, description: "" };
  }

  function getSortedPosts() {
    return [...POSTS].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  }

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    return tmp.textContent || tmp.innerText || "";
  }

  /* --------------------------------------------------------------------------
     Shared Header, Navigation, Theme & Footer
     -------------------------------------------------------------------------- */
  function getThemeIcon(theme) {
    if (theme === "dark") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>';
    }
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>';
  }

  function renderHeader(activePage) {
    const header = document.getElementById("site-header");
    if (!header) return;

    const navItems = [
      { id: "home", label: "Trang chủ", href: "index.html" },
      { id: "categories", label: "Danh mục", href: "categories.html" },
      { id: "about", label: "Giới thiệu", href: "about.html" },
      { id: "contact", label: "Liên hệ", href: "contact.html" }
    ];

    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";

    header.innerHTML = `
      <div class="container header-inner">
        <a href="index.html" class="brand" aria-label="${escapeHtml(SITE_CONFIG.titleSuffix)}">
          <img src="assets/images/logo.jpg" alt="Logo ${escapeHtml(SITE_CONFIG.brandName)}" class="brand-logo">
          <span>
            ${escapeHtml(SITE_CONFIG.brandName)}
            <span class="brand-handle">(${escapeHtml(SITE_CONFIG.handle)})</span>
          </span>
        </a>

        <div class="nav-wrap">
          <nav class="site-nav" id="site-nav" aria-label="Điều hướng chính">
            ${navItems
              .map(
                (item) =>
                  `<a href="${item.href}" class="nav-link${activePage === item.id ? " active" : ""}">${item.label}</a>`
              )
              .join("")}
          </nav>

          <button type="button" class="icon-btn" id="theme-toggle" aria-label="Chuyển đổi giao diện sáng/tối" title="Chuyển đổi giao diện sáng/tối">
            ${getThemeIcon(currentTheme)}
          </button>

          <button type="button" class="icon-btn menu-toggle" id="menu-toggle" aria-label="Mở menu điều hướng" aria-expanded="false" aria-controls="site-nav">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    `;

    const themeBtn = document.getElementById("theme-toggle");
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
      themeBtn.innerHTML = getThemeIcon(next);
    });

    const menuBtn = document.getElementById("menu-toggle");
    const navEl = document.getElementById("site-nav");
    menuBtn.addEventListener("click", () => {
      const isOpen = navEl.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    footer.innerHTML = `
      <div class="container footer-inner">
        <div>
          &copy; ${escapeHtml(SITE_CONFIG.copyrightYear)} <strong>${escapeHtml(SITE_CONFIG.brandName)}</strong> (${escapeHtml(SITE_CONFIG.handle)}). Blog cá nhân tĩnh.
        </div>
        <div class="footer-links">
          <a href="index.html">Trang chủ</a>
          <a href="categories.html">Danh mục</a>
          <a href="about.html">Giới thiệu</a>
          <a href="contact.html">Liên hệ</a>
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     Post Card & Filter Helpers
     -------------------------------------------------------------------------- */
  function createPostCardHtml(post) {
    const cat = getCategoryById(post.category);
    const postUrl = `post.html?slug=${encodeURIComponent(post.slug)}`;
    const coverHtml = post.coverImage
      ? `<a href="${postUrl}"><img class="post-card-cover" src="${escapeHtml(post.coverImage)}" alt="${escapeHtml(post.title)}" loading="lazy"></a>`
      : "";

    return `
      <article class="post-card">
        ${coverHtml}
        <div class="post-card-body">
          <div class="post-meta">
            <a href="categories.html?cat=${encodeURIComponent(cat.id)}" class="category-badge">${escapeHtml(cat.name)}</a>
            <time datetime="${escapeHtml(post.date)}">${escapeHtml(formatDate(post.date))}</time>
          </div>
          <h3 class="post-card-title">
            <a href="${postUrl}">${escapeHtml(post.title)}</a>
          </h3>
          <p class="post-card-excerpt">${escapeHtml(post.excerpt)}</p>
          <div class="post-card-footer">
            <span>${escapeHtml(post.readTime || "Đọc nhanh")}</span>
            <a href="${postUrl}">Đọc tiếp &rarr;</a>
          </div>
        </div>
      </article>
    `;
  }

  function filterPosts(posts, categoryId, query) {
    const q = normalizeText(query);
    return posts.filter((post) => {
      if (categoryId && categoryId !== "all" && post.category !== categoryId) {
        return false;
      }
      if (!q) return true;
      const catName = getCategoryById(post.category).name;
      const haystack = normalizeText(
        `${post.title} ${post.excerpt} ${catName} ${stripHtml(post.content)}`
      );
      return haystack.includes(q);
    });
  }

  function renderPostsGrid(container, posts, emptyTitle, emptyDesc) {
    if (!container) return;
    if (!posts.length) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>${escapeHtml(emptyTitle || "Không tìm thấy bài viết nào")}</h3>
          <p>${escapeHtml(emptyDesc || "Thử thay đổi từ khóa tìm kiếm hoặc chọn danh mục khác.")}</p>
        </div>
      `;
      return;
    }
    container.innerHTML = posts.map(createPostCardHtml).join("");
  }

  function renderFilterPills(container, activeCat, onSelect) {
    if (!container) return;
    const counts = POSTS.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});

    const pills = [
      { id: "all", label: `Tất cả (${POSTS.length})` },
      ...CATEGORIES.map((c) => ({ id: c.id, label: `${c.name} (${counts[c.id] || 0})` }))
    ];

    container.innerHTML = pills
      .map(
        (p) =>
          `<button type="button" class="pill${activeCat === p.id ? " active" : ""}" data-cat="${escapeHtml(p.id)}">${escapeHtml(p.label)}</button>`
      )
      .join("");

    container.querySelectorAll(".pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        onSelect(btn.getAttribute("data-cat"));
      });
    });
  }

  /* --------------------------------------------------------------------------
     Page Initializers
     -------------------------------------------------------------------------- */
  function initHomePage() {
    const taglineEl = document.getElementById("hero-tagline");
    if (taglineEl) taglineEl.textContent = SITE_CONFIG.tagline;

    const sorted = getSortedPosts();
    const featured = sorted.filter((p) => p.featured);
    renderPostsGrid(
      document.getElementById("featured-posts"),
      featured.length ? featured : sorted.slice(0, 2),
      "Chưa có bài viết nổi bật",
      "Hãy đánh dấu featured: true cho bài viết trong data/posts.js."
    );

    let selectedCat = "all";
    let searchQuery = "";

    const latestGrid = document.getElementById("latest-posts");
    const pillsContainer = document.getElementById("home-category-filters");
    const searchInput = document.getElementById("home-search");

    function updateLatest() {
      const filtered = filterPosts(sorted, selectedCat, searchQuery);
      renderPostsGrid(latestGrid, filtered);
      renderFilterPills(pillsContainer, selectedCat, (cat) => {
        selectedCat = cat;
        updateLatest();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        updateLatest();
      });
    }

    updateLatest();

    // Categories overview
    const catGrid = document.getElementById("home-categories");
    if (catGrid) {
      const counts = POSTS.reduce((acc, p) => {
        acc[p.category] = (acc[p.category] || 0) + 1;
        return acc;
      }, {});

      catGrid.innerHTML = CATEGORIES.map(
        (cat) => `
          <a href="categories.html?cat=${encodeURIComponent(cat.id)}" class="category-card">
            <h3>${escapeHtml(cat.name)}</h3>
            <p>${escapeHtml(cat.description)}</p>
            <span class="category-count">${counts[cat.id] || 0} bài viết &rarr;</span>
          </a>
        `
      ).join("");
    }
  }

  function initPostPage() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const idParam = params.get("id");

    const post = POSTS.find(
      (p) => (slug && p.slug === slug) || (idParam && String(p.id) === idParam)
    );

    const container = document.getElementById("post-container");
    if (!post) {
      document.title = `Không tìm thấy bài viết — ${SITE_CONFIG.titleSuffix}`;
      container.innerHTML = `
        <section class="page-card" style="text-align: center;">
          <div class="not-found-code">404</div>
          <h1>Không tìm thấy bài viết</h1>
          <p class="page-lead" style="margin-left: auto; margin-right: auto; max-width: 50ch;">
            Bài viết bạn đang tìm không tồn tại hoặc đường dẫn đã thay đổi.
          </p>
          <div class="hero-actions" style="justify-content: center;">
            <a href="index.html" class="btn btn-primary">Quay lại trang chủ</a>
            <a href="categories.html" class="btn btn-secondary">Xem tất cả bài viết</a>
          </div>
        </section>
      `;
      return;
    }

    document.title = `${post.title} — ${SITE_CONFIG.titleSuffix}`;
    const cat = getCategoryById(post.category);
    const coverHtml = post.coverImage
      ? `<img class="article-cover" src="${escapeHtml(post.coverImage)}" alt="${escapeHtml(post.title)}">`
      : "";

    container.innerHTML = `
      <article class="article-card">
        <header class="article-header">
          <div class="post-meta">
            <a href="categories.html?cat=${encodeURIComponent(cat.id)}" class="category-badge">${escapeHtml(cat.name)}</a>
            <time datetime="${escapeHtml(post.date)}">Ngày đăng: ${escapeHtml(formatDate(post.date))}</time>
            <span>&middot;</span>
            <span>${escapeHtml(post.readTime || "")}</span>
          </div>
          <h1 class="article-title">${escapeHtml(post.title)}</h1>
          <div style="font-size: 0.9rem; color: var(--text-soft);">
            Tác giả: <strong>${escapeHtml(SITE_CONFIG.brandName)}</strong> (${escapeHtml(SITE_CONFIG.handle)})
          </div>
        </header>

        ${coverHtml}

        <div class="article-content">
          ${post.content}
        </div>

        <div class="article-actions">
          <a href="index.html" class="btn btn-secondary">&larr; Quay lại trang chủ</a>
          <a href="categories.html?cat=${encodeURIComponent(cat.id)}" class="btn btn-primary">Xem thêm trong ${escapeHtml(cat.name)}</a>
        </div>
      </article>
    `;

    // Related posts
    const sorted = getSortedPosts().filter((p) => p.slug !== post.slug);
    const sameCat = sorted.filter((p) => p.category === post.category);
    const related = (sameCat.length ? sameCat : sorted).slice(0, 3);

    if (related.length) {
      const relatedSection = document.getElementById("related-section");
      const relatedGrid = document.getElementById("related-posts");
      relatedSection.hidden = false;
      renderPostsGrid(relatedGrid, related);
    }
  }

  function initCategoriesPage() {
    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get("cat");
    let selectedCat = CATEGORIES.some((c) => c.id === initialCat) ? initialCat : "all";
    let searchQuery = "";

    const sorted = getSortedPosts();
    const titleEl = document.getElementById("category-page-title");
    const descEl = document.getElementById("category-page-desc");
    const pillsContainer = document.getElementById("cat-filter-pills");
    const gridEl = document.getElementById("cat-posts-grid");
    const searchInput = document.getElementById("cat-search");

    function updateView() {
      if (selectedCat === "all") {
        titleEl.textContent = "Tất cả bài viết";
        descEl.textContent = "Toàn bộ bài viết theo thứ tự mới nhất từ Admin Thành (TThanh2412).";
      } else {
        const cat = getCategoryById(selectedCat);
        titleEl.textContent = cat.name;
        descEl.textContent = cat.description || "Danh sách bài viết theo chủ đề.";
      }

      const filtered = filterPosts(sorted, selectedCat, searchQuery);
      renderPostsGrid(gridEl, filtered);
      renderFilterPills(pillsContainer, selectedCat, (catId) => {
        selectedCat = catId;
        const url = new URL(window.location.href);
        if (catId === "all") {
          url.searchParams.delete("cat");
        } else {
          url.searchParams.set("cat", catId);
        }
        window.history.replaceState({}, "", url.toString());
        updateView();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        updateView();
      });
    }

    updateView();
  }

  function initContactPage() {
    const list = document.getElementById("contact-info-list");
    if (!list) return;

    const c = SITE_CONFIG.contact || {};
    list.innerHTML = `
      <div class="info-item">
        <div>
          <div class="info-label">Email</div>
          <div style="color: var(--text-muted);">${escapeHtml(c.email)}</div>
        </div>
        <div class="hero-actions">
          <a href="mailto:${escapeHtml(c.email)}" class="btn btn-secondary">Gửi email</a>
          <button type="button" class="btn btn-primary" id="copy-email-btn">Sao chép</button>
        </div>
      </div>

      <div class="info-item">
        <div>
          <div class="info-label">GitHub</div>
          <div style="color: var(--text-muted);">${escapeHtml(c.github)}</div>
        </div>
        <a href="${escapeHtml(c.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Mở liên kết</a>
      </div>

      <div class="info-item">
        <div>
          <div class="info-label">Facebook</div>
          <div style="color: var(--text-muted);">${escapeHtml(c.facebook)}</div>
        </div>
        <a href="${escapeHtml(c.facebook)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Mở liên kết</a>
      </div>

      <div class="info-item">
        <div>
          <div class="info-label">Khu vực</div>
          <div style="color: var(--text-muted);">${escapeHtml(c.location)}</div>
        </div>
      </div>
    `;

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn && navigator.clipboard) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(c.email).then(() => {
          copyBtn.textContent = "Đã sao chép!";
          setTimeout(() => {
            copyBtn.textContent = "Sao chép";
          }, 2000);
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
     Bootstrap
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.getAttribute("data-page") || "home";
    renderHeader(page);
    renderFooter();

    if (page === "home") initHomePage();
    else if (page === "post") initPostPage();
    else if (page === "categories") initCategoriesPage();
    else if (page === "contact") initContactPage();
  });
})();
