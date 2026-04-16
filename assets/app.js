const BOOK_URL =
  "https://book.squareup.com/appointments/qfkyqss0ffsmjr/location/LDTFECRGG58BG/services?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGngwD6sWXMZ79v4iynLIaj1I8D2xRH6jMQPSFuK0hvpPhOVkmhgfZ35Y8aocs_aem_G8npgUZCMyWrqJ4pP-IznA";

/** Booking form → your inbox via https://web3forms.com (free). Create a form, paste the access key here. */
const WEB3FORMS_ACCESS_KEY = "";

const ARTISTS = [
  { name: "Guerrero", style: "Black & Gray Realism", image: "./assets/artists/guerrero.png" },
  { name: "Kelvin", style: "Blackwork", image: "./assets/artists/kelvin.png" },
  { name: "Mia", style: "Fineline-Conceptual", image: "./assets/artists/mias.png" },
  { name: "Icaro", style: "Black & Gray Microrealism", image: "./assets/artists/icaro.png" },
  { name: "Enzo", style: "Color Realism", image: "./assets/artists/enzo.png" },
  { name: "Eddy", style: "Neotraditional", image: "./assets/artists/eddy.png" },
  { name: "Yandy", style: "Portraits", image: "./assets/artists/yandy.png" },
  { name: "Castle", style: "Color Microrealism", image: "./assets/artists/castle.png" }
];

const CELEBS = [
  "Lebron James",
  "Post Malone",
  "Arcángel",
  "Vinicius",
  "Peso Pluma",
  "Lil Uzi",
  "Lonzo Ball",
  "Kai Cenat"
];

function setupMobileMenu() {
  const menu = document.getElementById("mobileMenu");
  const btn = document.getElementById("menuToggle");
  if (!menu || !btn) return;
  let open = false;
  btn.addEventListener("click", () => {
    open = !open;
    menu.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      open = false;
      menu.classList.remove("open");
      document.body.style.overflow = "";
    })
  );
}

function setupHeroSlider() {
  const slides = [...document.querySelectorAll("[data-hero-slide]")];
  const dots = [...document.querySelectorAll("[data-hero-dot]")];
  if (!slides.length || slides.length < 2) return;
  let current = 0;
  let timer = null;

  const setSlide = (idx) => {
    slides.forEach((el, i) => el.classList.toggle("active", i === idx));
    dots.forEach((el, i) => el.classList.toggle("active", i === idx));
    current = idx;
  };

  const next = () => setSlide((current + 1) % slides.length);
  timer = setInterval(next, 5000);

  dots.forEach((dot, i) =>
    dot.addEventListener("click", () => {
      clearInterval(timer);
      setSlide(i);
      timer = setInterval(next, 5000);
    })
  );
}

function setupReveal() {
  const els = [...document.querySelectorAll(".reveal")];
  if (!els.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => observer.observe(el));
}

function setupStickyNavAndCTA() {
  const nav = document.getElementById("siteNav");
  if (!nav) return;
  let last = window.scrollY;

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    const scrollingDown = y > last && y > 80;
    nav.style.transform = scrollingDown ? "translateY(-100%)" : "translateY(0)";
    last = y;
  });
}

function setupCookie() {
  const cookie = document.getElementById("cookie");
  const accept = document.getElementById("cookieAccept");
  const decline = document.getElementById("cookieDecline");
  if (!cookie || !accept || !decline) return;
  const close = () => cookie.classList.add("hidden");
  accept.addEventListener("click", close);
  decline.addEventListener("click", close);
}

function artistGalleryHref(artistName) {
  const q = new URLSearchParams({ artist: artistName });
  return `./gallery.html?${q.toString()}`;
}

/** Match ?artist= in URL to ARTISTS (case-insensitive). */
function artistFromGalleryQuery(params) {
  const raw = params.get("artist");
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  const found = ARTISTS.find((a) => a.name.toLowerCase() === lower);
  return found ? found.name : null;
}

