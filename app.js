const BRANCHES = {
  adugodi: {
    name: "Good Will Motors — Adugodi Signal",
    phoneDisplay: "089514 70129",
    whatsapp: "918951470129",
    closeHour: 20,
    closeMinute: 30,
    openHour: 9,
    openMinute: 30,
    closeText: "8:30 PM",
  },
  ejipura: {
    name: "Good Will Motors — Ejipura Main Rd",
    phoneDisplay: "097312 58132",
    whatsapp: "919731258132",
    closeHour: 21,
    closeMinute: 0,
    openHour: 9,
    openMinute: 30,
    closeText: "9:00 PM",
  },
};

const VEHICLES = [
  {
    id: "tvs-raider-125",
    brand: "TVS",
    name: "TVS Raider 125",
    category: "Sport",
    cc: "124.8 cc",
    mileage: "56 km/l",
    exShowroom: 98500,
    onRoadEst: 118000,
    highlight: "Showroom Favorite",
    color: "#d9232e",
    image: "assets/bike-sport.jpg",
  },
  {
    id: "hero-splendor-plus",
    brand: "Hero",
    name: "Hero Splendor+ XTEC",
    category: "Commuter",
    cc: "97.2 cc",
    mileage: "70 km/l",
    exShowroom: 79900,
    onRoadEst: 97000,
    highlight: "Top Seller",
    color: "#1d4ed8",
    image: "assets/bike-commuter.jpg",
  },
  {
    id: "honda-activa-6g",
    brand: "Honda",
    name: "Honda Activa 6G",
    category: "Scooter",
    cc: "109.5 cc",
    mileage: "50 km/l",
    exShowroom: 78700,
    onRoadEst: 96500,
    highlight: "Most Requested",
    color: "#334155",
    image: "assets/bike-scooter.jpg",
  },
  {
    id: "tvs-ntorq-125",
    brand: "TVS",
    name: "TVS NTORQ 125 Race Edition",
    category: "Scooter",
    cc: "124.8 cc",
    mileage: "47 km/l",
    exShowroom: 91500,
    onRoadEst: 111000,
    highlight: "Ready Stock",
    color: "#dc2626",
    image: "assets/bike-scooter.jpg",
  },
  {
    id: "bajaj-pulsar-125",
    brand: "Bajaj",
    name: "Bajaj Pulsar 125 Carbon",
    category: "Sport",
    cc: "124.4 cc",
    mileage: "51 km/l",
    exShowroom: 92800,
    onRoadEst: 112500,
    highlight: "Low Down Payment",
    color: "#0f172a",
    image: "assets/bike-sport.jpg",
  },
  {
    id: "yamaha-fz-s",
    brand: "Yamaha",
    name: "Yamaha FZ-S Fi V4",
    category: "Sport",
    cc: "149 cc",
    mileage: "46 km/l",
    exShowroom: 130000,
    onRoadEst: 155000,
    highlight: "Street Sport",
    color: "#1e40af",
    image: "assets/bike-sport.jpg",
  },
  {
    id: "honda-shine-125",
    brand: "Honda",
    name: "Honda Shine 125",
    category: "Commuter",
    cc: "123.9 cc",
    mileage: "55 km/l",
    exShowroom: 83200,
    onRoadEst: 102000,
    highlight: "Family Commuter",
    color: "#475569",
    image: "assets/bike-commuter.jpg",
  },
  {
    id: "yamaha-rayzr-125",
    brand: "Yamaha",
    name: "Yamaha RayZR 125 Fi Hybrid",
    category: "Scooter",
    cc: "125 cc",
    mileage: "52 km/l",
    exShowroom: 87000,
    onRoadEst: 106000,
    highlight: "Hybrid Assist",
    color: "#0284c7",
    image: "assets/bike-scooter.jpg",
  },
  {
    id: "bajaj-platina-110",
    brand: "Bajaj",
    name: "Bajaj Platina 110 ABS",
    category: "Commuter",
    cc: "115.4 cc",
    mileage: "70 km/l",
    exShowroom: 72000,
    onRoadEst: 88500,
    highlight: "Max Mileage",
    color: "#111827",
    image: "assets/bike-commuter.jpg",
  },
];

const state = {
  brand: "all",
  category: "all",
  emiVehicleId: VEHICLES[0].id,
};

const formatINR = (num) => "₹" + Math.round(num).toLocaleString("en-IN");

function calculateEMI(principal, annualRate, months) {
  if (principal <= 0) return { emi: 0, totalInterest: 0, totalPayable: 0 };
  const r = annualRate / 12 / 100;
  const factor = Math.pow(1 + r, months);
  const emi = (principal * r * factor) / (factor - 1);
  const totalPayable = emi * months;
  return {
    emi,
    totalInterest: totalPayable - principal,
    totalPayable,
  };
}

