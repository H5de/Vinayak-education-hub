/* App-first home screen, loaded only in the packaged Android copy of index.html. */
(() => {
  const isCapacitor = !!(window.Capacitor && (window.Capacitor.isNativePlatform?.() || window.Capacitor.getPlatform?.() === "android"));
  if (!isCapacitor) return;
  const originalLinks = [...document.querySelectorAll("a[href]")];
  const findHref = (words, fallback) => {
    const match = originalLinks.find(a => words.some(w => (a.innerText || a.getAttribute("aria-label") || "").toLowerCase().includes(w)));
    return match?.getAttribute("href") || fallback;
  };
  const links = {
    home: "index.html",
    courses: findHref(["courses", "course"], "#courses"),
    results: findHref(["check result", "results", "result"], "result.html"),
    teachers: findHref(["teaching staff", "teachers", "faculty"], "#teaching-staff"),
    contact: findHref(["contact", "whatsapp", "enquire"], "#contact"),
    login: findHref(["login", "sign in"], "login.html"),
    about: findHref(["about"], "#about")
  };
  const logo = originalLinks.map(a => a.querySelector("img")).find(img => img && /logo/i.test(img.alt || ""))?.getAttribute("src") || "logo.webp";
  document.body.classList.add("veha-app");
  const root = document.createElement("div");
  root.id = "veha-app-root";
  const tile = (href, icon, title, sub) => '<a class="veha-tile" href="' + href + '"><span class="veha-tile-icon">' + icon + '</span><strong>' + title + '</strong><span>' + sub + '</span></a>';
  root.innerHTML = `
    <header class="veha-top">
      <img class="veha-logo" src="${logo}" alt="SHREE logo" onerror="this.style.display='none'">
      <div class="veha-brand">VINAYAK EDUCATIONAL HUB<small>Learn · Grow · Succeed</small></div>
      <a class="veha-login" href="${links.login}">Login ↗</a>
    </header>
    <main class="veha-content">
      <section class="veha-welcome">
        <div class="veha-eyebrow">Welcome to VEH</div>
        <h1>Your learning, all in one place.</h1>
        <p>Explore courses, meet your teachers, check results and access your student or staff account.</p>
      </section>
      <h2 class="veha-section-title">Quick access</h2>
      <section class="veha-grid">
        ${tile(links.courses,"▤","Explore Courses","Find your learning path")}
        ${tile(links.teachers,"♙","Teaching Staff","Meet your teachers")}
        ${tile(links.results,"✓","Check Results","View examination results")}
        ${tile(links.about,"ⓘ","About Classes","Know more about us")}
        ${tile(links.contact,"↗","Contact & Enquiry","Get in touch with us")}
        ${tile(links.login,"⌂","Student / Staff Login","Open your secure portal")}
      </section>
    </main>
    <nav class="veha-bottom" aria-label="Main navigation">
      <a class="active" href="index.html"><b>⌂</b>Home</a>
      <a href="${links.courses}"><b>▤</b>Courses</a>
      <a href="${links.results}"><b>✓</b>Results</a>
      <a href="${links.login}"><b>♙</b>Account</a>
    </nav>`;
  document.body.insertBefore(root, document.body.firstChild);
})();