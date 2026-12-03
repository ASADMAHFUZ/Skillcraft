(function () {
  const data = window.SkillcraftData;
  const auth = window.SkillcraftAuth;

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $all(sel, root) {
    return Array.from((root || document).querySelectorAll(sel));
  }

  function formatPrice(n) {
    return Number(n).toLocaleString() + " Tk";
  }

  function courseCard(course) {
    const coverStyle = course.image
      ? `style="background-image:linear-gradient(180deg,rgba(15,17,21,.15),rgba(15,17,21,.72)),url('${course.image}');background-size:cover;background-position:center"`
      : "";
    return `
      <article class="course-card" id="${course.id}">
        <div class="course-cover has-image ${course.tone === "orange" ? "" : course.tone}" ${coverStyle}>
          <div class="badges">
            <span class="badge">${course.status}</span>
            <span class="badge dark">${course.admission}</span>
          </div>
          <h3 style="margin-top:3rem;font-size:1.15rem">${course.category}</h3>
        </div>
        <div class="course-body">
          <div class="course-cat">${course.category}</div>
          <h3>${course.title}</h3>
          <p class="muted" style="margin-top:0.45rem;font-size:0.88rem">By ${course.instructor}</p>
          <div class="course-meta">
            <span>${course.lessons} Lessons</span>
            <span>${course.assignments} Assignments</span>
            <span>Batch ${course.batch}</span>
            <span>${course.duration}</span>
          </div>
          <div class="course-footer">
            <div class="price">
              <div class="old">${formatPrice(course.oldPrice)}</div>
              <div class="now">${formatPrice(course.price)}</div>
            </div>
            <a class="btn btn-outline" style="padding:0.55rem 0.9rem;font-size:0.85rem" href="courses.html#${course.id}">View Details</a>
          </div>
        </div>
      </article>
    `;
  }

  function userInitial(user) {
    return (user?.name || user?.email || "S").trim().charAt(0).toUpperCase();
  }

  function renderHeader(active) {
    const mount = $("#site-header");
    if (!mount) return;

    const user = auth.getSession();
    const nav = data.nav
      .map(
        (item) =>
          `<a href="${item.href}" class="${item.id === active ? "active" : ""}">${item.label}</a>`,
      )
      .join("");

    const authDesktop = user
      ? `
        <a class="btn-dashboard desktop-only" href="account.html">
          <span class="dash-icon">▦</span> Dashboard
        </a>
        <div class="user-menu desktop-only" data-user-menu>
          <button class="user-menu-trigger" type="button" aria-label="Open profile menu" data-user-toggle>
            <span class="user-avatar">${userInitial(user)}</span>
            <span class="user-menu-bars">☰</span>
          </button>
          <div class="user-dropdown" data-user-dropdown>
            <div class="user-card">
              <div class="user-card-avatar">${userInitial(user)}</div>
              <div class="user-card-meta">
                <div class="user-card-top">
                  <strong>${user.name}</strong>
                  <span class="user-badge">✓ Get Badge</span>
                </div>
                <span class="user-email">${user.email}</span>
              </div>
            </div>
            <a class="user-link" href="account.html"><span>✔ Verify Identity</span><span>›</span></a>
            <a class="user-link" href="courses.html"><span>📹 Join Class</span><span>›</span></a>
            <a class="user-link" href="courses.html"><span>📚 My Courses</span><span>›</span></a>
            <a class="user-link" href="account.html"><span>📱 Device Management</span><span>›</span></a>
            <div class="user-dropdown-footer">
              <a class="user-foot-btn" href="account.html">👤 Profile</a>
              <button class="user-foot-btn" type="button" data-logout>Logout ⎋</button>
            </div>
          </div>
        </div>`
      : `<a class="btn btn-ghost desktop-only" href="register.html">Register</a>
         <a class="btn btn-primary desktop-only" href="login.html">Login</a>`;

    const authMobile = user
      ? `<a href="account.html">Dashboard</a>
         <a href="account.html">Profile</a>
         <a href="courses.html">My Courses</a>
         <button type="button" data-logout>Logout</button>`
      : `<a href="register.html">Register</a>
         <a href="login.html">Login</a>`;

    mount.innerHTML = `
      <div class="container header-inner">
        <a class="logo" href="index.html" aria-label="Skillcraft home">
          <img src="assets/logo.png" alt="Skillcraft" />
        </a>
        <nav class="nav">${nav}</nav>
        <div class="header-actions">
          ${authDesktop}
          <button class="icon-btn menu-btn" type="button" aria-label="Open menu" data-menu-toggle>☰</button>
        </div>
      </div>
      <div class="container mobile-nav" data-mobile-nav>
        ${data.nav.map((item) => `<a href="${item.href}">${item.label}</a>`).join("")}
        ${authMobile}
      </div>
    `;

    const toggle = $("[data-menu-toggle]", mount);
    const mobile = $("[data-mobile-nav]", mount);
    toggle?.addEventListener("click", () => mobile.classList.toggle("open"));

    const userToggle = $("[data-user-toggle]", mount);
    const userMenu = $("[data-user-menu]", mount);
    userToggle?.addEventListener("click", (e) => {
      e.stopPropagation();
      userMenu?.classList.toggle("open");
    });

    document.addEventListener("click", (e) => {
      if (userMenu && !userMenu.contains(e.target)) {
        userMenu.classList.remove("open");
      }
    });

    $all("[data-logout]", mount).forEach((btn) => {
      btn.addEventListener("click", () => {
        auth.logout();
        window.location.href = "login.html";
      });
    });
  }

  function renderFooter() {
    const mount = $("#site-footer");
    if (!mount) return;
    mount.innerHTML = `
      <div class="container footer-grid">
        <div>
          <img class="footer-logo" src="assets/logo.png" alt="Skillcraft" />
          <h3>Online live skill development platform</h3>
          <p class="muted" style="color:rgba(255,255,255,.65)">Stay connected with social community</p>
          <div class="socials">
            <a href="#">IN</a><a href="#">F</a><a href="#">IG</a><a href="#">X</a><a href="#">YT</a>
          </div>
        </div>
        <div>
          <h3>Explore Links</h3>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="courses.html">All Courses</a></li>
            <li><a href="courses.html">Live Classes</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h3>Quick Links</h3>
          <ul>
            <li><a href="index.html#reviews">Testimonials</a></li>
            <li><a href="about.html">Terms & Condition</a></li>
            <li><a href="about.html">Privacy Policy</a></li>
            <li><a href="contact.html">Support Portal</a></li>
          </ul>
        </div>
        <div>
          <h3>Support</h3>
          <ul>
            <li><a href="mailto:${data.site.email}">${data.site.email}</a></li>
            <li>${data.site.address}</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">© 2026 Skillcraft. All rights reserved.</div>
    `;
  }

  function renderCookie() {
    const mount = $("#cookie-notice");
    if (!mount) return;
    if (localStorage.getItem("skillcraft-cookies")) return;

    mount.classList.add("show");
    mount.innerHTML = `
      <div class="cookie-inner">
        <p>Cookie Notice: We use cookies to enhance your experience and improve Skillcraft services.</p>
        <div class="cookie-actions">
          <button class="btn btn-ghost" type="button" data-cookie="rejected" style="color:#fff;border-color:rgba(255,255,255,.25)">Reject All</button>
          <button class="btn btn-primary" type="button" data-cookie="accepted">Accept All</button>
        </div>
      </div>
    `;

    $all("[data-cookie]", mount).forEach((btn) => {
      btn.addEventListener("click", () => {
        localStorage.setItem("skillcraft-cookies", btn.getAttribute("data-cookie"));
        mount.classList.remove("show");
      });
    });
  }

  function bindScroller(rowSelector, prevSelector, nextSelector) {
    const row = $(rowSelector);
    const prev = $(prevSelector);
    const next = $(nextSelector);
    if (!row) return;
    prev?.addEventListener("click", () => row.scrollBy({ left: -280, behavior: "smooth" }));
    next?.addEventListener("click", () => row.scrollBy({ left: 280, behavior: "smooth" }));
  }

  function renderHome() {
    const stats = $("#stats-grid");
    if (stats) {
      stats.innerHTML = data.stats
        .map(
          (s) => `
          <div class="stat ${s.tone}">
            <div>•</div>
            <strong>${s.value}</strong>
            <span>${s.label}</span>
          </div>`,
        )
        .join("");
    }

    const cats = $("#categories-row");
    if (cats) {
      cats.innerHTML = data.categories
        .map(
          (c) => `
          <article class="category-card">
            <div class="cat-icon">${c.icon}</div>
            <h3>${c.title}</h3>
            <ul>
              <li>${c.courses} Courses</li>
              <li>${c.workshops} Workshops</li>
            </ul>
            <a class="link-accent" href="courses.html">View Courses →</a>
          </article>`,
        )
        .join("");
    }

    const courses = $("#courses-grid");
    if (courses) {
      courses.innerHTML = data.courses.map(courseCard).join("");
    }

    const reviews = $("#reviews-row");
    if (reviews) {
      reviews.innerHTML = data.reviews
        .map(
          (r) => `
          <article class="review-card">
            <div class="stars">★★★★★</div>
            <p>" ${r.text} "</p>
            <div class="review-user">
              <strong>${r.name}</strong>
              <span>${r.course}</span>
            </div>
          </article>`,
        )
        .join("");
    }

    bindScroller("#categories-row", "[data-cat-prev]", "[data-cat-next]");
    bindScroller("#reviews-row", "[data-rev-prev]", "[data-rev-next]");
  }

  function renderCoursesPage() {
    const chips = $("#category-chips");
    if (chips) {
      chips.innerHTML = data.categories
        .map((c) => `<span class="chip">${c.title}</span>`)
        .join("");
    }
    const grid = $("#courses-page-grid");
    if (grid) {
      grid.innerHTML = data.courses.map(courseCard).join("");
    }
  }

  function renderBlogPage() {
    const grid = $("#blog-grid");
    if (!grid) return;
    grid.innerHTML = data.posts
      .map(
        (p) => `
        <article class="info-card" style="padding:1.35rem">
          <div class="course-cat">${p.date}</div>
          <h3 style="margin-top:0.6rem">${p.title}</h3>
          <p class="muted" style="margin-top:0.55rem">${p.excerpt}</p>
          <a class="link-accent" style="display:inline-block;margin-top:1rem" href="blog.html">Read more →</a>
        </article>`,
      )
      .join("");
  }

  function bindAuthForms() {
    const loginForm = $("#login-form");
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = $("#login-email").value;
        const password = $("#login-password").value;
        const box = $("#login-message");
        const result = auth.login(email, password);
        if (!result.ok) {
          box.className = "form-error";
          box.textContent = result.error;
          box.classList.remove("hidden");
          return;
        }
        window.location.href = "account.html";
      });
    }

    const registerForm = $("#register-form");
    if (registerForm) {
      registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = $("#register-name").value;
        const email = $("#register-email").value;
        const password = $("#register-password").value;
        const confirm = $("#register-confirm").value;
        const box = $("#register-message");

        if (password !== confirm) {
          box.className = "form-error";
          box.textContent = "Passwords do not match.";
          box.classList.remove("hidden");
          return;
        }

        const result = auth.register({ name, email, password });
        if (!result.ok) {
          box.className = "form-error";
          box.textContent = result.error;
          box.classList.remove("hidden");
          return;
        }
        window.location.href = "account.html";
      });
    }

    const accountBox = $("#account-panel");
    if (accountBox) {
      const user = auth.getSession();
      if (!user) {
        window.location.href = "login.html";
        return;
      }
      $("#account-name").textContent = user.name;
      $("#account-email").textContent = user.email;
      $("#account-logout")?.addEventListener("click", () => {
        auth.logout();
        window.location.href = "login.html";
      });
    }

    const contactForm = $("#contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const box = $("#contact-message");
        box.className = "form-success";
        box.textContent = "Thanks! Your message has been received.";
        box.classList.remove("hidden");
        contactForm.reset();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.getAttribute("data-page") || "home";
    renderHeader(page);
    renderFooter();
    renderCookie();
    renderHome();
    renderCoursesPage();
    renderBlogPage();
    bindAuthForms();
  });
})();
