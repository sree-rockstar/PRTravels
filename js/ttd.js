(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("ttd-nav");
  const form = document.getElementById("ttd-enquiry-form");
  const statusEl = document.getElementById("ttd-form-status");
  const tripType = document.getElementById("ttd-trip-type");
  const returnWrap = document.getElementById("ttd-return-wrap");
  const returnDate = document.getElementById("ttd-return-date");
  const travelDate = document.getElementById("ttd-travel-date");
  const packageField = document.getElementById("ttd-package");

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  if (travelDate) {
    const today = new Date();
    const iso = today.toISOString().slice(0, 10);
    travelDate.min = iso;
    if (returnDate) returnDate.min = iso;
  }

  const syncReturnVisibility = () => {
    if (!tripType || !returnWrap || !returnDate) return;
    const isRound = tripType.value === "round-trip";
    returnWrap.hidden = !isRound;
    returnDate.required = isRound;
    if (!isRound) {
      returnDate.value = "";
      returnDate.classList.remove("is-invalid");
    }
  };

  if (tripType) {
    tripType.addEventListener("change", syncReturnVisibility);
    syncReturnVisibility();
  }

  document.querySelectorAll("[data-package-select]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-package-select");
      if (packageField && value) {
        packageField.value = value;
        packageField.classList.remove("is-invalid");
      }
      const enquiry = document.getElementById("enquiry");
      if (enquiry) enquiry.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const setInvalid = (el, invalid) => {
    if (!el) return;
    el.classList.toggle("is-invalid", Boolean(invalid));
  };

  const isPhoneValid = (value) => {
    const cleaned = value.replace(/[\s()-]/g, "");
    return /^\+?[0-9]{10,15}$/.test(cleaned);
  };

  if (form) form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!statusEl) return;

    const name = form.querySelector("#ttd-name");
    const phone = form.querySelector("#ttd-phone");
    const pickup = form.querySelector("#ttd-pickup");
    const passengers = form.querySelector("#ttd-passengers");
    const consent = form.querySelector("#ttd-consent");
    const submitBtn = form.querySelector('button[type="submit"]');

    let valid = true;

    if (!name || !name.value.trim()) {
      setInvalid(name, true);
      valid = false;
    } else {
      setInvalid(name, false);
    }

    if (!phone || !isPhoneValid(phone.value.trim())) {
      setInvalid(phone, true);
      valid = false;
    } else {
      setInvalid(phone, false);
    }

    if (!pickup || !pickup.value.trim()) {
      setInvalid(pickup, true);
      valid = false;
    } else {
      setInvalid(pickup, false);
    }

    if (!travelDate || !travelDate.value) {
      setInvalid(travelDate, true);
      valid = false;
    } else {
      const chosen = new Date(`${travelDate.value}T00:00:00`);
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      if (Number.isNaN(chosen.getTime()) || chosen < start) {
        setInvalid(travelDate, true);
        valid = false;
      } else {
        setInvalid(travelDate, false);
      }
    }

    if (!packageField || !packageField.value) {
      setInvalid(packageField, true);
      valid = false;
    } else {
      setInvalid(packageField, false);
    }

    const passengerCount = passengers ? Number(passengers.value) : 0;
    if (![3, 4, 5].includes(passengerCount)) {
      setInvalid(passengers, true);
      valid = false;
    } else {
      setInvalid(passengers, false);
    }

    if (tripType && tripType.value === "round-trip") {
      if (!returnDate || !returnDate.value) {
        setInvalid(returnDate, true);
        valid = false;
      } else if (travelDate && returnDate.value < travelDate.value) {
        setInvalid(returnDate, true);
        valid = false;
      } else {
        setInvalid(returnDate, false);
      }
    }

    if (!consent || !consent.checked) {
      setInvalid(consent, true);
      valid = false;
    } else {
      setInvalid(consent, false);
    }

    if (!valid) {
      statusEl.className = "form-status is-visible is-error";
      statusEl.textContent = "Please complete the required fields correctly.";
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    statusEl.className = "form-status is-visible";
    statusEl.textContent = "Sending your enquiry…";

    try {
      const response = await fetch("../mail.php", {
        method: "POST",
        body: new FormData(form),
      });
      if (!response.ok) throw new Error("Request failed");

      statusEl.className = "form-status is-visible is-success";
      statusEl.textContent = "Enquiry sent. Our team will contact you shortly.";
      form.reset();
      syncReturnVisibility();
    } catch (error) {
      statusEl.className = "form-status is-visible is-error";
      statusEl.textContent = "Could not send right now. Please call or WhatsApp us.";
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      window.setTimeout(() => {
        statusEl.className = "form-status";
        statusEl.textContent = "";
      }, 7000);
    }
  });

  /* Travel fleet orbit — BYD, Nexon, Windsor (homepage hero spin) */
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const compactQuery = window.matchMedia("(max-width: 760px)");
  let reduceMotion = reduceMotionQuery.matches;
  const orbitRoot = document.querySelector("[data-hero-orbit]");

  if (orbitRoot) {
    const stage = orbitRoot.querySelector("[data-orbit-stage]");
    const track = orbitRoot.querySelector("[data-orbit-track]");
    const cards = [...orbitRoot.querySelectorAll("[data-orbit-card]")];
    const labelEl = orbitRoot.querySelector("[data-orbit-label]");
    const subEl = orbitRoot.querySelector("[data-orbit-sub]");
    const dotsWrap = orbitRoot.querySelector("[data-orbit-dots]");
    const prevBtn = orbitRoot.querySelector("[data-orbit-prev]");
    const nextBtn = orbitRoot.querySelector("[data-orbit-next]");
    const total = cards.length;
    const step = 360 / total;
    const orbitRadius = () => (compactQuery.matches ? 145 : 210);

    let angle = 0;
    let target = 0;
    let auto = !reduceMotion;
    let dragging = false;
    let lastX = 0;
    let velocity = 0;
    let pauseTimer = null;
    let active = 0;
    let pointerId = null;

    const placeCards = () => {
      const radius = orbitRadius();
      cards.forEach((card, i) => {
        card.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
      });
    };
    placeCards();
    if (typeof compactQuery.addEventListener === "function") {
      compactQuery.addEventListener("change", placeCards);
    } else if (typeof compactQuery.addListener === "function") {
      compactQuery.addListener(placeCards);
    }

    if (dotsWrap) {
      dotsWrap.innerHTML = cards
        .map((_, i) => `<button type="button" aria-label="Show vehicle ${i + 1}"></button>`)
        .join("");
      [...dotsWrap.children].forEach((dot, i) => {
        dot.addEventListener("click", () => {
          target = -i * step;
          bumpPause();
        });
      });
    }

    const syncActive = (forceIdx) => {
      const idx =
        typeof forceIdx === "number"
          ? ((forceIdx % total) + total) % total
          : (((Math.round(-angle / step) % total) + total) % total);
      active = idx;
      cards.forEach((card, i) => card.classList.toggle("is-active", i === active));
      if (dotsWrap) {
        [...dotsWrap.children].forEach((dot, i) => dot.classList.toggle("is-active", i === active));
      }
      const card = cards[active];
      if (card && labelEl && subEl) {
        labelEl.textContent = card.dataset.label || "";
        subEl.textContent = card.dataset.subEn || "";
      }
    };

    const bumpPause = (ms = 2800) => {
      auto = false;
      window.clearTimeout(pauseTimer);
      if (!reduceMotion) {
        pauseTimer = window.setTimeout(() => {
          auto = true;
        }, ms);
      }
      syncActive();
    };

    const tick = () => {
      reduceMotion = reduceMotionQuery.matches;
      if (auto && !dragging && !reduceMotion) {
        target -= compactQuery.matches ? 0.38 : 0.28;
      }
      if (!dragging) {
        target += velocity;
        velocity *= 0.94;
        if (Math.abs(velocity) < 0.01) velocity = 0;
      }
      angle += (target - angle) * 0.12;
      if (track) track.style.transform = `rotateY(${angle}deg)`;
      const nextIdx = (((Math.round(-angle / step) % total) + total) % total);
      if (nextIdx !== active) syncActive(nextIdx);
      requestAnimationFrame(tick);
    };

    const onDown = (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      dragging = true;
      pointerId = event.pointerId;
      lastX = event.clientX;
      velocity = 0;
      stage?.classList.add("is-dragging");
      auto = false;
      window.clearTimeout(pauseTimer);
      try {
        stage?.setPointerCapture(event.pointerId);
      } catch (error) {
        /* ignore */
      }
      event.preventDefault();
    };

    const onMove = (event) => {
      if (!dragging) return;
      if (pointerId != null && event.pointerId !== pointerId) return;
      const dx = event.clientX - lastX;
      lastX = event.clientX;
      target += dx * (compactQuery.matches ? 0.48 : 0.35);
      velocity = dx * 0.12;
    };

    const onUp = (event) => {
      if (!dragging) return;
      if (event && pointerId != null && event.pointerId !== pointerId) return;
      dragging = false;
      pointerId = null;
      stage?.classList.remove("is-dragging");
      const snap = Math.round(-target / step);
      target = -snap * step;
      bumpPause();
    };

    stage?.addEventListener("pointerdown", onDown, { passive: false });
    stage?.addEventListener("pointermove", onMove);
    stage?.addEventListener("pointerup", onUp);
    stage?.addEventListener("pointercancel", onUp);

    prevBtn?.addEventListener("click", () => {
      target += step;
      bumpPause();
    });
    nextBtn?.addEventListener("click", () => {
      target -= step;
      bumpPause();
    });

    syncActive();
    requestAnimationFrame(tick);
  }
})();