function renderCatalog() {
  const grid = document.getElementById("vehicleGrid");
  const filtered = VEHICLES.filter((v) => {
    const brandMatch = state.brand === "all" || v.brand === state.brand;
    const catMatch = state.category === "all" || v.category === state.category;
    return brandMatch && catMatch;
  });

  if (!filtered.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;color:var(--text-muted);">No models match this filter. Try selecting "All Types".</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map((v) => {
      const quickLoan = Math.max(v.onRoadEst - 20000, 0);
      const { emi } = calculateEMI(quickLoan, 10.5, 24);
      return `
        <article class="vehicle-card">
          <div>
            <div class="vehicle-card-top">
              <span class="brand-tag">${v.brand}</span>
              <span class="type-tag">${v.category}</span>
            </div>
            <div class="vehicle-visual">
              <img src="${v.image}" alt="${v.name}" class="vehicle-photo" loading="lazy" />
              <span class="vehicle-badge-highlight">${v.highlight}</span>
            </div>
            <h3 class="vehicle-title">${v.name}</h3>
            <p class="vehicle-specs">${v.cc} &nbsp;·&nbsp; Mileage ~${v.mileage}</p>
          </div>

          <div>
            <div class="vehicle-pricing">
              <div class="price-block">
                <span>Indicative Ex-Showroom</span>
                <strong>${formatINR(v.exShowroom)}*</strong>
              </div>
              <div class="emi-mini">
                <span>Est. EMI (24m)</span>
                <strong>${formatINR(emi)}/mo</strong>
              </div>
            </div>
            <div class="vehicle-actions">
              <button type="button" class="btn btn-ghost btn-sm" data-emi-pick="${v.id}">Check EMI</button>
              <button type="button" class="btn btn-primary btn-sm" data-quote-pick="${v.id}">On-Road Quote</button>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

function populateVehicleSelects() {
  const emiSelect = document.getElementById("emiVehicleSelect");
  const modalSelect = document.getElementById("inquiryModel");
  const options = VEHICLES.map(
    (v) => `<option value="${v.id}">${v.name} (Est. On-Road ${formatINR(v.onRoadEst)})</option>`
  ).join("");
  emiSelect.innerHTML = options;
  modalSelect.innerHTML = options + `<option value="other">Other / Compare Multiple Models</option>`;
}

function updateEMICalculator() {
  const select = document.getElementById("emiVehicleSelect");
  const downRange = document.getElementById("downPaymentRange");
  const tenureRange = document.getElementById("tenureRange");
  const interestRange = document.getElementById("interestRange");

  const vehicle = VEHICLES.find((v) => v.id === select.value) || VEHICLES[0];
  const maxDown = Math.max(vehicle.onRoadEst - 15000, 20000);
  downRange.max = String(maxDown);
  if (Number(downRange.value) > maxDown) {
    downRange.value = String(Math.floor(maxDown / 2000) * 2000);
  }

  const downPayment = Number(downRange.value);
  const months = Number(tenureRange.value);
  const rate = Number(interestRange.value);
  const principal = Math.max(vehicle.onRoadEst - downPayment, 0);
  const { emi, totalInterest, totalPayable } = calculateEMI(principal, rate, months);

  document.getElementById("downPaymentValue").textContent = formatINR(downPayment);
  document.getElementById("tenureValue").textContent = `${months} Months`;
  document.getElementById("interestValue").textContent = `${rate.toFixed(1)}%`;

  document.getElementById("emiMonthlyResult").innerHTML = `${formatINR(emi)}<span>/mo</span>`;
  document.getElementById("emiModelCaption").textContent = `${vehicle.name} · Est. On-Road ${formatINR(vehicle.onRoadEst)}`;
  document.getElementById("emiOnRoadDisplay").textContent = formatINR(vehicle.onRoadEst);
  document.getElementById("emiDownDisplay").textContent = formatINR(downPayment);
  document.getElementById("emiLoanDisplay").textContent = formatINR(principal);
  document.getElementById("emiInterestDisplay").textContent = formatINR(totalInterest);
  document.getElementById("emiTotalDisplay").textContent = formatINR(totalPayable);

  const pShare = totalPayable > 0 ? (principal / totalPayable) * 100 : 100;
  document.getElementById("emiPrincipalBar").style.width = `${pShare.toFixed(1)}%`;
  document.getElementById("emiInterestBar").style.width = `${(100 - pShare).toFixed(1)}%`;

  const waMsg = `Hi Good Will Motors, I checked the EMI for ${vehicle.name} (Down Payment ${formatINR(downPayment)}, ${months} months, est. EMI ${formatINR(emi)}/mo). Please share loan options and exact Bengaluru on-road price.`;
  document.getElementById("emiWhatsAppBtn").href = `https://wa.me/${BRANCHES.adugodi.whatsapp}?text=${encodeURIComponent(waMsg)}`;
}

function updateBranchLiveStatus() {
  // Compute current time in IST (UTC+5:30)
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utcMs + 5.5 * 3600000);
  const minutesNow = ist.getHours() * 60 + ist.getMinutes();

  Object.entries(BRANCHES).forEach(([key, branch]) => {
    const openMins = branch.openHour * 60 + branch.openMinute;
    const closeMins = branch.closeHour * 60 + branch.closeMinute;
    const isOpen = minutesNow >= openMins && minutesNow < closeMins;

    const statusEl = document.querySelector(`[data-branch-status="${key}"]`);
    const dotEl = document.querySelector(`[data-branch-dot="${key}"]`);

    if (statusEl) {
      statusEl.textContent = isOpen ? `Open Now · Closes ${branch.closeText}` : `Closed · Opens 9:30 AM`;
      statusEl.classList.toggle("is-closed", !isOpen);
    }
    if (dotEl) {
      dotEl.classList.toggle("closed", !isOpen);
    }
  });
}