function renderArtists() {
  const grid = document.getElementById("artistsGrid");
  if (!grid) return;

  const render = (list) => {
    grid.innerHTML = list
      .map(
        (artist) => `
        <article class="artist-card reveal" data-style="${artist.style}">
          <div class="artist-thumb">
            <img src="${artist.image}" alt="${artist.name}" draggable="false" />
            <a class="artist-thumb-hit" href="${artistGalleryHref(artist.name)}" aria-label="View ${artist.name} gallery">
              <span class="artist-thumb-shade" aria-hidden="true"></span>
              <span class="artist-thumb-cta">View gallery</span>
            </a>
          </div>
          <h3 class="artist-name"><a href="${artistGalleryHref(artist.name)}">${artist.name}</a></h3>
        </article>
      `
      )
      .join("");
    setupReveal();
  };

  render(ARTISTS);

  const chips = [...document.querySelectorAll("[data-style-filter]")];
  if (!chips.length) return;
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const type = chip.dataset.styleFilter;
      const filtered = type === "all" ? ARTISTS : ARTISTS.filter((a) => a.style === type);
      render(filtered);
    })
  );
}

function renderMarquee() {
  const marquee = document.getElementById("celebsMarquee");
  if (!marquee) return;
  const row = CELEBS.map((name) => `<span>${name} ·</span>`).join("");
  marquee.innerHTML = row + row;
}

function wireBookButtons() {
  document.querySelectorAll("[data-book-link]").forEach((el) => {
    el.setAttribute("href", BOOK_URL);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
}

/** Gallery page: artist chips only (no “All”). Grid stays static until you add real photos. */
function setupGalleryFilters() {
  const filterRow = document.getElementById("galleryFilters");
  if (!filterRow) return;

  const params = new URLSearchParams(window.location.search);
  const defaultArtist = ARTISTS[0].name;
  const matched = artistFromGalleryQuery(params);
  const selected = matched || defaultArtist;

  filterRow.innerHTML = ARTISTS.map((a) => {
    const active = a.name === selected ? " active" : "";
    return `<button type="button" class="filter-chip${active}" data-gallery-filter="${a.name}">${a.name}</button>`;
  }).join("");

  const chips = [...filterRow.querySelectorAll("[data-gallery-filter]")];
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const name = chip.dataset.galleryFilter;
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const url = new URL(window.location.href);
      url.searchParams.set("artist", name);
      history.replaceState({}, "", url);
    })
  );
}

function wireBookingForm() {
  const form = document.getElementById("bookingForm");
  const artist = document.getElementById("artistSelect");
  const statusEl = document.getElementById("bookingFormStatus");
  if (artist) {
    artist.innerHTML =
      '<option value="">Choose an artist...</option>' +
      ARTISTS.map((a) => `<option value="${a.name}">${a.name}</option>`).join("");
  }
  if (!form) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!WEB3FORMS_ACCESS_KEY) {
      if (statusEl) {
        statusEl.textContent =
          "Form email is not configured yet. Add your Web3Forms access key in assets/app.js (see WEB3FORMS_ACCESS_KEY).";
        statusEl.hidden = false;
        statusEl.classList.add("form-status--error");
      } else {
        window.alert(
          "Booking form email is not set up yet. Open assets/app.js and paste your Web3Forms access key into WEB3FORMS_ACCESS_KEY (get a free key at web3forms.com)."
        );
      }
      return;
    }

    const submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    if (statusEl) {
      statusEl.hidden = false;
      statusEl.classList.remove("form-status--error", "form-status--ok");
      statusEl.textContent = "Sending…";
    }

    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());
    payload.access_key = WEB3FORMS_ACCESS_KEY;
    payload.subject = "New booking request — Secret Ink Tattoo Studio";
    payload.from_name = "Secret Ink website";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        if (statusEl) {
          statusEl.textContent = "Thanks — we received your message and will get back to you soon.";
          statusEl.classList.add("form-status--ok");
        }
      } else {
        throw new Error(data.message || "Send failed");
      }
    } catch (err) {
      if (statusEl) {
        statusEl.textContent =
          "Something went wrong sending your message. Please call or DM us instead.";
        statusEl.classList.add("form-status--error");
      } else {
        window.alert("Could not send the form. Please try again or contact us by phone.");
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  setupHeroSlider();
  setupReveal();
  setupStickyNavAndCTA();
  setupCookie();
  renderArtists();
  renderMarquee();
  wireBookButtons();
  wireBookingForm();
  setupGalleryFilters();
});
