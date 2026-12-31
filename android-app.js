/* Android-only app shell. Original website source files are not edited by this script. */
(() => {
  const native = !!(window.Capacitor && (window.Capacitor.isNativePlatform?.() || window.Capacitor.getPlatform?.() === "android"));
  if (!native) return;

  const originalLinks = [...document.querySelectorAll("a[href]")];
  const norm = s => (s || "").trim().toLowerCase();
  const findHref = (words, fallback) => {
    const match = originalLinks.find(a => words.some(w => norm(a.innerText || a.getAttribute("aria-label")).includes(w)));
    return match?.getAttribute("href") || fallback;
  };
  const links = {
    home: "index.html",
    courses: findHref(["courses", "course"], "#courses"),
    results: findHref(["check result", "results", "result"], "#results"),
    teachers: findHref(["teaching staff", "teachers", "faculty"], "#teaching-staff"),
    contact: findHref(["contact", "whatsapp", "enquire"], "#contact"),
    login: findHref(["login", "sign in"], "#login"),
    about: findHref(["about"], "#about")
  };
  const logo = document.querySelector('img[alt*="logo" i]')?.getAttribute("src")
    || document.querySelector('header img, nav img')?.getAttribute("src")
    || "logo.webp";

  document.body.classList.add("veha-app");
  const root = document.createElement("div");
  root.id = "veha-app-root";
  const tile = (href, icon, title, sub) => '<a class="veha-tile" href="' + href + '" data-veha-route="' + href + '"><span class="veha-tile-icon">' + icon + '</span><strong>' + title + '</strong><span>' + sub + '</span></a>';
  root.innerHTML = `
    <header class="veha-top">
      <img class="veha-logo" src="${logo}" alt="SHREE logo" onerror="this.style.display='none'">
      <div class="veha-brand">VINAYAK EDUCATIONAL HUB<small>Learn · Grow · Succeed</small></div>
      <a class="veha-login" href="${links.login}" data-veha-route="${links.login}">Login ↗</a>
    </header>
    <main class="veha-content" id="veha-page">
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
        ${tile(links.login,"♙","Student / Staff Login","Open your secure portal")}
      </section>
    </main>
    <nav class="veha-bottom" aria-label="Main navigation">
      <a class="active" href="index.html" data-veha-home><b>⌂</b>Home</a>
      <a href="${links.courses}" data-veha-route="${links.courses}"><b>▤</b>Courses</a>
      <a href="${links.results}" data-veha-route="${links.results}"><b>✓</b>Results</a>
      <a href="${links.login}" data-veha-route="${links.login}"><b>♙</b>Account</a>
    </nav>`;
  document.body.insertBefore(root, document.body.firstChild);

  const page = root.querySelector("#veha-page");
  const homeMarkup = page.innerHTML;
  const sectionTitles = {
    courses: ["courses", "course"],
    results: ["results", "result", "check result"],
    teachers: ["teaching staff", "teachers", "faculty"],
    contact: ["contact", "enquiry", "whatsapp"],
    about: ["about"]
  };

  function findTarget(href, label) {
    let target = null;
    if (href && href.startsWith("#")) {
      try { target = document.getElementById(decodeURIComponent(href.slice(1))); } catch (_) {}
    }
    if (target && target !== root && !root.contains(target)) return target;
    const terms = sectionTitles[label] || [label];
    const candidates = [...document.querySelectorAll("section, article, main, [id], [class]")].filter(el =>
      !root.contains(el) && el.id !== "veha-app-root" &&
      terms.some(term => norm(el.id).includes(term.replace(/\s/g,"")) ||
        norm(el.className?.baseVal || el.className).includes(term.replace(/\s/g,"")) ||
        norm(el.querySelector("h1,h2,h3,h4")?.textContent).includes(term))
    );
    return candidates.sort((a,b) => (a.querySelectorAll("*").length - b.querySelectorAll("*").length))[0] || null;
  }

  function showSection(label, href) {
    const target = findTarget(href, label);
    const title = ({courses:"Courses",results:"Results",teachers:"Teaching Staff",contact:"Contact & Enquiry",about:"About Classes",login:"Login"})[label] || label;
    const back = '<button type="button" class="veha-back" data-veha-back>‹ Home</button>';
    if (target) {
      page.innerHTML = back + '<section class="veha-native-section"><h1>' + title + '</h1><div id="veha-section-content"></div></section>';
      const host = page.querySelector("#veha-section-content");
      host.appendChild(target);
      target.style.display = "";
      target.style.visibility = "visible";
      target.style.maxWidth = "100%";
      target.style.width = "100%";
      target.querySelectorAll("a,button,input,select,textarea").forEach(el => { el.style.maxWidth = "100%"; });
    } else if (label === "login") {
      // Prefer the site's actual login route if it is a real page; don't fabricate an authentication form.
      if (href && !href.startsWith("#") && !href.toLowerCase().startsWith("javascript:")) {
        window.location.href = href;
        return;
      }
      page.innerHTML = back + '<section class="veha-native-section"><h1>Secure account login</h1><p>Choose Student, Teaching Staff, or Admin using the existing login page.</p><button class="veha-primary" type="button" data-veha-open-original-login>Open existing login</button></section>';
    } else {
      page.innerHTML = back + '<section class="veha-native-section"><h1>' + title + '</h1><p>This section could not be located in the packaged page. The original website remains unchanged; the route needs to be matched to its existing section before this screen can display content.</p><button class="veha-primary" type="button" data-veha-home>Return Home</button></section>';
    }
    root.querySelectorAll(".veha-bottom a").forEach(a => a.classList.toggle("active", norm(a.textContent).includes(label)));
    root.querySelector(".veha-content")?.scrollTo?.(0,0);
    window.scrollTo(0,0);
  }

  root.addEventListener("click", event => {
    const back = event.target.closest("[data-veha-back]");
    if (back) { page.innerHTML = homeMarkup; root.querySelectorAll(".veha-bottom a").forEach((a,i)=>a.classList.toggle("active",i===0)); return; }
    const home = event.target.closest("[data-veha-home]");
    if (home) { event.preventDefault(); page.innerHTML = homeMarkup; root.querySelectorAll(".veha-bottom a").forEach((a,i)=>a.classList.toggle("active",i===0)); window.scrollTo(0,0); return; }
    const originalLogin = event.target.closest("[data-veha-open-original-login]");
    if (originalLogin) {
      const loginLink = originalLinks.find(a => /login|sign in/i.test(a.innerText || ""));
      if (loginLink?.href) window.location.href = loginLink.href;
      else showSection("login", links.login);
      return;
    }
    const link = event.target.closest("[data-veha-route]");
    if (!link) return;
    event.preventDefault();
    const href = link.getAttribute("data-veha-route") || "";
    const text = norm(link.innerText);
    let label = text.includes("course") ? "courses" : text.includes("result") ? "results" :
      text.includes("teacher") ? "teachers" : text.includes("about") ? "about" :
      text.includes("contact") || text.includes("enquiry") ? "contact" :
      text.includes("login") || text.includes("account") || text.includes("sign in") ? "login" : "";
    if (!label) {
      if (/course/i.test(href)) label = "courses";
      else if (/result/i.test(href)) label = "results";
      else if (/staff|teacher|faculty/i.test(href)) label = "teachers";
      else if (/contact|enquir/i.test(href)) label = "contact";
      else if (/about/i.test(href)) label = "about";
      else if (/login|auth/i.test(href)) label = "login";
    }
    if (href.startsWith("#") || !href || href === "index.html") showSection(label || "home", href);
    else window.location.href = href;
  });
})();