function setActiveBrandFilter(brand) {
  state.brand = brand;
  document.querySelectorAll("#brandFilters .filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.brand === brand);
  });
  renderCatalog();
}

function openModal(mode, preselectVehicleId) {
  const modal = document.getElementById("inquiryModal");
  const title = document.getElementById("modalTitle");
  const typeSelect = document.getElementById("inquiryType");
  const modelSelect = document.getElementById("inquiryModel");
  const form = document.getElementById("inquiryForm");
  const success = document.getElementById("inquirySuccess");

  form.hidden = false;
  success.hidden = true;

  if (mode === "test-ride") {
    title.textContent = "Book a Free Showroom Test Ride";
    typeSelect.value = "Book a Test Ride";
  } else {
    title.textContent = "Get Instant Bengaluru On-Road Quote";
    typeSelect.value = "On-Road Price & Exchange Offer";
  }

  if (preselectVehicleId) {
    modelSelect.value = preselectVehicleId;
  }

  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  const modal = document.getElementById("inquiryModal");
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function bindEvents() {
  document.getElementById("brandFilters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-brand]");
    if (!btn) return;
    setActiveBrandFilter(btn.dataset.brand);
  });

  document.getElementById("categoryFilters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    document.querySelectorAll("#categoryFilters .filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.category === state.category);
    });
    renderCatalog();
  });

  document.getElementById("heroBrandQuickFilter").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-quick-brand]");
    if (!btn) return;
    setActiveBrandFilter(btn.dataset.quickBrand);
    document.getElementById("models").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("vehicleGrid").addEventListener("click", (e) => {
    const emiBtn = e.target.closest("[data-emi-pick]");
    if (emiBtn) {
      document.getElementById("emiVehicleSelect").value = emiBtn.dataset.emiPick;
      updateEMICalculator();
      document.getElementById("finance").scrollIntoView({ behavior: "smooth" });
      return;
    }

    const quoteBtn = e.target.closest("[data-quote-pick]");
    if (quoteBtn) {
      openModal("quote", quoteBtn.dataset.quotePick);
    }
  });

  ["emiVehicleSelect", "downPaymentRange", "tenureRange", "interestRange"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateEMICalculator);
  });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-modal]");
    if (trigger) {
      openModal(trigger.dataset.openModal);
    }
  });

  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  document.getElementById("inquiryModal").addEventListener("click", (e) => {
    if (e.target.id === "inquiryModal") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  const phoneInput = document.getElementById("inquiryPhone");
  phoneInput.addEventListener("input", () => {
    const digitsOnly = phoneInput.value.replace(/\D/g, "").slice(0, 10);
    if (phoneInput.value !== digitsOnly) {
      phoneInput.value = digitsOnly;
    }
    phoneInput.setCustomValidity(
      digitsOnly.length === 10 ? "" : "Please enter a valid 10-digit mobile number."
    );
  });

  document.getElementById("inquiryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const branchKey = document.getElementById("inquiryBranch").value;
    const branch = BRANCHES[branchKey];
    const modelSelect = document.getElementById("inquiryModel");
    const modelLabel = modelSelect.options[modelSelect.selectedIndex].text;
    const name = document.getElementById("inquiryName").value.trim();
    const phone = phoneInput.value.replace(/\D/g, "");
    if (phone.length !== 10) {
      phoneInput.setCustomValidity("Please enter a valid 10-digit mobile number.");
      phoneInput.reportValidity();
      return;
    }
    phoneInput.setCustomValidity("");
    const reqType = document.getElementById("inquiryType").value;

    const msg = `Hello ${branch.name},\nName: ${name}\nMobile: ${phone}\nRequest: ${reqType}\nModel: ${modelLabel}\nPlease share details.`;
    const waUrl = `https://wa.me/${branch.whatsapp}?text=${encodeURIComponent(msg)}`;

    document.getElementById("inquiryForm").hidden = true;
    document.getElementById("inquirySuccess").hidden = false;
    document.getElementById("inquirySuccessText").textContent =
      `Prepared for ${branch.name} (${branch.phoneDisplay}). Click below to send directly on WhatsApp.`;
    document.getElementById("directWhatsAppLink").href = waUrl;
  });

  document.getElementById("resetInquiryBtn").addEventListener("click", () => {
    document.getElementById("inquiryForm").hidden = false;
    document.getElementById("inquirySuccess").hidden = true;
  });

  const menuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  menuBtn.addEventListener("click", () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    menuBtn.setAttribute("aria-expanded", String(isHidden));
  });
  mobileNav.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("yearSpan").textContent = String(new Date().getFullYear());
  populateVehicleSelects();
  renderCatalog();
  updateEMICalculator();
  updateBranchLiveStatus();
  bindEvents();
});
