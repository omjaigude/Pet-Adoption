/* ============================================================
   PawPal — View Templates
   ============================================================ */
const Views = {
  miniMap(pinCount = 5, height = 170) {
    return `
    <div class="map-live" style="height:${height}px;">
      <iframe
        title="Nearby shelters in Lower Parel, Mumbai"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14343.302285119114!2d72.82861645!3d18.99833925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce8d6c485c87%3A0xffced4821d2d1ec0!2sLower%20Parel%2C%20Mumbai%2C%20Maharashtra!5e1!3m2!1sen!2sin!4v1786947355210!5m2!1sen!2sin"
        loading="lazy"
        allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin"></iframe>
    </div>`;

    const pins = Array.from({ length: pinCount })
      .map((_, i) => {
        const top = 14 + ((i * 23) % 68);
        const left = 12 + ((i * 31) % 72);
        return `<div class="map-pin" style="top:${top}%;left:${left}%;"></div>`;
      })
      .join("");
    return `
    <div class="map-fake" style="height:${height}px;">
      <div class="map-road h" style="top:30%;"></div>
      <div class="map-road h" style="top:68%;"></div>
      <div class="map-road v" style="left:22%;"></div>
      <div class="map-road v" style="left:64%;"></div>
      ${pins}
      <span class="map-badge-google">${App.icon("pin", 11)} Map preview</span>
      <div class="map-controls"><button>+</button><button>–</button></div>
      <span class="map-attribution">Map data — demo view</span>
    </div>`;
  },

  petCard(p) {
    const fav = Store.favorites().includes(p.id);
    return `
    <div class="pet-card reveal" data-nav="pet/${p.id}">
      <div class="pet-media">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="pet-badge">${App.icon("paw", 12)} ${p.species}</span>
        <button class="pet-fav ${fav ? "saved" : ""}" data-fav="${p.id}" onclick="event.stopPropagation()">${App.icon(fav ? "heartFill" : "heart", 16)}</button>
      </div>
      <div class="pet-body">
        <div class="pet-title-row"><h3>${p.name}</h3><span class="age">${p.age} ${p.ageUnit}</span></div>
        <div class="pet-sub">${p.breed}<span class="dot"></span>${p.gender}<span class="dot"></span>${p.size}</div>
        <div class="tag-row">
          ${p.vaccinated ? `<span class="tag vax">${App.icon("shieldCheck", 11)} Vaccinated</span>` : ""}
          ${p.personality
            .slice(0, 2)
            .map((t) => `<span class="tag">${t}</span>`)
            .join("")}
        </div>
        <div class="pet-foot">
          <span class="shelter-name">${App.icon("pin", 12)} ${p.shelter.name}</span>
          <a class="btn btn-primary btn-sm" data-nav="apply/${p.id}" onclick="event.stopPropagation()">Adopt</a>
        </div>
      </div>
    </div>`;
  },

  skeletonCards(n = 8) {
    return Array.from({ length: n })
      .map(() => `<div class="skeleton skeleton-card"></div>`)
      .join("");
  },

  home() {
    const cfg = Store.settings();
    const pets = Store.pets();
    const featured = pets.filter((p) => p.featured).slice(0, 8);
    const titleWords = (cfg.heroTitle || "Find Your Perfect Companion").split(
      " ",
    );
    const emWord = titleWords.pop();
    const stats = [
      {
        num: cfg.statPetsAdopted || "100+",
        label: "Pets Adopted",
        icon: "paw",
      },
      {
        num: SHELTERS.length + "+",
        label: "Active Shelters",
        icon: "building",
      },
      {
        num: cfg.statHappyFamilies || "50+",
        label: "Happy Families",
        icon: "users",
      },
      { num: pets.length + "", label: "Available Pets", icon: "heart" },
    ];
    return `
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy reveal in">
          <span class="eyebrow">${App.icon("sparkle", 13)} Trusted by 40+ shelters across India</span>
          <h1 style="margin-top:16px;">${titleWords.join(" ")} <em>${emWord}</em></h1>
          <p class="lead">${cfg.heroSubtitle || ""}</p>
          <div class="hero-ctas">
            <a href="#browse" class="btn btn-primary">${App.icon("paw", 16)} Adopt Now</a>
            <a href="#about" class="btn btn-secondary">How it works</a>
          </div>
          <div class="search-card">
            <div class="search-row">
              <div class="search-input">${App.icon("search", 18)}<input id="homeSearch" placeholder="Search by name, breed, or city..."></div>
              <button class="btn btn-primary" id="homeSearchBtn">Search</button>
            </div>
            <div class="chip-row">
              <button class="chip" data-chip="Dog">🐶 Dogs</button>
              <button class="chip" data-chip="Cat">🐱 Cats</button>
              <button class="chip" data-chip="Rabbit">🐰 Rabbits</button>
              <button class="chip" data-chip="Puppy">Puppies</button>
              <button class="chip" data-chip="Senior">Senior pets</button>
            </div>
          </div>
        </div>
        <div class="hero-visual reveal in">
          <div class="hero-illustration">
            <img src="${IMG("photo-1601979031925-424e53b6caaa", 900, 1040)}" alt="Person happily playing with rescued dogs and cats">
          </div>
          <div class="float-card c1"><div class="icon pine">${App.icon("shieldCheck", 18)}</div><div><strong>Verified</strong><span>Health checked shelters</span></div></div>
          <div class="float-card c2"><div class="icon apricot">${App.icon("heartFill", 18)}</div><div><strong>1000+ Adopted</strong><span>and counting this year</span></div></div>
        </div>
      </div>
    </section>

    <section class="stats">
      <div class="container stats-grid">
        ${stats
          .map(
            (s, i) => `
          <div class="stat-card reveal" style="transition-delay:${i * 80}ms">
            <div class="icon" style="width:40px;height:40px;border-radius:12px;background:var(--pine-tint);color:var(--pine-deep);display:flex;align-items:center;justify-content:center;margin-bottom:12px;">${App.icon(s.icon, 19)}</div>
            <div class="stat-num" data-count="${s.num}">0</div>
            <div class="stat-label">${s.label}</div>
          </div>`,
          )
          .join("")}
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head reveal">
          <div><span class="eyebrow">Meet them</span><h2>Featured pets waiting for you</h2></div>
          <p>Hand-picked companions from our verified shelter network, ready to meet their forever family this week.</p>
        </div>
        <div class="pets-grid" id="featuredGrid">${featured.map((p) => this.petCard(p)).join("")}</div>
        <div style="text-align:center;margin-top:38px;">
          <a href="#browse" class="btn btn-secondary">View all ${pets.length} pets ${App.icon("chevRight", 15)}</a>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container two-col">
        <div class="map-card reveal">
          <div style="padding:20px 20px 0;"><span class="eyebrow">Near you</span><h3 style="margin-top:8px;">Nearby shelters</h3></div>
          ${this.miniMap(5, 160)}
          <div>
            ${SHELTERS.slice(0, 3)
              .map(
                (s) => `
              <div class="shelter-list-item">
                <img src="${s.img}" style="width:44px;height:44px;border-radius:12px;object-fit:cover;">
                <div style="flex:1;">
                  <strong style="font-size:14px;">${s.name}</strong>
                  <div style="font-size:12px;color:var(--ink-faint);">${s.city} · ★ ${s.rating} · ${s.pets} pets</div>
                </div>
                <a href="#shelters" class="btn btn-ghost btn-sm">View</a>
              </div>`,
              )
              .join("")}
          </div>
        </div>
        <div class="ai-panel reveal">
          <span class="badge-ai">${App.icon("sparkle", 12)} AI MATCHMAKER</span>
          <h3 style="margin-top:14px;">Not sure which pet fits your life?</h3>
          <p style="color:var(--ink-soft);margin-top:8px;font-size:14.5px;line-height:1.6;">Answer a few quick questions and our AI will recommend companions matched to your home, energy level, and experience.</p>
          <div id="aiRecList">
            ${shuffle(Store.pets(), 42)
              .slice(0, 3)
              .map(
                (p) => `
              <div class="ai-rec-row" data-nav="pet/${p.id}">
                <img src="${p.image}">
                <div><strong style="font-size:14px;display:block;">${p.name}</strong><span style="font-size:12px;color:var(--ink-faint);">${p.breed}</span></div>
                <span class="match-badge">${88 + Math.floor(seededRand(p.id.length + p.name.length) * 11)}% match</span>
              </div>`,
              )
              .join("")}
          </div>
          <button class="btn btn-primary btn-block" style="margin-top:16px;" id="aiRegenBtn">${App.icon("sparkle", 15)} Get new matches</button>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head reveal">
          <div><span class="eyebrow">Real families</span><h2>Success stories that warm the heart</h2></div>
          <a href="#success-stories" class="btn btn-secondary btn-sm">See all stories</a>
        </div>
        <div class="story-scroller">
          ${SUCCESS_STORIES.map(
            (s) => `
            <div class="story-card reveal">
              <div class="story-imgs">
                <img src="${s.before}" alt="Before adoption"><img src="${s.after}" alt="After adoption">
              </div>
              <div class="story-body">
                <p class="story-quote">"${s.quote}"</p>
                <div class="story-person"><img src="${s.person}"><strong style="font-size:13.5px;">${s.name}</strong></div>
              </div>
            </div>`,
          ).join("")}
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head reveal"><div><span class="eyebrow">Loved by our community</span><h2>What people are saying</h2></div>
          <a href="#feedback-form" class="btn btn-secondary btn-sm" id="shareFeedbackBtn">Share your experience</a>
        </div>
        <div class="testimonial-strip" id="liveTestimonials">
          ${(Store.feedback().length > 0 ? Store.feedback().slice(0, 6) : TESTIMONIALS).map(
            (t) => {
              const stars = t.stars || 5;
              return `
              <div class="testimonial-card reveal">
                <div class="stars">${'\u2605'.repeat(stars)}${'\u2606'.repeat(5-stars)}</div>
                <p style="font-size:14.5px;line-height:1.6;color:var(--ink-soft);">&ldquo;${t.text || t.message}&rdquo;</p>
                <div style="margin-top:14px;font-weight:700;font-size:14px;">${t.name}</div>
                <div style="font-size:12.5px;color:var(--ink-faint);">${t.role || (t.date ? new Date(t.date).toLocaleDateString('en-IN', {month:'short', year:'numeric'}) : 'PawPal User')}</div>
              </div>`;
            }
          ).join('')}
        </div>
      </div>
    </section>

    <section class="section" id="feedback-form">
      <div class="container" style="max-width:680px;">
        <div class="section-head reveal"><div><span class="eyebrow">Your voice matters</span><h2>Leave a Feedback</h2></div></div>
        <div class="form-card reveal" id="feedbackFormCard">
          <h3 style="margin-bottom:4px;">Share your experience with PawPal</h3>
          <p class="sub">Your feedback helps us improve and inspires future adopters.</p>
          <div style="margin:16px 0 10px;">
            <label style="font-weight:600;font-size:13.5px;display:block;margin-bottom:8px;">Your rating</label>
            <div class="star-rating" id="starRating">
              ${[1,2,3,4,5].map(n => `<button type="button" class="star-btn" data-star="${n}" aria-label="${n} stars">&#9733;</button>`).join('')}
            </div>
            <input type="hidden" id="fbStars" value="0">
          </div>
          <div class="two-field">
            <div class="field"><label>Your name</label><input id="fbName" placeholder="Aditi Sharma"><div class="field-error">Please enter your name</div></div>
            <div class="field"><label>Your role</label><input id="fbRole" placeholder="Adopter, Mumbai"><div class="field-error"></div></div>
          </div>
          <div class="field"><label>Your message</label><textarea id="fbMessage" rows="4" placeholder="Tell us about your adoption experience..."></textarea><div class="field-error">Please write a message</div></div>
          <button class="btn btn-primary" id="submitFeedbackBtn">${App.icon('heartFill', 15)} Submit Feedback</button>
          <div id="feedbackSuccess" style="display:none;margin-top:14px;padding:14px 18px;background:var(--pine-tint);border-radius:var(--radius-md);color:var(--pine-deep);font-weight:600;font-size:14px;">
            ${App.icon('check', 16)} Thank you! Your feedback has been posted live.
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="donate-panel reveal">
          <div>
            <span class="eyebrow" style="color:#fff;">${App.icon("heartFill", 13)} Every rupee helps</span>
            <h2>Support pets who are still waiting</h2>
            <p>Your donation funds food, medical care, and shelter for animals not yet adopted. 100% goes directly to our partner shelters.</p>
            <a href="#donate" class="btn btn-apricot" style="margin-top:18px;">Donate now</a>
          </div>
          <div class="donate-form-card">
            <h4 style="margin-bottom:14px;">Quick donate</h4>
            <div class="donate-amounts">
              <button class="donate-amt" style="color:var(--ink);background:var(--sand);border-color:var(--line);" data-quickamt="200">₹200</button>
              <button class="donate-amt active" style="background:var(--pine);border-color:var(--pine);color:var(--on-pine);" data-quickamt="500">₹500</button>
              <button class="donate-amt" style="color:var(--ink);background:var(--sand);border-color:var(--line);" data-quickamt="1000">₹1000</button>
            </div>
            <a href="#donate" class="btn btn-primary btn-block">Continue to donate</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container" style="max-width:820px;">
        <div class="section-head reveal"><div><span class="eyebrow">Good to know</span><h2>Frequently asked questions</h2></div></div>
        <div id="faqList">
          ${FAQS.map(
            (f, i) => `
            <div class="faq-item ${i === 0 ? "open" : ""}">
              <button class="faq-q">${f.q}${App.icon("plus", 18)}</button>
              <div class="faq-a" style="${i === 0 ? "max-height:200px" : ""}"><p>${f.a}</p></div>
            </div>`,
          ).join("")}
        </div>
      </div>
    </section>
    `;
  },

  browse() {
    const pets = Store.pets();
    return `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">${pets.length} pets available</span>
        <h1 style="margin-top:10px;">Browse Pets</h1>
        <p>Filter by species, breed, age, and more to find a companion who fits your life perfectly.</p>
      </div>
    </section>
    <section class="section" style="padding-top:20px;">
      <div class="container">
        <button class="btn btn-secondary filters-mobile-btn" id="filterToggleBtn">${App.icon("paw", 15)} Filters</button>
        <div class="browse-layout">
          <aside class="filters-panel" id="filtersPanel">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <h3 style="font-size:17px;">Filters</h3>
              <button class="icon-btn" id="closeFiltersBtn" style="display:none;">${App.icon("close", 15)}</button>
              <button class="btn btn-ghost btn-sm" id="clearFiltersBtn">Clear all</button>
            </div>
            <div class="filter-group">
              <h4>Species</h4>
              <div class="filter-opts" data-filter-group="species">
                ${["Dog", "Cat", "Rabbit"].map((s) => `<button class="opt-pill" data-val="${s}">${s}</button>`).join("")}
              </div>
            </div>
            <div class="filter-group">
              <h4>Size</h4>
              <div class="filter-opts" data-filter-group="size">
                ${["Small", "Medium", "Large"].map((s) => `<button class="opt-pill" data-val="${s}">${s}</button>`).join("")}
              </div>
            </div>
            <div class="filter-group">
              <h4>Gender</h4>
              <div class="filter-opts" data-filter-group="gender">
                ${["Male", "Female"].map((s) => `<button class="opt-pill" data-val="${s}">${s}</button>`).join("")}
              </div>
            </div>
            <div class="filter-group">
              <h4>Vaccination</h4>
              <div class="filter-opts" data-filter-group="vax">
                <button class="opt-pill" data-val="yes">Vaccinated</button>
              </div>
            </div>
            <div class="filter-group">
              <h4>Max age: <span id="ageMaxLabel">10 yrs</span></h4>
              <input type="range" id="ageRange" min="1" max="10" value="10">
            </div>
            <div class="filter-group">
              <h4>Location</h4>
              <div class="filter-opts" data-filter-group="location">
                ${[...new Set(SHELTERS.map((s) => s.city))].map((c) => `<button class="opt-pill" data-val="${c}">${c}</button>`).join("")}
              </div>
            </div>
          </aside>
          <div>
            <div class="browse-toolbar">
              <div class="search-input" style="max-width:320px;border-radius:100px;border:1.5px solid var(--line);background:var(--paper-raised);">
                ${App.icon("search", 16)}<input id="browseSearch" placeholder="Search pets...">
              </div>
              <div style="display:flex;gap:10px;align-items:center;">
                <span id="resultCount" style="font-size:13px;color:var(--ink-soft);font-weight:600;"></span>
                <select class="select-native" id="sortSelect">
                  <option value="featured">Featured</option>
                  <option value="age-asc">Youngest first</option>
                  <option value="age-desc">Oldest first</option>
                  <option value="name-asc">Name A–Z</option>
                </select>
              </div>
            </div>
            <div class="pets-grid" id="browseGrid"></div>
          </div>
        </div>
      </div>
    </section>`;
  },

  petDetail(id) {
    const p = Store.petById(id);
    if (!p) return this.notFound();
    const fav = Store.favorites().includes(p.id);
    return `
    <section class="section" style="padding-top:30px;">
      <div class="container">
        <div class="breadcrumb"><a href="#browse" data-nav="browse">Browse Pets</a> / ${p.name}</div>
        <div class="pet-detail-grid">
          <div class="reveal in">
            <div class="gallery-main"><img id="galleryMainImg" src="${p.gallery[0]}" alt="${p.name}"></div>
            <div class="gallery-thumbs">
              ${p.gallery.map((g, i) => `<img src="${g}" class="${i === 0 ? "active" : ""}" data-thumb="${i}">`).join("")}
            </div>
            <div class="shelter-card">
              <img class="shelter-avatar" src="${p.shelter.img}">
              <div style="flex:1;">
                <strong style="font-size:15px;">${p.shelter.name} ${p.shelter.verified ? App.icon("shieldCheck", 14) : ""}</strong>
                <div style="font-size:13px;color:var(--ink-soft);margin-top:2px;">${App.icon("pin", 12)} ${p.shelter.city} · ★ ${p.shelter.rating} · ${p.shelter.pets} pets listed</div>
              </div>
              <a href="#shelters" class="btn btn-secondary btn-sm">Visit</a>
            </div>
          </div>
          <div class="reveal in">
            <div class="detail-header">
              <div>
                <h1>${p.name}</h1>
                <div class="detail-meta">${p.breed} · ${p.age} ${p.ageUnit} · ${p.gender}</div>
              </div>
              <button class="pet-fav ${fav ? "saved" : ""}" style="position:static;" id="detailFavBtn">${App.icon(fav ? "heartFill" : "heart", 20)}</button>
            </div>
            <div class="tag-row" style="margin-top:14px;">
              ${p.vaccinated ? `<span class="tag vax">${App.icon("shieldCheck", 11)} Vaccinated</span>` : ""}
              ${p.neutered ? `<span class="tag vax">Neutered/Spayed</span>` : ""}
              <span class="tag">${p.size}</span>
            </div>
            <p style="margin-top:18px;color:var(--ink-soft);line-height:1.7;font-size:15px;">${p.description}</p>
            <div class="info-grid">
              <div class="info-box"><div class="val">${p.age} ${p.ageUnit === "years" ? "yrs" : "mo"}</div><div class="lab">Age</div></div>
              <div class="info-box"><div class="val">${p.gender}</div><div class="lab">Gender</div></div>
              <div class="info-box"><div class="val">₹${p.adoptionFee}</div><div class="lab">Adoption fee</div></div>
            </div>
            <h4 style="margin-bottom:10px;">Personality</h4>
            <div class="trait-row">${p.personality.map((t) => `<span class="tag">${t}</span>`).join("")}</div>

            <h4 style="margin-bottom:10px;">Compatibility</h4>
            <div class="compat-grid">
              <div class="compat-item"><div class="emoji">🧒</div><div style="font-size:12.5px;font-weight:700;margin-top:6px;" class="${p.compatibility.kids ? "compat-good" : "compat-bad"}">${p.compatibility.kids ? "Good with kids" : "Better without kids"}</div></div>
              <div class="compat-item"><div class="emoji">🐕</div><div style="font-size:12.5px;font-weight:700;margin-top:6px;" class="${p.compatibility.dogs ? "compat-good" : "compat-bad"}">${p.compatibility.dogs ? "Good with dogs" : "Prefers no dogs"}</div></div>
              <div class="compat-item"><div class="emoji">🏢</div><div style="font-size:12.5px;font-weight:700;margin-top:6px;" class="${p.compatibility.apartment ? "compat-good" : "compat-bad"}">${p.compatibility.apartment ? "Apartment friendly" : "Needs open space"}</div></div>
            </div>

            <h4 style="margin:24px 0 4px;">Medical history</h4>
            <div class="timeline">
              ${p.medical.map((m) => `<div class="timeline-item"><div class="date">${m.date}</div><h4>${m.title}</h4><p style="color:var(--ink-soft);font-size:13.5px;margin-top:4px;">${m.note}</p></div>`).join("")}
            </div>

            <div class="floating-adopt">
              <div><strong style="font-size:15px;">Ready to meet ${p.name}?</strong><div style="font-size:12.5px;color:var(--ink-soft);">Application takes ~3 minutes</div></div>
              <a href="#apply/${p.id}" class="btn btn-primary" data-nav="apply/${p.id}">${App.icon("paw", 15)} Adopt Now</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head"><div><span class="eyebrow">You might also like</span><h2>Similar pets nearby</h2></div></div>
        <div class="pets-grid">
          ${Store.pets()
            .filter((x) => x.species === p.species && x.id !== p.id)
            .slice(0, 4)
            .map((x) => this.petCard(x))
            .join("")}
        </div>
      </div>
    </section>
    `;
  },

  apply(id) {
    const p = Store.petById(id);
    if (!p) return this.notFound();
    const steps = [
      "Personal Info",
      "Home Details",
      "Documents",
      "Review & Submit",
    ];
    return `
    <section class="section">
      <div class="container apply-shell">
        <div class="breadcrumb"><a data-nav="pet/${p.id}">${p.name}'s profile</a> / Adoption application</div>
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:30px;">
          <img src="${p.image}" style="width:56px;height:56px;border-radius:16px;object-fit:cover;">
          <div><h2 style="font-size:22px;">Adopt ${p.name}</h2><p style="color:var(--ink-soft);font-size:13.5px;">${p.breed} · ${p.shelter.name}</p></div>
        </div>
        <div class="steps-bar" id="stepsBar">
          ${steps
            .map(
              (s, i) => `
            <div class="step-node" data-step="${i + 1}">
              <div class="step-line"></div>
              <div class="step-circle">${i + 1}</div>
              <span class="step-label">${s}</span>
            </div>`,
            )
            .join("")}
        </div>
        <div id="applyFormArea"></div>
      </div>
    </section>`;
  },

  applyStepContent(step, pet) {
    if (step === 1)
      return `
      <div class="form-card">
        <h3>Personal information</h3><p class="sub">Tell us a little about yourself.</p>
        <div class="two-field">
          <div class="field"><label>Full name</label><input id="f_name" placeholder="Aditi Sharma" value="${App.state.applyData.name || ""}"><div class="field-error">Please enter your full name</div></div>
          <div class="field"><label>Email</label><input id="f_email" placeholder="you@email.com" value="${App.state.applyData.email || ""}"><div class="field-error">Enter a valid email</div></div>
        </div>
        <div class="two-field">
          <div class="field"><label>Phone number</label><input id="f_phone" placeholder="98765 43210" value="${App.state.applyData.phone || ""}"><div class="field-error">Enter a valid 10-digit phone</div></div>
          <div class="field"><label>Age</label><input id="f_age" placeholder="28" value="${App.state.applyData.age || ""}"><div class="field-error">Enter your age</div></div>
        </div>
        <div class="field"><label>City</label><input id="f_city" placeholder="Mumbai" value="${App.state.applyData.city || ""}"><div class="field-error">Enter your city</div></div>
      </div>`;
    if (step === 2)
      return `
      <div class="form-card">
        <h3>Home details</h3><p class="sub">Help the shelter understand your living situation.</p>
        <h4 style="font-size:13.5px;margin-bottom:10px;">Home type</h4>
        <div class="radio-cards" id="homeTypeCards">
          ${["Apartment", "Independent House"].map((t) => `<div class="radio-card ${App.state.applyData.homeType === t ? "selected" : ""}" data-hometype="${t}"><strong>${t}</strong><span>${t === "Apartment" ? "Flat or society housing" : "Standalone home with yard"}</span></div>`).join("")}
        </div>
        <div class="two-field" style="margin-top:16px;">
          <div class="field"><label>Do you have other pets?</label><select id="f_otherpets"><option ${App.state.applyData.otherPets === "No" ? "selected" : ""}>No</option><option ${App.state.applyData.otherPets === "Yes" ? "selected" : ""}>Yes</option></select></div>
          <div class="field"><label>Are all household members on board?</label><select id="f_household"><option ${App.state.applyData.household === "Yes" ? "selected" : ""}>Yes</option><option ${App.state.applyData.household === "No" ? "selected" : ""}>No</option></select></div>
        </div>
        <div class="field"><label>Why do you want to adopt ${pet.name}?</label><textarea id="f_reason" rows="4" placeholder="Tell us a bit about your motivation...">${App.state.applyData.reason || ""}</textarea><div class="field-error">Please share a short reason</div></div>
      </div>`;
    if (step === 3)
      return `
      <div class="form-card">
        <h3>Upload documents</h3><p class="sub">We need these to verify your application (mock upload — no files leave your browser).</p>
        <label class="upload-box" for="idUpload">
          ${App.icon("upload")}<div style="font-weight:700;margin-top:6px;">Upload ID proof</div>
          <div style="font-size:12px;">Aadhaar, PAN, or passport (PDF/JPG)</div>
        </label>
        <input type="file" id="idUpload" style="display:none;">
        <div id="idFileChip"></div>
        <label class="upload-box" style="margin-top:16px;" for="addrUpload">
          ${App.icon("upload")}<div style="font-weight:700;margin-top:6px;">Upload address proof</div>
          <div style="font-size:12px;">Utility bill or rental agreement</div>
        </label>
        <input type="file" id="addrUpload" style="display:none;">
        <div id="addrFileChip"></div>
      </div>`;
    if (step === 4) {
      const d = App.state.applyData;
      return `
      <div class="form-card">
        <h3>Review & submit</h3><p class="sub">Please confirm your details before submitting.</p>
        <div class="review-block">
          <h5>Personal info</h5>
          <div class="review-row"><span>Name</span><strong>${d.name || "—"}</strong></div>
          <div class="review-row"><span>Email</span><strong>${d.email || "—"}</strong></div>
          <div class="review-row"><span>Phone</span><strong>${d.phone || "—"}</strong></div>
          <div class="review-row"><span>City</span><strong>${d.city || "—"}</strong></div>
        </div>
        <div class="review-block">
          <h5>Home details</h5>
          <div class="review-row"><span>Home type</span><strong>${d.homeType || "—"}</strong></div>
          <div class="review-row"><span>Other pets</span><strong>${d.otherPets || "No"}</strong></div>
          <div class="review-row"><span>Household agrees</span><strong>${d.household || "Yes"}</strong></div>
        </div>
        <div class="review-block">
          <h5>Documents</h5>
          <div class="review-row"><span>ID proof</span><strong>${d.idFile || "Not uploaded"}</strong></div>
          <div class="review-row"><span>Address proof</span><strong>${d.addrFile || "Not uploaded"}</strong></div>
        </div>
        <div class="field" style="margin-top:16px;">
          <label style="display:flex;align-items:center;gap:8px;font-weight:600;font-size:13.5px;"><input type="checkbox" id="f_agree" style="width:auto;"> I confirm this information is accurate and agree to the adoption terms.</label>
        </div>
        <div class="review-block" style="background:var(--pine-tint);">
          <div class="review-row" style="border:none;"><span>Adoption fee (to be paid after approval)</span><strong>₹${pet.adoptionFee}</strong></div>
        </div>
      </div>`;
    }
  },

  login() {
    return `
    <div class="container">
      <div class="auth-wrap reveal in">
        <div style="text-align:center;margin-bottom:24px;">
          <div class="logo-mark" style="margin:0 auto 14px;">${App.icon("paw", 20)}</div>
          <h2>Welcome back</h2>
          <p style="color:var(--ink-soft);font-size:14px;margin-top:6px;">Log in to manage your applications and favorites.</p>
        </div>
        <div class="field"><label>Email</label><input id="loginEmail" placeholder="you@email.com"><div class="field-error">Enter a valid email</div></div>
        <div class="field"><label>Password</label><input id="loginPassword" type="password" placeholder="••••••••"><div class="field-error">Incorrect email or password</div></div>
        <button class="btn btn-primary btn-block" id="loginBtn">Log in</button>
        <div class="divider-or">DEMO ACCOUNTS</div>
        <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;color:var(--ink-soft);">
          <div>👤 <strong>User:</strong> demo@pawpal.com / demo123</div>
          <div>🏠 <strong>Shelter:</strong> shelter@pawpal.com / shelter123</div>
          <div>🛡️ <strong>Admin:</strong> admin@pawpal.com / admin123</div>
        </div>
        <p style="text-align:center;margin-top:22px;font-size:13.5px;color:var(--ink-soft);">Don't have an account? <a href="#signup" style="color:var(--pine-deep);font-weight:700;">Sign up</a></p>
      </div>
    </div>`;
  },

  signup() {
    return `
    <div class="container">
      <div class="auth-wrap reveal in">
        <div style="text-align:center;margin-bottom:24px;">
          <div class="logo-mark" style="margin:0 auto 14px;">${App.icon("paw", 20)}</div>
          <h2>Create your account</h2>
          <p style="color:var(--ink-soft);font-size:14px;margin-top:6px;">Join PawPal to start your adoption journey.</p>
        </div>
        <div class="field"><label>Full name</label><input id="suName" placeholder="Aditi Sharma"><div class="field-error">Enter your name</div></div>
        <div class="field"><label>Email</label><input id="suEmail" placeholder="you@email.com"><div class="field-error">Enter a valid email</div></div>
        <div class="field"><label>Password</label><input id="suPassword" type="password" placeholder="Min. 6 characters"><div class="field-error">Password must be 6+ characters</div></div>
        <button class="btn btn-primary btn-block" id="signupBtn">Create account</button>
        <p style="text-align:center;margin-top:22px;font-size:13.5px;color:var(--ink-soft);">Already have an account? <a href="#login" style="color:var(--pine-deep);font-weight:700;">Log in</a></p>
      </div>
    </div>`;
  },

  successStories() {
    return `
    <section class="page-hero"><div class="container"><span class="eyebrow">Happily ever after</span><h1 style="margin-top:10px;">Success Stories</h1><p>Real families, real transformations. Every adoption is the start of a new story.</p></div></section>
    <section class="section" style="padding-top:20px;">
      <div class="container">
        <div class="story-scroller">
          ${SUCCESS_STORIES.concat(SUCCESS_STORIES)
            .map(
              (s, i) => `
            <div class="story-card reveal">
              <div class="story-imgs"><img src="${s.before}"><img src="${s.after}"></div>
              <div class="story-body">
                <p class="story-quote">"${s.quote}"</p>
                <div class="story-person"><img src="${s.person}"><strong style="font-size:13.5px;">${s.name}</strong></div>
              </div>
            </div>`,
            )
            .join("")}
        </div>
      </div>
    </section>`;
  },

  shelters() {
    return `
    <section class="page-hero"><div class="container"><span class="eyebrow">Our network</span><h1 style="margin-top:10px;">Partner Shelters</h1><p>Every shelter on PawPal is vetted for animal welfare standards and transparent adoption practices.</p></div></section>
    <section class="section" style="padding-top:20px;">
      <div class="container">
        <div class="two-col" style="margin-bottom:34px;">
          <div class="map-card">${this.miniMap(SHELTERS.length, 160)}</div>
          <div class="ai-panel">
            <span class="badge-ai">${App.icon("shieldCheck", 12)} VERIFIED NETWORK</span>
            <h3 style="margin-top:12px;">${SHELTERS.length} shelters, one mission</h3>
            <p style="color:var(--ink-soft);font-size:14px;margin-top:8px;">Together, our partner shelters care for hundreds of animals across India while they wait for their forever homes.</p>
          </div>
        </div>
        <div class="pets-grid">
          ${SHELTERS.map(
            (s) => `
            <div class="pet-card reveal" style="cursor:default;">
              <div class="pet-media" style="aspect-ratio:1/0.7;"><img src="${s.img}"></div>
              <div class="pet-body">
                <div class="pet-title-row"><h3>${s.name}</h3></div>
                <div class="pet-sub">${App.icon("pin", 12)} ${s.city} <span class="dot"></span> ★ ${s.rating}</div>
                <div class="tag-row"><span class="tag vax">${s.pets} pets listed</span>${s.verified ? `<span class="tag vax">Verified</span>` : ""}</div>
              </div>
            </div>`,
          ).join("")}
        </div>
      </div>
    </section>`;
  },

  donate() {
    return `
    <section class="page-hero"><div class="container"><span class="eyebrow">${App.icon("heartFill", 13)} Make an impact</span><h1 style="margin-top:10px;">Donate to Save Lives</h1><p>Your contribution funds food, shelter, and medical care for animals still waiting for a home.</p></div></section>
    <section class="section" style="padding-top:10px;">
      <div class="container" style="max-width:560px;">
        <div class="form-card reveal in">
          <h3>Make a donation</h3><p class="sub">100% of your donation goes to partner shelters.</p>
          <div class="donate-amounts" id="donateAmounts">
            ${[200, 500, 1000, 2500].map((a, i) => `<button class="donate-amt ${i === 1 ? "active" : ""}" style="${i === 1 ? "background:var(--pine);border-color:var(--pine);color:var(--on-pine);" : "color:var(--ink);background:var(--sand);border-color:var(--line);"}" data-amt="${a}">₹${a}</button>`).join("")}
          </div>
          <div class="field"><label>Or enter custom amount</label><input id="customAmt" placeholder="₹ Amount"></div>
          <div class="field"><label>Your name</label><input id="donorName" placeholder="Full name"></div>
          <div class="field"><label>Email</label><input id="donorEmail" placeholder="you@email.com"></div>
          <button class="btn btn-primary btn-block" id="donateBtn">${App.icon("heartFill", 15)} Continue to payment</button>
          <p style="text-align:center;font-size:12px;color:var(--ink-faint);margin-top:12px;">Secure mock payment · No real money is processed</p>
        </div>
      </div>
    </section>`;
  },

  about() {
    return `
    <section class="page-hero"><div class="container"><span class="eyebrow">Our mission</span><h1 style="margin-top:10px;">About PawPal</h1><p>We connect rescued, vaccinated animals with loving homes through a transparent, trustworthy adoption experience.</p></div></section>
    <section class="section" style="padding-top:10px;">
      <div class="container">
        <div class="about-values">
          <div class="value-card reveal"><div class="icon">${App.icon("shieldCheck", 22)}</div><h3 style="font-size:18px;">Verified & safe</h3><p style="color:var(--ink-soft);font-size:14px;margin-top:8px;line-height:1.6;">Every shelter and pet listing is reviewed before it goes live, so you can adopt with total confidence.</p></div>
          <div class="value-card reveal"><div class="icon">${App.icon("heartFill", 22)}</div><h3 style="font-size:18px;">Built with empathy</h3><p style="color:var(--ink-soft);font-size:14px;margin-top:8px;line-height:1.6;">Our process is designed around the animal's wellbeing first, and a stress-free experience for adopters.</p></div>
          <div class="value-card reveal"><div class="icon">${App.icon("sparkle", 22)}</div><h3 style="font-size:18px;">Smart matching</h3><p style="color:var(--ink-soft);font-size:14px;margin-top:8px;line-height:1.6;">AI-assisted recommendations help you find a companion that truly fits your lifestyle.</p></div>
        </div>
      </div>
    </section>
    <section class="section section-alt">
      <div class="container two-col">
        <div class="reveal"><img src="${IMG("photo-1450778869180-41d0601e046e", 700, 560)}" style="border-radius:var(--radius-xl);box-shadow:var(--shadow-md);width:100%;object-fit:cover;height:100%;"></div>
        <div class="reveal">
          <span class="eyebrow">Since 2021</span>
          <h2 style="margin-top:10px;font-size:30px;">From a small rescue drive to a nationwide movement</h2>
          <p style="color:var(--ink-soft);margin-top:14px;line-height:1.7;font-size:15px;">${Store.settings().aboutText || ""}</p>
        </div>
      </div>
    </section>`;
  },

  contact() {
    return `
    <section class="page-hero"><div class="container"><span class="eyebrow">We'd love to hear from you</span><h1 style="margin-top:10px;">Contact Us</h1><p>Questions about adoption, partnerships, or donations? Reach out anytime.</p></div></section>
    <section class="section" style="padding-top:10px;">
      <div class="container contact-grid">
        <div class="reveal in">
          <div class="contact-info-item"><div class="icon">${App.icon("pin", 18)}</div><div><strong>Head office</strong><p style="color:var(--ink-soft);font-size:14px;margin-top:2px;">4th Floor, Kamala Mills, Lower Parel, Mumbai 400013</p></div></div>
          <div class="contact-info-item"><div class="icon">${App.icon("bell", 18)}</div><div><strong>Phone</strong><p style="color:var(--ink-soft);font-size:14px;margin-top:2px;">${Store.settings().contactPhone || ""}</p></div></div>
          <div class="contact-info-item"><div class="icon">${App.icon("chat", 18)}</div><div><strong>Email</strong><p style="color:var(--ink-soft);font-size:14px;margin-top:2px;">${Store.settings().contactEmail || ""}</p></div></div>
          <div class="map-card contact-map" style="margin-top:20px;">
            <iframe
              title="Lower Parel, Mumbai location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14343.302285119114!2d72.82861645!3d18.99833925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce8d6c485c87%3A0xffced4821d2d1ec0!2sLower%20Parel%2C%20Mumbai%2C%20Maharashtra!5e1!3m2!1sen!2sin!4v1786947355210!5m2!1sen!2sin"
              loading="lazy"
              allowfullscreen
              referrerpolicy="strict-origin-when-cross-origin"></iframe>
          </div>
        </div>
        <div class="form-card reveal in">
          <h3>Send a message</h3><p class="sub">We typically respond within 24 hours.</p>
          <div class="field"><label>Name</label><input id="contactName" placeholder="Your name"></div>
          <div class="field"><label>Email</label><input id="contactEmail" placeholder="you@email.com"></div>
          <div class="field"><label>Message</label><textarea rows="5" id="contactMsg" placeholder="How can we help?"></textarea></div>
          <button class="btn btn-primary btn-block" id="contactBtn">Send message</button>
        </div>
      </div>
    </section>`;
  },

  notFound() {
    return `<div class="container" style="padding:100px 0;text-align:center;">
      <h1 style="font-size:60px;">404</h1><p style="color:var(--ink-soft);margin:12px 0 24px;">We couldn't find that page.</p>
      <a href="#home" class="btn btn-primary">Back to home</a>
    </div>`;
  },

  /* ---------------- Dashboards ---------------- */
  dashboard() {
    const s = Store.session();
    if (!s) return this.login();
    if (s.role === "admin") return this.dashAdmin(s);
    if (s.role === "shelter") return this.dashShelter(s);
    return this.dashUser(s);
  },

  petFormModal(pet, shelterId) {
    const cats = Store.categories();
    const shelters = SHELTERS;
    const isEdit = !!pet;
    return `
    <div class="modal-overlay" id="petFormOverlay">
      <div class="modal-card" style="max-width:560px;">
        <h3 style="margin-bottom:4px;">${isEdit ? "Edit pet" : "Add a new pet"}</h3>
        <p class="sub" style="color:var(--ink-soft);font-size:13.5px;margin-bottom:18px;">${isEdit ? "Update this pet's listing." : "This pet will appear immediately in Browse Pets."}</p>
        <div class="two-field">
          <div class="field"><label>Name</label><input id="pf_name" value="${pet?.name || ""}"></div>
          <div class="field"><label>Species</label><select id="pf_species">${cats.map((c) => `<option ${pet?.species === c ? "selected" : ""}>${c}</option>`).join("")}</select></div>
        </div>
        <div class="two-field">
          <div class="field"><label>Breed</label><input id="pf_breed" value="${pet?.breed || ""}"></div>
          <div class="field"><label>Gender</label><select id="pf_gender"><option ${pet?.gender === "Male" ? "selected" : ""}>Male</option><option ${pet?.gender === "Female" ? "selected" : ""}>Female</option></select></div>
        </div>
        <div class="two-field">
          <div class="field"><label>Age</label><input id="pf_age" type="number" min="0" value="${pet?.age || 1}"></div>
          <div class="field"><label>Age unit</label><select id="pf_ageunit"><option value="months" ${pet?.ageUnit === "months" ? "selected" : ""}>Months</option><option value="years" ${pet?.ageUnit === "years" ? "selected" : ""}>Years</option></select></div>
        </div>
        <div class="two-field">
          <div class="field"><label>Size</label><select id="pf_size"><option ${pet?.size === "Small" ? "selected" : ""}>Small</option><option ${pet?.size === "Medium" ? "selected" : ""}>Medium</option><option ${pet?.size === "Large" ? "selected" : ""}>Large</option></select></div>
          <div class="field"><label>Adoption fee (₹)</label><input id="pf_fee" type="number" min="0" value="${pet?.adoptionFee || 1000}"></div>
        </div>
        <div class="field"><label>Photo URL</label><input id="pf_image" value="${pet?.image || ""}" placeholder="https://..."></div>
        <div class="field"><label>Personality tags (comma separated)</label><input id="pf_traits" value="${pet?.personality?.join(", ") || ""}" placeholder="Playful, Cuddly, Loyal"></div>
        <div class="field"><label>Description</label><textarea id="pf_desc" rows="3">${pet?.description || ""}</textarea></div>
        <div class="two-field">
          <div class="field"><label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" id="pf_vax" style="width:auto;" ${pet?.vaccinated ? "checked" : ""}> Vaccinated</label></div>
        <div class="field"><label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" id="pf_neutered" style="width:auto;" ${pet?.neutered ? "checked" : ""}> Neutered/Spayed</label></div>
        </div>
        <div class="field"><label>Shelter</label><select id="pf_shelter">${shelters.map((sh) => `<option value="${sh.id}" ${pet?.shelter?.id === sh.id || shelterId === sh.id ? "selected" : ""}>${sh.name}</option>`).join("")}</select></div>
        <div style="display:flex;gap:10px;margin-top:8px;">
          <button class="btn btn-primary btn-block" id="savePetBtn">${App.icon("check", 15)} ${isEdit ? "Save changes" : "Add pet"}</button>
          <button class="btn btn-secondary" id="cancelPetBtn">Cancel</button>
        </div>
      </div>
    </div>`;
  },

  dashShell(navItems, activeId, mainContent, headerName, roleLabel) {
    return `
    <section class="section" style="padding-top:26px;">
      <div class="container">
        <div class="dash-head">
          <div><span class="eyebrow">${roleLabel} dashboard</span><h2 style="margin-top:6px;">Welcome back, ${headerName}</h2></div>
          <div style="display:flex;gap:10px;align-items:center;">
            <div class="icon-btn">${App.icon("bell", 16)}</div>
            <div class="avatar-circle">${headerName[0]}</div>
          </div>
        </div>
        <div class="dash-shell">
          <aside class="dash-side">
            ${navItems.map((n) => `<div class="dash-nav-item ${activeId === n.id ? 'active' : ''}" data-dashtab="${n.id}">${App.icon(n.icon, 16)} ${n.label}${n.badge ? `<span class="notif-badge">${n.badge}</span>` : ''}</div>`).join('')}
            <div class="dash-nav-item" id="dashLogoutBtn" style="margin-top:14px;border-top:1px solid var(--line-soft);padding-top:16px;color:#c15b46;">${App.icon("close", 16)} Log out</div>
          </aside>
          <main class="dash-main">${mainContent}</main>
        </div>
      </div>
    </section>`;
  },

  dashUser(s) {
    const tab = App.state.dashTab;
    const myApps = Store.applications().filter((a) => a.email === s.email);
    const favs = Store.favorites()
      .map((id) => Store.petById(id))
      .filter(Boolean);
    const myNotifs = Store.notifications().filter((n) => n.userEmail === s.email);
    const unread = myNotifs.filter((n) => !n.read).length;
    const nav = [
      { id: "overview", label: "Overview", icon: "home" },
      { id: "applications", label: "My Applications", icon: "file", badge: unread || undefined },
      { id: "favorites", label: "Favorites", icon: "heart" },
      { id: "profile", label: "Profile", icon: "users" },
    ];
    let content = "";
    if (tab === "applications") {
      Store.markNotificationsRead(s.email);
      const notifBanner = myNotifs.length
        ? `<div class="notif-banner">
            <div style="display:flex;align-items:flex-start;gap:12px;">
              ${App.icon('bell', 18)}
              <div style="flex:1;">
                <strong>Status updates on your applications:</strong>
                <ul style="margin:8px 0 0 0;padding-left:18px;font-size:13.5px;">
                  ${myNotifs.slice(0, 5).map((n) => `<li>${n.petName}: <span class="pill-status ${n.status.toLowerCase()}">${n.status}</span> <span style="color:var(--ink-faint);font-size:12px;">&#183; ${new Date(n.date).toLocaleDateString()}</span></li>`).join('')}
                </ul>
              </div>
              <button class="icon-btn" id="dismissNotifBtn" title="Dismiss">${App.icon('close', 14)}</button>
            </div>
          </div>` : '';
      content =
        `<h3 style="margin-bottom:16px;">My Applications</h3>` +
        notifBanner +
        (myApps.length
          ? `
        <table class="data-table"><thead><tr><th>Pet</th><th>Shelter</th><th>Date</th><th>Status</th><th></th></tr></thead><tbody>
        ${myApps.map((a) => `<tr><td>${a.petName}</td><td>${a.shelterName}</td><td>${new Date(a.date).toLocaleDateString()}</td><td><span class="pill-status ${a.status.toLowerCase()}">${a.status}</span></td><td><button class="btn btn-sm btn-secondary" data-dlapp="${a.id}" title="Download PDF">${App.icon('file',12)} PDF</button></td></tr>`).join('')}
        </tbody></table>`
          : `<div class="empty-state"><div class="icon">${App.icon("file", 26)}</div><h3>No applications yet</h3><p>Browse pets and start your adoption journey.</p><a href="#browse" class="btn btn-primary" style="margin-top:14px;">Browse pets</a></div>`);
    } else if (tab === "favorites") {
      content =
        `<h3 style="margin-bottom:16px;">Saved Pets</h3>` +
        (favs.length
          ? `<div class="pets-grid">${favs.map((p) => Views.petCard(p)).join('')}</div>`
          : `<div class="empty-state"><div class="icon">${App.icon("heart", 26)}</div><h3>No favorites yet</h3><p>Tap the heart icon on any pet to save it here.</p></div>`);
    } else if (tab === "profile") {
      content = `<h3 style="margin-bottom:16px;">Profile</h3>
        <div class="field"><label>Name</label><input value="${s.name}" disabled></div>
        <div class="field"><label>Email</label><input value="${s.email}" disabled></div>
        <div class="field"><label>Role</label><input value="Adopter" disabled></div>`;
    } else {
      content = `
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-top"><span style="font-size:13px;font-weight:700;color:var(--ink-soft);">Applications</span><div class="kpi-icon" style="background:var(--pine-tint);color:var(--pine-deep);">${App.icon("file", 17)}</div></div><div class="kpi-num">${myApps.length}</div><div class="kpi-trend up">Track status live</div></div>
          <div class="kpi-card"><div class="kpi-top"><span style="font-size:13px;font-weight:700;color:var(--ink-soft);">Favorites</span><div class="kpi-icon" style="background:var(--apricot-tint);color:var(--apricot-deep);">${App.icon("heart", 17)}</div></div><div class="kpi-num">${favs.length}</div><div class="kpi-trend up">Saved for later</div></div>
          <div class="kpi-card"><div class="kpi-top"><span style="font-size:13px;font-weight:700;color:var(--ink-soft);">Approved</span><div class="kpi-icon" style="background:var(--gold-tint);color:#8a5f10;">${App.icon("check", 17)}</div></div><div class="kpi-num">${myApps.filter((a) => a.status === "Approved").length}</div><div class="kpi-trend up">Almost there!</div></div>
          <div class="kpi-card"><div class="kpi-top"><span style="font-size:13px;font-weight:700;color:var(--ink-soft);">Pending</span><div class="kpi-icon" style="background:var(--sand);color:var(--ink-soft);">${App.icon("bell", 17)}</div></div><div class="kpi-num">${myApps.filter((a) => a.status === "Pending").length}</div><div class="kpi-trend">Awaiting review</div></div>
        </div>
        <h3 style="margin:26px 0 14px;">Recent activity</h3>
        <div>
          ${
            myApps
              .slice(0, 4)
              .map(
                (a) =>
                  `<div class="activity-item"><div class="activity-dot">${App.icon("file", 16)}</div><div><strong style="font-size:14px;">Application for ${a.petName}</strong><div style="font-size:12.5px;color:var(--ink-faint);">Status: ${a.status} &middot; ${new Date(a.date).toLocaleDateString()}</div></div></div>`,
              )
              .join('') ||
            `<p style="color:var(--ink-soft);">No recent activity. <a href="#browse" style="color:var(--pine-deep);font-weight:700;">Start browsing pets</a>.</p>`
          }
        </div>`;
    }
    return this.dashShell(nav, tab, content, s.name.split(" ")[0], "Adopter");
  },

  dashShelter(s) {
    const tab = App.state.dashTab;
    const myPets = Store.pets().filter((p) => p.shelter.id === s.shelterId);
    const myApps = Store.applications().filter((a) =>
      myPets.some((p) => p.id === a.petId),
    );
    const nav = [
      { id: "overview", label: "Overview", icon: "home" },
      { id: "listings", label: "Pet Listings", icon: "paw" },
      { id: "applications", label: "Applications", icon: "file" },
      { id: "analytics", label: "Analytics", icon: "chart" },
    ];
    let content = "";
    if (tab === "listings") {
      content = `<div class="dash-head" style="margin-bottom:18px;"><h3>My Pet Listings (${myPets.length})</h3><button class="btn btn-primary btn-sm" id="addPetBtn" data-shelterid="${s.shelterId}">${App.icon("plus", 14)} Add pet</button></div>
      <table class="data-table"><thead><tr><th>Pet</th><th>Breed</th><th>Age</th><th>Status</th><th></th></tr></thead><tbody>
      ${myPets.map((p) => `<tr><td style="display:flex;align-items:center;gap:10px;"><img src="${p.image}" style="width:34px;height:34px;border-radius:8px;object-fit:cover;">${p.name}</td><td>${p.breed}</td><td>${p.age} ${p.ageUnit}</td><td><span class="pill-status approved">Listed</span></td><td class="row-actions"><div class="icon-btn" data-nav="pet/${p.id}">${App.icon("eye", 14)}</div><div class="icon-btn" data-editpet="${p.id}">${App.icon("sparkle", 14)}</div><div class="icon-btn" data-deletepet="${p.id}" style="color:#c15b46;">${App.icon("trash", 14)}</div></td></tr>`).join("")}
      </tbody></table>`;
    } else if (tab === "applications") {
      content =
        `<h3 style="margin-bottom:16px;">Applications for your pets</h3>` +
        (myApps.length
          ? `
      <table class="data-table"><thead><tr><th>Applicant</th><th>Pet</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>
      ${myApps
        .map(
          (
            a,
          ) => `<tr><td>${a.name}</td><td>${a.petName}</td><td>${new Date(a.date).toLocaleDateString()}</td><td><span class="pill-status ${a.status.toLowerCase()}">${a.status}</span></td><td class="row-actions">
        <button class="btn btn-sm btn-secondary" data-approve="${a.id}">Approve</button><button class="btn btn-sm btn-ghost" data-reject="${a.id}" style="color:#c15b46;">Reject</button>
      </td></tr>`,
        )
        .join("")}
      </tbody></table>`
          : `<div class="empty-state"><div class="icon">${App.icon("file", 26)}</div><h3>No applications yet</h3><p>Applications from adopters will show up here.</p></div>`);
    } else if (tab === "analytics") {
      const vals = [12, 19, 14, 22, 18, 26, 21];
      content = `<h3 style="margin-bottom:16px;">Analytics</h3>
      <div class="chart-card">
        <div style="display:flex;justify-content:space-between;"><strong style="font-size:14px;">Weekly profile views</strong><span style="font-size:12.5px;color:var(--ink-faint);">Last 7 weeks</span></div>
        <div class="bar-chart">${vals.map((v, i) => `<div class="bar" style="height:${v * 5}px;"><span>W${i + 1}</span></div>`).join("")}</div>
      </div>`;
    } else {
      content = `
      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-top"><span style="font-size:13px;font-weight:700;color:var(--ink-soft);">Listed pets</span><div class="kpi-icon" style="background:var(--pine-tint);color:var(--pine-deep);">${App.icon("paw", 17)}</div></div><div class="kpi-num">${myPets.length}</div><div class="kpi-trend up">Active listings</div></div>
        <div class="kpi-card"><div class="kpi-top"><span style="font-size:13px;font-weight:700;color:var(--ink-soft);">Applications</span><div class="kpi-icon" style="background:var(--apricot-tint);color:var(--apricot-deep);">${App.icon("file", 17)}</div></div><div class="kpi-num">${myApps.length}</div><div class="kpi-trend up">+3 this week</div></div>
        <div class="kpi-card"><div class="kpi-top"><span style="font-size:13px;font-weight:700;color:var(--ink-soft);">Approved</span><div class="kpi-icon" style="background:var(--gold-tint);color:#8a5f10;">${App.icon("check", 17)}</div></div><div class="kpi-num">${myApps.filter((a) => a.status === "Approved").length}</div><div class="kpi-trend up">Great match rate</div></div>
        <div class="kpi-card"><div class="kpi-top"><span style="font-size:13px;font-weight:700;color:var(--ink-soft);">Rating</span><div class="kpi-icon" style="background:var(--sand);color:var(--ink-soft);">${App.icon("sparkle", 17)}</div></div><div class="kpi-num">${SHELTERS.find((x) => x.id === s.shelterId)?.rating || "4.9"}</div><div class="kpi-trend">Community trust</div></div>
      </div>
      <h3 style="margin:26px 0 14px;">Recent applications</h3>
      ${
        myApps
          .slice(0, 4)
          .map(
            (a) =>
              `<div class="activity-item"><div class="activity-dot">${App.icon("users", 16)}</div><div><strong style="font-size:14px;">${a.name} applied for ${a.petName}</strong><div style="font-size:12.5px;color:var(--ink-faint);">${new Date(a.date).toLocaleDateString()} · ${a.status}</div></div></div>`,
          )
          .join("") ||
        `<p style="color:var(--ink-soft);">No applications yet.</p>`
      }
      `;
    }
    return this.dashShell(nav, tab, content, s.name.split(" ")[0], "Shelter");
  },

  dashAdmin(s) {
    const tab = App.state.dashTab;
    const pets = Store.pets();
    const apps = Store.applications();
    const users = Store.users();
    const donations = Store.donations();
    const nav = [
      { id: "overview", label: "Overview", icon: "home" },
      { id: "website", label: "Website Editor", icon: "sparkle" },
      { id: "pets", label: "All Pets", icon: "paw" },
      { id: "applications", label: "Applications", icon: "file" },
      { id: "shelters", label: "Shelters", icon: "building" },
      { id: "users", label: "Users", icon: "users" },
      { id: "donations", label: "Donations", icon: "chart" },
      { id: "feedback", label: "User Feedback", icon: "heart" },
    ];
    let content = "";
    if (tab === "website") {
      const c = Store.settings();
      content = `
      <h3 style="margin-bottom:4px;">Website Editor</h3>
      <p style="color:var(--ink-soft);font-size:13.5px;margin-bottom:20px;">Edit live site content — changes apply across the whole site immediately after saving.</p>
      <div class="field"><label>Site name</label><input id="cfgSiteName" value="${c.siteName || ""}"></div>
      <div class="field"><label>Hero headline</label><input id="cfgHeroTitle" value="${c.heroTitle || ""}"></div>
      <div class="field"><label>Hero subtext</label><textarea id="cfgHeroSubtitle" rows="3">${c.heroSubtitle || ""}</textarea></div>
      <div class="two-field">
        <div class="field"><label>"Pets adopted" stat</label><input id="cfgStatPets" value="${c.statPetsAdopted || ""}"></div>
        <div class="field"><label>"Happy families" stat</label><input id="cfgStatFamilies" value="${c.statHappyFamilies || ""}"></div>
      </div>
      <div class="field"><label>About page text</label><textarea id="cfgAboutText" rows="4">${c.aboutText || ""}</textarea></div>
      <div class="field"><label>Footer tagline</label><textarea id="cfgFooterTagline" rows="2">${c.footerTagline || ""}</textarea></div>
      <div class="two-field">
        <div class="field"><label>Contact email</label><input id="cfgContactEmail" value="${c.contactEmail || ""}"></div>
        <div class="field"><label>Contact phone</label><input id="cfgContactPhone" value="${c.contactPhone || ""}"></div>
      </div>
      <div style="display:flex;gap:10px;margin-top:6px;">
        <button class="btn btn-primary" id="saveSiteSettingsBtn">${App.icon("check", 15)} Save changes</button>
        <button class="btn btn-secondary" id="resetSiteSettingsBtn">Reset to defaults</button>
      </div>`;
    } else if (tab === "pets") {
      const cats = Store.categories();
      content = `
      <div class="dash-head" style="margin-bottom:18px;">
        <h3>All Pets (${pets.length})</h3>
        <button class="btn btn-primary btn-sm" id="addPetBtn">${App.icon("plus", 14)} Add pet</button>
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:18px;background:var(--sand);border-radius:var(--radius-md);padding:14px 16px;">
        <strong style="font-size:13px;">Categories:</strong>
        <div style="display:flex;gap:6px;flex-wrap:wrap;" id="categoryChips">
          ${cats.map((c) => `<span class="tag vax">${c}</span>`).join("")}
        </div>
        <div style="display:flex;gap:6px;margin-left:auto;">
          <input id="newCategoryInput" placeholder="New category e.g. Bird" style="border-radius:100px;border:1.5px solid var(--line);padding:8px 14px;font-family:inherit;font-size:12.5px;">
          <button class="btn btn-secondary btn-sm" id="addCategoryBtn">Add category</button>
        </div>
      </div>
      <table class="data-table"><thead><tr><th>Pet</th><th>Species</th><th>Shelter</th><th>Fee</th><th></th></tr></thead><tbody>
      ${pets
        .map(
          (
            p,
          ) => `<tr><td style="display:flex;align-items:center;gap:10px;"><img src="${p.image}" style="width:34px;height:34px;border-radius:8px;object-fit:cover;">${p.name}</td><td>${p.species}</td><td>${p.shelter?.name || "—"}</td><td>₹${p.adoptionFee}</td><td class="row-actions">
        <div class="icon-btn" data-nav="pet/${p.id}">${App.icon("eye", 14)}</div>
        <div class="icon-btn" data-editpet="${p.id}">${App.icon("sparkle", 14)}</div>
        <div class="icon-btn" data-deletepet="${p.id}" style="color:#c15b46;">${App.icon("trash", 14)}</div>
      </td></tr>`,
        )
        .join("")}
      </tbody></table>`;
    } else if (tab === "applications") {
      content =
        `<h3 style="margin-bottom:16px;">All Applications (${apps.length})</h3>` +
        (apps.length
          ? `
      <table class="data-table"><thead><tr><th>ID</th><th>Applicant</th><th>Pet</th><th>Shelter</th><th>Status</th><th>Action</th></tr></thead><tbody>
      ${apps
        .map(
          (
            a,
          ) => `<tr><td>${a.id}</td><td>${a.name}</td><td>${a.petName}</td><td>${a.shelterName}</td><td><span class="pill-status ${a.status.toLowerCase()}">${a.status}</span></td><td class="row-actions">
        <button class="btn btn-sm btn-secondary" data-approve="${a.id}">Approve</button><button class="btn btn-sm btn-ghost" data-reject="${a.id}" style="color:#c15b46;">Reject</button>
      </td></tr>`,
        )
        .join("")}
      </tbody></table>`
          : `<div class="empty-state"><div class="icon">${App.icon("file", 26)}</div><h3>No applications yet</h3></div>`);
    } else if (tab === "shelters") {
      content = `<h3 style="margin-bottom:16px;">Partner Shelters (${SHELTERS.length})</h3>
      <table class="data-table"><thead><tr><th>Shelter</th><th>City</th><th>Rating</th><th>Pets</th><th>Status</th></tr></thead><tbody>
      ${SHELTERS.map((sh) => `<tr><td style="display:flex;align-items:center;gap:10px;"><img src="${sh.img}" style="width:30px;height:30px;border-radius:8px;object-fit:cover;">${sh.name}</td><td>${sh.city}</td><td>★ ${sh.rating}</td><td>${sh.pets}</td><td><span class="pill-status ${sh.verified ? "approved" : "pending"}">${sh.verified ? "Verified" : "Pending review"}</span></td></tr>`).join("")}
      </tbody></table>`;
    } else if (tab === "users") {
      content = `<h3 style="margin-bottom:16px;">Users (${users.length})</h3>
      <table class="data-table"><thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead><tbody>
      ${users.map((u) => `<tr><td>${u.name}</td><td>${u.email}</td><td><span class="badge-role">${u.role}</span></td></tr>`).join("")}
      </tbody></table>`;
    } else if (tab === "donations") {
      content =
        `<h3 style="margin-bottom:16px;">Donations (${donations.length})</h3>` +
        (donations.length
          ? `
      <table class="data-table"><thead><tr><th>Donor</th><th>Amount</th><th>Date</th></tr></thead><tbody>
      ${donations.map((d) => `<tr><td>${d.name}</td><td>&#8377;${d.amount}</td><td>${new Date(d.date).toLocaleDateString()}</td></tr>`).join('')}
      </tbody></table>`
          : `<div class="empty-state"><div class="icon">${App.icon("heartFill", 26)}</div><h3>No donations recorded yet</h3></div>`);
    } else if (tab === "feedback") {
      const fbList = Store.feedback();
      content = `<h3 style="margin-bottom:16px;">User Feedback (${fbList.length})</h3>` +
        (fbList.length
          ? `<div class="feedback-admin-list">
            ${fbList.map((f) => `
              <div class="feedback-admin-card">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
                  <div style="flex:1;">
                    <div class="stars" style="font-size:16px;">${'\u2605'.repeat(f.stars || 5)}${'\u2606'.repeat(5-(f.stars||5))}</div>
                    <strong style="font-size:14px;display:block;margin-top:4px;">${f.name}</strong>
                    <span style="font-size:12px;color:var(--ink-faint);">${f.role || 'PawPal User'} &middot; ${new Date(f.date).toLocaleDateString()}</span>
                    <p style="margin-top:8px;font-size:13.5px;color:var(--ink-soft);line-height:1.6;">&ldquo;${f.message}&rdquo;</p>
                  </div>
                  <button class="icon-btn" data-delfb="${f.id}" style="color:#c15b46;flex-shrink:0;" title="Delete">${App.icon('trash',14)}</button>
                </div>
              </div>`).join('')}
            </div>`
          : `<div class="empty-state"><div class="icon">${App.icon('heart',26)}</div><h3>No feedback yet</h3><p>Feedback submitted by users will appear here.</p></div>`);
    } else {
      const vals = [24, 31, 28, 40, 36, 48, 44];
      content = `
      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-top"><span style="font-size:13px;font-weight:700;color:var(--ink-soft);">Total pets</span><div class="kpi-icon" style="background:var(--pine-tint);color:var(--pine-deep);">${App.icon("paw", 17)}</div></div><div class="kpi-num">${pets.length}</div><div class="kpi-trend up">Across ${SHELTERS.length} shelters</div></div>
        <div class="kpi-card"><div class="kpi-top"><span style="font-size:13px;font-weight:700;color:var(--ink-soft);">Applications</span><div class="kpi-icon" style="background:var(--apricot-tint);color:var(--apricot-deep);">${App.icon("file", 17)}</div></div><div class="kpi-num">${apps.length}</div><div class="kpi-trend up">Platform-wide</div></div>
        <div class="kpi-card"><div class="kpi-top"><span style="font-size:13px;font-weight:700;color:var(--ink-soft);">Registered users</span><div class="kpi-icon" style="background:var(--gold-tint);color:#8a5f10;">${App.icon("users", 17)}</div></div><div class="kpi-num">${users.length}</div><div class="kpi-trend up">Growing steadily</div></div>
        <div class="kpi-card"><div class="kpi-top"><span style="font-size:13px;font-weight:700;color:var(--ink-soft);">Donations</span><div class="kpi-icon" style="background:var(--sand);color:var(--ink-soft);">${App.icon("chart", 17)}</div></div><div class="kpi-num">₹${donations.reduce((s, d) => s + Number(d.amount), 0)}</div><div class="kpi-trend">Total raised</div></div>
      </div>
      <div class="chart-card" style="margin-bottom:24px;">
        <div style="display:flex;justify-content:space-between;"><strong style="font-size:14px;">Platform-wide adoptions</strong><span style="font-size:12.5px;color:var(--ink-faint);">Last 7 weeks</span></div>
        <div class="bar-chart">${vals.map((v, i) => `<div class="bar" style="height:${v * 3}px;"><span>W${i + 1}</span></div>`).join("")}</div>
      </div>
      <h3 style="margin-bottom:14px;">Pending approval workflow</h3>
      ${
        apps
          .filter((a) => a.status === "Pending")
          .slice(0, 4)
          .map(
            (a) =>
              `<div class="activity-item"><div class="activity-dot">${App.icon("bell", 16)}</div><div style="flex:1;"><strong style="font-size:14px;">${a.name} applied for ${a.petName}</strong><div style="font-size:12.5px;color:var(--ink-faint);">${a.shelterName} · ${new Date(a.date).toLocaleDateString()}</div></div><div class="row-actions"><button class="btn btn-sm btn-secondary" data-approve="${a.id}">Approve</button></div></div>`,
          )
          .join("") ||
        `<p style="color:var(--ink-soft);">No pending applications. All caught up! 🎉</p>`
      }
      `;
    }
    return this.dashShell(nav, tab, content, s.name.split(" ")[0], "Admin");
  },
};
