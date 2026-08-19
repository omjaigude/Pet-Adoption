/* ============================================================
   PawPal — Controllers (event wiring per view)
   ============================================================ */
const Controllers = {
  faq() {
    document.querySelectorAll(".faq-item").forEach((item) => {
      const q = item.querySelector(".faq-q");
      if (!q) return;
      q.addEventListener("click", () => {
        const a = item.querySelector(".faq-a");
        const isOpen = item.classList.contains("open");
        document.querySelectorAll(".faq-item.open").forEach((o) => {
          o.classList.remove("open");
          o.querySelector(".faq-a").style.maxHeight = "0";
        });
        if (!isOpen) {
          item.classList.add("open");
          a.style.maxHeight = a.scrollHeight + 40 + "px";
        }
      });
    });
  },

  animateCounters() {
    document.querySelectorAll("[data-count]").forEach((el) => {
      const raw = el.dataset.count;
      const num = parseInt(raw.replace(/[^\d]/g, ""));
      const suffix = raw.replace(/[\d,]/g, "");
      let cur = 0;
      const step = Math.max(1, Math.ceil(num / 60));
      const iv = setInterval(() => {
        cur += step;
        if (cur >= num) {
          cur = num;
          clearInterval(iv);
        }
        el.textContent = cur.toLocaleString() + suffix;
      }, 20);
    });
  },

  bindFav(scopeSelector = "#app") {
    document.querySelectorAll("[data-fav]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const on = Store.toggleFavorite(btn.dataset.fav);
        btn.classList.toggle("saved", on);
        btn.innerHTML = App.icon(on ? "heartFill" : "heart", 16);
        App.toast(on ? "Added to favorites" : "Removed from favorites");
      });
    });
  },

  home() {
    this.animateCounters();
    this.bindFav();
    // Star rating widget
    const starRating = document.getElementById("starRating");
    if (starRating) {
      const btns = starRating.querySelectorAll(".star-btn");
      const input = document.getElementById("fbStars");
      const highlight = (val) => {
        btns.forEach((b) => {
          const n = Number(b.dataset.star);
          b.classList.toggle("active", n <= val);
        });
      };
      btns.forEach((b) => {
        b.addEventListener("mouseenter", () => highlight(Number(b.dataset.star)));
        b.addEventListener("mouseleave", () => highlight(Number(input.value)));
        b.addEventListener("click", () => {
          input.value = b.dataset.star;
          highlight(Number(b.dataset.star));
        });
      });
    }
    // Feedback form submission
    const submitFeedbackBtn = document.getElementById("submitFeedbackBtn");
    if (submitFeedbackBtn) {
      submitFeedbackBtn.addEventListener("click", () => {
        const name = document.getElementById("fbName")?.value.trim();
        const role = document.getElementById("fbRole")?.value.trim();
        const message = document.getElementById("fbMessage")?.value.trim();
        const stars = Number(document.getElementById("fbStars")?.value || 0);
        let valid = true;
        const nameField = document.getElementById("fbName")?.closest(".field");
        const msgField = document.getElementById("fbMessage")?.closest(".field");
        if (!name) { nameField?.classList.add("error"); valid = false; } else nameField?.classList.remove("error");
        if (!message) { msgField?.classList.add("error"); valid = false; } else msgField?.classList.remove("error");
        if (!valid) { App.toast("Please fill in name and message", "info"); return; }
        if (stars === 0) { App.toast("Please select a star rating", "info"); return; }
        Store.addFeedback({ name, role, message, stars });
        // Refresh testimonial strip live
        const strip = document.getElementById("liveTestimonials");
        if (strip) {
          const all = Store.feedback().slice(0, 6);
          strip.innerHTML = all.map((t) => {
            const s = t.stars || 5;
            return `<div class="testimonial-card">
              <div class="stars">${'\u2605'.repeat(s)}${'\u2606'.repeat(5-s)}</div>
              <p style="font-size:14.5px;line-height:1.6;color:var(--ink-soft);">&ldquo;${t.message}&rdquo;</p>
              <div style="margin-top:14px;font-weight:700;font-size:14px;">${t.name}</div>
              <div style="font-size:12.5px;color:var(--ink-faint);">${t.role || new Date(t.date).toLocaleDateString('en-IN',{month:'short',year:'numeric'})}</div>
            </div>`;
          }).join('');
        }
        // Show success, clear form
        document.getElementById("feedbackSuccess").style.display = "block";
        document.getElementById("fbName").value = "";
        document.getElementById("fbRole").value = "";
        document.getElementById("fbMessage").value = "";
        document.getElementById("fbStars").value = "0";
        starRating?.querySelectorAll(".star-btn").forEach((b) => b.classList.remove("active"));
        App.toast("Thank you for your feedback! 🐾");
        setTimeout(() => { const s = document.getElementById("feedbackSuccess"); if (s) s.style.display = "none"; }, 5000);
      });
    }
    // Share feedback button scroll
    document.getElementById("shareFeedbackBtn")?.addEventListener("click", (e) => {
      e.preventDefault();
      document.getElementById("feedback-form")?.scrollIntoView({ behavior: "smooth" });
    });
    document.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        App.state.filters.search = chip.dataset.chip;
        App.navigate("browse");
      });
    });
    const searchBtn = document.getElementById("homeSearchBtn");
    if (searchBtn)
      searchBtn.addEventListener("click", () => {
        App.state.filters.search = document.getElementById("homeSearch").value;
        App.navigate("browse");
      });
    const homeSearch = document.getElementById("homeSearch");
    if (homeSearch)
      homeSearch.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          App.state.filters.search = homeSearch.value;
          App.navigate("browse");
        }
      });
    document.querySelectorAll("[data-quickamt]").forEach((b) =>
      b.addEventListener("click", () => {
        document.querySelectorAll("[data-quickamt]").forEach((x) => {
          x.classList.remove("active");
          x.style.background = "var(--sand)";
          x.style.color = "var(--ink)";
          x.style.borderColor = "var(--line)";
        });
        b.classList.add("active");
        b.style.background = "var(--pine)";
        b.style.color = "#fff";
        b.style.borderColor = "var(--pine)";
      }),
    );
    const regen = document.getElementById("aiRegenBtn");
    if (regen)
      regen.addEventListener("click", () => {
        const list = document.getElementById("aiRecList");
        list.style.opacity = "0.3";
        setTimeout(() => {
          const picks = shuffle(Store.pets(), Date.now() % 1000).slice(0, 3);
          list.innerHTML = picks
            .map(
              (p) => `
          <div class="ai-rec-row" data-nav="pet/${p.id}">
            <img src="${p.image}"><div><strong style="font-size:14px;display:block;">${p.name}</strong><span style="font-size:12px;color:var(--ink-faint);">${p.breed}</span></div>
            <span class="match-badge">${85 + Math.floor(Math.random() * 14)}% match</span>
          </div>`,
            )
            .join("");
          list.style.opacity = "1";
          list.querySelectorAll("[data-nav]").forEach((el) =>
            el.addEventListener("click", () => {
              const [route, id] = el.dataset.nav.split("/");
              App.navigate(route, { id });
            }),
          );
        }, 400);
      });
  },

  filteredPets() {
    const f = App.state.filters;
    let list = Store.pets();
    if (f.search) {
      const q = f.search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.breed.toLowerCase().includes(q) ||
          p.species.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          (q === "puppy" && p.ageUnit === "months") ||
          (q === "senior" && p.age >= 5 && p.ageUnit === "years"),
      );
    }
    if (f.species.length)
      list = list.filter((p) => f.species.includes(p.species));
    if (f.size.length) list = list.filter((p) => f.size.includes(p.size));
    if (f.gender.length) list = list.filter((p) => f.gender.includes(p.gender));
    if (f.vax.length) list = list.filter((p) => p.vaccinated);
    if (f.location.length)
      list = list.filter((p) => f.location.includes(p.location));
    list = list.filter((p) =>
      p.ageUnit === "months" ? true : p.age <= f.ageMax,
    );
    if (f.sort === "age-asc")
      list = [...list].sort(
        (a, b) =>
          (a.ageUnit === "months" ? a.age / 12 : a.age) -
          (b.ageUnit === "months" ? b.age / 12 : b.age),
      );
    if (f.sort === "age-desc")
      list = [...list].sort(
        (a, b) =>
          (b.ageUnit === "months" ? b.age / 12 : b.age) -
          (a.ageUnit === "months" ? a.age / 12 : a.age),
      );
    if (f.sort === "name-asc")
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (f.sort === "featured")
      list = [...list].sort(
        (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0),
      );
    return list;
  },

  renderBrowseGrid() {
    const grid = document.getElementById("browseGrid");
    grid.innerHTML = Views.skeletonCards(8);
    setTimeout(() => {
      const list = this.filteredPets();
      document.getElementById("resultCount").textContent =
        `${list.length} results`;
      grid.innerHTML = list.length
        ? list.map((p) => Views.petCard(p)).join("")
        : `
        <div class="empty-state" style="grid-column:1/-1;">
          <div class="icon">${App.icon("search", 26)}</div>
          <h3>No pets match your filters</h3>
          <p>Try adjusting or clearing your filters to see more companions.</p>
        </div>`;
      document.querySelectorAll("#browseGrid [data-nav]").forEach((el) => {
        el.addEventListener("click", () => {
          const [route, id] = el.dataset.nav.split("/");
          App.navigate(route, { id });
        });
      });
      this.bindFav();
      // Browse cards are inserted asynchronously, after App.afterRender()
      // has already set up reveal animations. Observe the newly inserted
      // cards as well; otherwise they retain `.reveal` (opacity: 0) and look
      // like the grid is empty.
      lucideReveal();
    }, 380);
  },

  browse() {
    const f = App.state.filters;
    document.getElementById("browseSearch").value = f.search || "";
    document.querySelectorAll(".opt-pill").forEach((pill) => {
      const group = pill.closest("[data-filter-group]").dataset.filterGroup;
      const val = pill.dataset.val;
      const arr = group === "vax" ? (f.vax.length ? ["yes"] : []) : f[group];
      if (arr && arr.includes(val === "yes" ? "yes" : val))
        pill.classList.add("active");
      pill.addEventListener("click", () => {
        if (group === "vax") {
          f.vax = f.vax.length ? [] : ["yes"];
        } else {
          const idx = f[group].indexOf(val);
          if (idx > -1) f[group].splice(idx, 1);
          else f[group].push(val);
        }
        pill.classList.toggle("active");
        this.renderBrowseGrid();
      });
    });
    document.getElementById("ageRange").addEventListener("input", (e) => {
      f.ageMax = Number(e.target.value);
      document.getElementById("ageMaxLabel").textContent = f.ageMax + " yrs";
      this.renderBrowseGrid();
    });
    document.getElementById("browseSearch").addEventListener("input", (e) => {
      f.search = e.target.value;
      this.renderBrowseGrid();
    });
    document.getElementById("sortSelect").value = f.sort;
    document.getElementById("sortSelect").addEventListener("change", (e) => {
      f.sort = e.target.value;
      this.renderBrowseGrid();
    });
    document.getElementById("clearFiltersBtn").addEventListener("click", () => {
      App.state.filters = {
        species: [],
        size: [],
        gender: [],
        vax: [],
        location: [],
        search: "",
        ageMax: 10,
        sort: "featured",
      };
      App.render();
    });
    const toggleBtn = document.getElementById("filterToggleBtn");
    const panel = document.getElementById("filtersPanel");
    if (toggleBtn)
      toggleBtn.addEventListener("click", () => panel.classList.add("open"));
    const closeBtn = document.getElementById("closeFiltersBtn");
    if (closeBtn) {
      closeBtn.style.display = "flex";
      closeBtn.addEventListener("click", () => panel.classList.remove("open"));
    }
    this.renderBrowseGrid();
  },

  petDetail(id) {
    const p = Store.petById(id);
    if (!p) return;
    document.querySelectorAll("[data-thumb]").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        document
          .querySelectorAll("[data-thumb]")
          .forEach((t) => t.classList.remove("active"));
        thumb.classList.add("active");
        document.getElementById("galleryMainImg").src =
          p.gallery[thumb.dataset.thumb];
      });
    });
    const favBtn = document.getElementById("detailFavBtn");
    if (favBtn)
      favBtn.addEventListener("click", () => {
        const on = Store.toggleFavorite(p.id);
        favBtn.classList.toggle("saved", on);
        favBtn.innerHTML = App.icon(on ? "heartFill" : "heart", 20);
        App.toast(on ? "Added to favorites" : "Removed from favorites");
      });
    this.bindFav();
  },

  apply(id) {
    const p = Store.petById(id);
    if (!p) return;
    const renderStep = () => {
      document.querySelectorAll(".step-node").forEach((n) => {
        const s = Number(n.dataset.step);
        n.classList.toggle("active", s === App.state.applyStep);
        n.classList.toggle("done", s < App.state.applyStep);
      });
      const area = document.getElementById("applyFormArea");
      area.innerHTML =
        Views.applyStepContent(App.state.applyStep, p) +
        `
        <div class="form-nav">
          ${App.state.applyStep > 1 ? `<button class="btn btn-secondary" id="prevStepBtn">${App.icon("chevLeft", 15)} Back</button>` : "<div></div>"}
          <button class="btn btn-primary" id="nextStepBtn">${App.state.applyStep === 4 ? "Submit application" : "Continue"} ${App.state.applyStep < 4 ? App.icon("chevRight", 15) : ""}</button>
        </div>`;
      wireStepEvents();
    };
    const wireStepEvents = () => {
      const prev = document.getElementById("prevStepBtn");
      if (prev)
        prev.addEventListener("click", () => {
          App.state.applyStep--;
          renderStep();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      document.getElementById("nextStepBtn").addEventListener("click", () => {
        if (!validateStep()) return;
        collectStep();
        if (App.state.applyStep === 4) {
          submitApplication();
          return;
        }
        App.state.applyStep++;
        renderStep();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      document.querySelectorAll("[data-hometype]").forEach((c) =>
        c.addEventListener("click", () => {
          document
            .querySelectorAll("[data-hometype]")
            .forEach((x) => x.classList.remove("selected"));
          c.classList.add("selected");
          App.state.applyData.homeType = c.dataset.hometype;
        }),
      );
      const idUp = document.getElementById("idUpload");
      if (idUp)
        idUp.addEventListener("change", () => {
          const name = idUp.files[0]?.name;
          if (name) {
            App.state.applyData.idFile = name;
            document.getElementById("idFileChip").innerHTML =
              `<span class="file-chip">${App.icon("file", 13)} ${name}</span>`;
          }
        });
      const addrUp = document.getElementById("addrUpload");
      if (addrUp)
        addrUp.addEventListener("change", () => {
          const name = addrUp.files[0]?.name;
          if (name) {
            App.state.applyData.addrFile = name;
            document.getElementById("addrFileChip").innerHTML =
              `<span class="file-chip">${App.icon("file", 13)} ${name}</span>`;
          }
        });
    };
    const validateStep = () => {
      let valid = true;
      const check = (fieldId, cond) => {
        const field = document.getElementById(fieldId)?.closest(".field");
        if (!field) return;
        if (!cond) {
          field.classList.add("error");
          valid = false;
        } else field.classList.remove("error");
      };
      if (App.state.applyStep === 1) {
        check(
          "f_name",
          document.getElementById("f_name").value.trim().length > 1,
        );
        check(
          "f_email",
          /\S+@\S+\.\S+/.test(document.getElementById("f_email").value),
        );
        check(
          "f_phone",
          /^\d{10}$/.test(
            document.getElementById("f_phone").value.replace(/\s/g, ""),
          ),
        );
        check("f_age", Number(document.getElementById("f_age").value) >= 18);
        check(
          "f_city",
          document.getElementById("f_city").value.trim().length > 1,
        );
      }
      if (App.state.applyStep === 2) {
        check(
          "f_reason",
          document.getElementById("f_reason").value.trim().length > 4,
        );
        if (!App.state.applyData.homeType) {
          App.toast("Please select a home type", "info");
          valid = false;
        }
      }
      if (App.state.applyStep === 4) {
        if (!document.getElementById("f_agree").checked) {
          App.toast("Please confirm the checkbox to continue", "info");
          valid = false;
        }
      }
      if (!valid) App.toast("Please fix the highlighted fields", "info");
      return valid;
    };
    const collectStep = () => {
      const d = App.state.applyData;
      if (App.state.applyStep === 1) {
        d.name = val("f_name");
        d.email = val("f_email");
        d.phone = val("f_phone");
        d.age = val("f_age");
        d.city = val("f_city");
      }
      if (App.state.applyStep === 2) {
        d.otherPets = val("f_otherpets");
        d.household = val("f_household");
        d.reason = val("f_reason");
      }
    };
    const val = (id) => document.getElementById(id)?.value;
    const submitApplication = () => {
      const d = App.state.applyData;
      const app = Store.addApplication({
        petId: p.id,
        petName: p.name,
        shelterName: p.shelter.name,
        name: d.name,
        email: d.email,
        phone: d.phone,
        city: d.city,
        homeType: d.homeType,
        reason: d.reason,
      });
      showSubmittedModal(app);
    };
    const showSubmittedModal = (app) => {
      const overlay = document.createElement("div");
      overlay.className = "modal-overlay";
      overlay.innerHTML = `
        <div class="modal-card" style="text-align:center;">
          <div class="success-check">${App.icon("check", 30)}</div>
          <h3>Application submitted!</h3>
          <p style="color:var(--ink-soft);margin-top:10px;font-size:14.5px;line-height:1.6;">Your application <strong>${app.id}</strong> for ${p.name} has been sent to ${p.shelter.name}. They'll review it within 2-3 days.</p>
          <div class="review-block" style="text-align:left;margin-top:20px;">
            <div class="review-row"><span>Application ID</span><strong>${app.id}</strong></div>
            <div class="review-row"><span>Status</span><strong class="pill-status pending">Pending</strong></div>
          </div>
          <button class="btn btn-primary btn-block" style="margin-top:20px;" id="modalDashBtn">View my applications</button>
          <button class="btn btn-secondary btn-block" style="margin-top:8px;" id="modalDownloadBtn">${App.icon('file', 15)} Download Application PDF</button>
          <button class="btn btn-ghost btn-block" style="margin-top:6px;" id="modalHomeBtn">Back to home</button>
        </div>`;
      document.body.appendChild(overlay);
      document.getElementById("modalDashBtn").addEventListener("click", () => {
        overlay.remove();
        if (!Store.session())
          Store.setSession({
            id: "u_guest",
            name: d.name || "Guest",
            email: d.email,
            role: "user",
          });
        App.state.dashTab = "applications";
        App.navigate("dashboard");
      });
      document.getElementById("modalDownloadBtn").addEventListener("click", () => {
        App.downloadApplicationPDF(app, p);
      });
      document.getElementById("modalHomeBtn").addEventListener("click", () => {
        overlay.remove();
        App.navigate("home");
      });
    };
    renderStep();
  },

  login() {
    document.getElementById("loginBtn").addEventListener("click", () => {
      const email = document.getElementById("loginEmail").value.trim();
      const pass = document.getElementById("loginPassword").value;
      const emailField = document
        .getElementById("loginEmail")
        .closest(".field");
      const passField = document
        .getElementById("loginPassword")
        .closest(".field");
      emailField.classList.remove("error");
      passField.classList.remove("error");
      if (!/\S+@\S+\.\S+/.test(email)) {
        emailField.classList.add("error");
        return;
      }
      const user = Store.users().find(
        (u) => u.email === email && u.password === pass,
      );
      if (!user) {
        passField.classList.add("error");
        App.toast("Incorrect email or password", "info");
        return;
      }

      const btn = document.getElementById("loginBtn");
      const originalText = btn.textContent;
      btn.disabled = true;
      btn.innerHTML = `<span class="btn-spinner"></span> Logging in...`;

      setTimeout(() => {
        Store.setSession(user);
        App.toast(`Welcome back, ${user.name.split(" ")[0]}!`);
        const pendingRaw = SafeStorage.getItem("pp_pending_route");
        if (pendingRaw) {
          SafeStorage.removeItem("pp_pending_route");
          try {
            const pending = JSON.parse(pendingRaw);
            App.navigate(pending.route, pending.params || {});
            return;
          } catch (e) {}
        }
        App.state.dashTab = "overview";
        App.navigate("dashboard");
      }, 650);
    });
  },

  signup() {
    document.getElementById("signupBtn").addEventListener("click", () => {
      const name = document.getElementById("suName").value.trim();
      const email = document.getElementById("suEmail").value.trim();
      const pass = document.getElementById("suPassword").value;
      let valid = true;
      const setErr = (id, cond) => {
        const f = document.getElementById(id).closest(".field");
        f.classList.toggle("error", !cond);
        if (!cond) valid = false;
      };
      setErr("suName", name.length > 1);
      setErr("suEmail", /\S+@\S+\.\S+/.test(email));
      setErr("suPassword", pass.length >= 6);
      if (!valid) return;
      const users = Store.users();
      if (users.some((u) => u.email === email)) {
        App.toast("An account with this email already exists", "info");
        return;
      }
      const newUser = {
        id: "u_" + Date.now(),
        name,
        email,
        password: pass,
        role: "user",
      };
      users.push(newUser);
      Store.saveUsers(users);

      const btn = document.getElementById("signupBtn");
      btn.disabled = true;
      btn.innerHTML = `<span class="btn-spinner"></span> Creating account...`;
      setTimeout(() => {
        Store.setSession(newUser);
        App.toast("Account created! Welcome to PawPal 🐾");
        const pendingRaw = SafeStorage.getItem("pp_pending_route");
        if (pendingRaw) {
          SafeStorage.removeItem("pp_pending_route");
          try {
            const pending = JSON.parse(pendingRaw);
            App.navigate(pending.route, pending.params || {});
            return;
          } catch (e) {}
        }
        App.navigate("dashboard");
      }, 650);
    });
  },

  donate() {
    document.querySelectorAll("[data-amt]").forEach((b) =>
      b.addEventListener("click", () => {
        document.querySelectorAll("[data-amt]").forEach((x) => {
          x.classList.remove("active");
          x.style.background = "var(--sand)";
          x.style.color = "var(--ink)";
          x.style.borderColor = "var(--line)";
        });
        b.classList.add("active");
        b.style.background = "var(--pine)";
        b.style.color = "#fff";
        b.style.borderColor = "var(--pine)";
        document.getElementById("customAmt").value = "";
      }),
    );
    document.getElementById("donateBtn").addEventListener("click", () => {
      const active = document.querySelector("[data-amt].active");
      const custom = document.getElementById("customAmt").value;
      const amount = custom
        ? Number(custom)
        : Number(active?.dataset.amt || 500);
      const name = document.getElementById("donorName").value.trim();
      const email = document.getElementById("donorEmail").value.trim();
      if (!name || !/\S+@\S+\.\S+/.test(email) || !amount) {
        App.toast("Please fill in valid donor details", "info");
        return;
      }
      this.openPaymentModal(amount, (success) => {
        if (success) {
          const donations = Store.donations();
          donations.unshift({
            name,
            email,
            amount,
            date: new Date().toISOString(),
          });
          Store.saveDonations(donations);
          App.toast(`Thank you for donating ₹${amount}! 🐾`);
        }
      });
    });
  },

  openPaymentModal(amount, onDone) {
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = `
      <div class="modal-card">
        <h3 style="margin-bottom:18px;">Secure payment</h3>
        <div class="card-visual">
          <div style="display:flex;justify-content:space-between;align-items:center;">${App.icon("card", 22)}<span style="font-size:12px;opacity:.85;">MOCK PAY</span></div>
          <div class="card-num" id="cardNumPreview">•••• •••• •••• ••••</div>
          <div style="display:flex;justify-content:space-between;font-size:12px;opacity:.9;"><span id="cardNamePreview">YOUR NAME</span><span id="cardExpPreview">MM/YY</span></div>
        </div>
        <div class="field"><label>Card number</label><input id="payCardNum" placeholder="4242 4242 4242 4242" maxlength="19"></div>
        <div class="two-field">
          <div class="field"><label>Expiry</label><input id="payExp" placeholder="MM/YY" maxlength="5"></div>
          <div class="field"><label>CVV</label><input id="payCvv" placeholder="123" maxlength="3"></div>
        </div>
        <div class="field"><label>Name on card</label><input id="payName" placeholder="Full name"></div>
        <button class="btn btn-primary btn-block" id="payNowBtn">Pay ₹${amount}</button>
        <button class="btn btn-ghost btn-block" id="payCancelBtn" style="margin-top:6px;">Cancel</button>
        <p style="text-align:center;font-size:11.5px;color:var(--ink-faint);margin-top:10px;">This is a simulated payment — no real transaction occurs.</p>
      </div>`;
    document.body.appendChild(overlay);
    const numInput = document.getElementById("payCardNum");
    numInput.addEventListener("input", () => {
      let v = numInput.value
        .replace(/\D/g, "")
        .slice(0, 16)
        .replace(/(.{4})/g, "$1 ")
        .trim();
      numInput.value = v;
      document.getElementById("cardNumPreview").textContent =
        (v || "").padEnd(19, "•").slice(0, 19) || "•••• •••• •••• ••••";
    });
    document
      .getElementById("payName")
      .addEventListener(
        "input",
        (e) =>
          (document.getElementById("cardNamePreview").textContent =
            e.target.value.toUpperCase() || "YOUR NAME"),
      );
    document.getElementById("payExp").addEventListener("input", (e) => {
      let v = e.target.value.replace(/\D/g, "").slice(0, 4);
      if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
      e.target.value = v;
      document.getElementById("cardExpPreview").textContent = v || "MM/YY";
    });
    document.getElementById("payCancelBtn").addEventListener("click", () => {
      overlay.remove();
    });
    document.getElementById("payNowBtn").addEventListener("click", () => {
      const num = numInput.value.replace(/\s/g, "");
      const exp = document.getElementById("payExp").value;
      const cvv = document.getElementById("payCvv").value;
      const name = document.getElementById("payName").value.trim();
      if (num.length < 16 || exp.length < 5 || cvv.length < 3 || !name) {
        App.toast("Please fill in all payment details", "info");
        return;
      }
      const btn = document.getElementById("payNowBtn");
      btn.textContent = "Processing...";
      btn.disabled = true;
      setTimeout(() => {
        overlay.querySelector(".modal-card").innerHTML = `
          <div style="text-align:center;">
            <div class="success-check">${App.icon("check", 30)}</div>
            <h3>Payment successful!</h3>
            <p style="color:var(--ink-soft);margin-top:10px;font-size:14.5px;">₹${amount} processed successfully. A receipt has been sent to your email.</p>
            <button class="btn btn-primary btn-block" style="margin-top:20px;" id="payCloseBtn">Done</button>
          </div>`;
        document.getElementById("payCloseBtn").addEventListener("click", () => {
          overlay.remove();
        });
        onDone(true);
      }, 1400);
    });
  },

  contact() {
    document.getElementById("contactBtn").addEventListener("click", () => {
      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const msg = document.getElementById("contactMsg").value.trim();
      if (!name || !/\S+@\S+\.\S+/.test(email) || !msg) {
        App.toast("Please fill in all fields", "info");
        return;
      }
      App.toast("Message sent! We'll get back to you soon.");
      document.getElementById("contactName").value = "";
      document.getElementById("contactEmail").value = "";
      document.getElementById("contactMsg").value = "";
    });
  },

  dashboard() {
    document.querySelectorAll("[data-dashtab]").forEach((el) => {
      el.addEventListener("click", () => {
        App.state.dashTab = el.dataset.dashtab;
        App.render();
      });
    });
    const logout = document.getElementById("dashLogoutBtn");
    if (logout)
      logout.addEventListener("click", () => {
        Store.setSession(null);
        App.toast("Logged out");
        App.navigate("home");
      });
    document.querySelectorAll("[data-approve]").forEach((b) =>
      b.addEventListener("click", () => {
        const appId = b.dataset.approve;
        const application = Store.applications().find((a) => a.id === appId);
        Store.updateApplicationStatus(appId, "Approved");
        if (application) {
          Store.addNotification({
            userEmail: application.email,
            petName: application.petName,
            status: "Approved",
            applicationId: appId,
          });
        }
        App.toast("Application approved ✓");
        App.render();
      }),
    );
    document.querySelectorAll("[data-reject]").forEach((b) =>
      b.addEventListener("click", () => {
        const appId = b.dataset.reject;
        const application = Store.applications().find((a) => a.id === appId);
        Store.updateApplicationStatus(appId, "Rejected");
        if (application) {
          Store.addNotification({
            userEmail: application.email,
            petName: application.petName,
            status: "Rejected",
            applicationId: appId,
          });
        }
        App.toast("Application rejected", "info");
        App.render();
      }),
    );
    // Dismiss notification banner
    const dismissBtn = document.getElementById("dismissNotifBtn");
    if (dismissBtn) {
      dismissBtn.addEventListener("click", () => {
        const banner = dismissBtn.closest(".notif-banner");
        if (banner) { banner.style.opacity = "0"; setTimeout(() => banner.remove(), 300); }
      });
    }
    // PDF download from applications table
    document.querySelectorAll("[data-dlapp]").forEach((b) =>
      b.addEventListener("click", () => {
        const app = Store.applications().find((a) => a.id === b.dataset.dlapp);
        const pet = app ? Store.petById(app.petId) : null;
        if (app) App.downloadApplicationPDF(app, pet);
      })
    );
    // Admin: delete feedback
    document.querySelectorAll("[data-delfb]").forEach((b) =>
      b.addEventListener("click", () => {
        Store.deleteFeedback(b.dataset.delfb);
        App.toast("Feedback deleted");
        App.render();
      })
    );

    // ---- Website Editor (admin) ----
    const saveBtn = document.getElementById("saveSiteSettingsBtn");
    if (saveBtn)
      saveBtn.addEventListener("click", () => {
        const updated = {
          siteName: val("cfgSiteName") || "PawPal",
          heroTitle: val("cfgHeroTitle"),
          heroSubtitle: val("cfgHeroSubtitle"),
          statPetsAdopted: val("cfgStatPets"),
          statHappyFamilies: val("cfgStatFamilies"),
          aboutText: val("cfgAboutText"),
          footerTagline: val("cfgFooterTagline"),
          contactEmail: val("cfgContactEmail"),
          contactPhone: val("cfgContactPhone"),
        };
        Store.saveSettings(updated);
        App.toast("Website content updated ✓");
        App.syncSiteBranding();
        App.render();
      });
    const resetBtn = document.getElementById("resetSiteSettingsBtn");
    if (resetBtn)
      resetBtn.addEventListener("click", () => {
        SafeStorage.removeItem("pp_settings");
        Store.init();
        App.toast("Reset to default content");
        App.syncSiteBranding();
        App.render();
      });

    // ---- Category management (admin) ----
    const addCatBtn = document.getElementById("addCategoryBtn");
    if (addCatBtn)
      addCatBtn.addEventListener("click", () => {
        const input = document.getElementById("newCategoryInput");
        const name = input.value.trim();
        if (!name) {
          App.toast("Enter a category name", "info");
          return;
        }
        Store.addCategory(name);
        App.toast(`Category "${name}" added`);
        App.render();
      });

    // ---- Pet CRUD (admin + shelter) ----
    const addPetBtn = document.getElementById("addPetBtn");
    if (addPetBtn)
      addPetBtn.addEventListener("click", () =>
        this.openPetForm(null, addPetBtn.dataset.shelterid),
      );
    document
      .querySelectorAll("[data-editpet]")
      .forEach((b) =>
        b.addEventListener("click", () =>
          this.openPetForm(Store.petById(b.dataset.editpet)),
        ),
      );
    document.querySelectorAll("[data-deletepet]").forEach((b) =>
      b.addEventListener("click", () => {
        if (confirm("Remove this pet listing? This cannot be undone.")) {
          Store.deletePet(b.dataset.deletepet);
          App.toast("Pet listing removed");
          App.render();
        }
      }),
    );

    this.bindFav();
  },

  openPetForm(pet, shelterId) {
    document.body.insertAdjacentHTML(
      "beforeend",
      Views.petFormModal(pet, shelterId),
    );
    const overlay = document.getElementById("petFormOverlay");
    const close = () => overlay.remove();
    document.getElementById("cancelPetBtn").addEventListener("click", close);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });
    document.getElementById("savePetBtn").addEventListener("click", () => {
      const name = val("pf_name").trim();
      if (!name) {
        App.toast("Please enter a pet name", "info");
        return;
      }
      const shelterObj = SHELTERS.find((s) => s.id === val("pf_shelter"));
      const data = {
        name,
        species: val("pf_species"),
        breed: val("pf_breed") || "Mixed breed",
        gender: val("pf_gender"),
        age: Number(val("pf_age")) || 1,
        ageUnit: val("pf_ageunit"),
        size: val("pf_size"),
        adoptionFee: Number(val("pf_fee")) || 0,
        image:
          val("pf_image") || IMG("photo-1601979031925-424e53b6caaa", 700, 700),
        gallery: [
          val("pf_image") || IMG("photo-1601979031925-424e53b6caaa", 900, 900),
        ],
        personality: val("pf_traits")
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        description:
          val("pf_desc") || "A wonderful companion looking for a loving home.",
        vaccinated: document.getElementById("pf_vax").checked,
        neutered: document.getElementById("pf_neutered").checked,
        shelter: shelterObj,
        location: shelterObj?.city,
        compatibility: pet?.compatibility || {
          kids: true,
          dogs: true,
          cats: true,
          apartment: true,
        },
        medical: pet?.medical || [
          {
            date: "Rescued",
            title: "Found & sheltered",
            note: "Rescued and given a full health check-up.",
          },
        ],
        featured: pet?.featured || false,
      };
      if (pet) {
        Store.updatePet(pet.id, data);
        App.toast(`${name} updated`);
      } else {
        Store.addPet(data);
        App.toast(`${name} added to listings 🐾`);
      }
      close();
      App.render();
    });
  },
};

function val(id) {
  return document.getElementById(id)?.value;
}
