
import { destinations } from "./data.js";

// ======================================
// 1. MOBILE NAVIGATION
// ======================================

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    siteNav.classList.remove("nav-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Open navigation menu" : "Close navigation menu"
    );

    siteNav.classList.toggle("nav-open", !isOpen);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" &&
        menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuToggle.focus();
    }
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });
}

// ======================================
// 2. DESTINATION CARD CREATOR
// ======================================

const formatPrice = (price) => {
  return `KSh ${price.toLocaleString("en-KE")}`;
};

function createDestinationCard(destination) {
  const card = document.createElement("article");
  card.className = "destination-card";

  // Static HTML structure only. Destination data is added below.
  card.innerHTML = `
    <img class="destination-image" alt="">
    <div class="card-content">
      <span class="availability-badge"></span>
      <p class="card-region"></p>
      <h3 class="card-title"></h3>
      <p class="card-description"></p>
      <p class="card-price"></p>
      <p class="card-total"></p>
      <a class="card-booking-link" href="contact.html">Book now</a>
    </div>
  `;

  // Add data safely using textContent and element properties.
  const image = card.querySelector(".destination-image");
  image.src = destination.image;
  image.alt = destination.imageAlt;
  image.loading = "lazy";

  card.querySelector(".card-title").textContent = destination.name;
  card.querySelector(".card-region").textContent =
    destination.region.replace("-", " ").toUpperCase();

  card.querySelector(".card-description").textContent =
    destination.description;

  card.querySelector(".card-price").textContent =
    `${formatPrice(destination.pricePerNight)} per night`;

  const totalCost = destination.pricePerNight * destination.nights;

  card.querySelector(".card-total").textContent =
    `${destination.nights} nights: ${formatPrice(totalCost)}`;

  const badge = card.querySelector(".availability-badge");

  if (destination.isAvailable) {
    badge.textContent = "Available";
    badge.classList.add("available");
  } else {
    badge.textContent = "Sold out";
    badge.classList.add("sold-out");
  }

  const bookingLink = card.querySelector(".card-booking-link");

  if (destination.isAvailable) {
    bookingLink.href =
      `contact.html?destination=${encodeURIComponent(destination.name)}`;
    bookingLink.textContent = "Book now";
    bookingLink.classList.remove("disabled-link");
  } else {
    bookingLink.removeAttribute("href");
    bookingLink.textContent = "Currently unavailable";
    bookingLink.classList.add("disabled-link");
    bookingLink.setAttribute("aria-disabled", "true");
    bookingLink.setAttribute("tabindex", "-1");
  }

  return card;
}

// ======================================
// 3. HOME PAGE DESTINATIONS
// ======================================

const homeGrid = document.querySelector("#home-destination-grid");

if (homeGrid) {
  homeGrid.replaceChildren();

  for (const destination of destinations) {
    homeGrid.appendChild(createDestinationCard(destination));
  }
}

// ======================================
// 4. DESTINATIONS PAGE SEARCH & FILTER
// ======================================

const destinationGrid = document.querySelector("#destination-grid");
const searchInput = document.querySelector("#destination-search");
const filterContainer = document.querySelector("#region-filters");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");

if (
  destinationGrid &&
  searchInput &&
  filterContainer &&
  resultCount &&
  emptyState
) {
  let activeRegion = "all";
  let searchTerm = "";

  function renderDestinations() {
    const filteredDestinations = destinations.filter((destination) => {
      const matchesRegion =
        activeRegion === "all" || destination.region === activeRegion;

      const matchesSearch =
        destination.name.toLowerCase().includes(searchTerm);

      return matchesRegion && matchesSearch;
    });

    destinationGrid.replaceChildren();

    for (const destination of filteredDestinations) {
      destinationGrid.appendChild(createDestinationCard(destination));
    }

    const count = filteredDestinations.length;

    resultCount.textContent =
      count === 1
        ? "1 destination found."
        : `${count} destinations found.`;

    emptyState.hidden = count !== 0;
    destinationGrid.hidden = count === 0;
  }

  // Search as the user types.
  searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value.trim().toLowerCase();
    renderDestinations();
  });

  // One event listener handles all filter buttons.
  filterContainer.addEventListener("click", (event) => {
    const clickedButton = event.target.closest("button[data-region]");

    if (!clickedButton) return;

    activeRegion = clickedButton.dataset.region;

    const filterButtons = filterContainer.querySelectorAll(
      "button[data-region]"
    );

    for (const button of filterButtons) {
      const isActive = button === clickedButton;

      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    }

    renderDestinations();
  });

  renderDestinations();
}

// ======================================
// 5. CONTACT FORM VALIDATION
// ======================================

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const nameInput = document.querySelector("#full-name");
  const emailInput = document.querySelector("#email");
  const messageInput = document.querySelector("#message");
  const formStatus = document.querySelector("#form-status");

  const fields = [
    {
      input: nameInput,
      error: document.querySelector("#name-error")
    },
    {
      input: emailInput,
      error: document.querySelector("#email-error")
    },
    {
      input: messageInput,
      error: document.querySelector("#message-error")
    }
  ];

  function showError(input, errorElement, message) {
    errorElement.textContent = message;
    input.setAttribute("aria-invalid", "true");
  }

  function clearError(input, errorElement) {
    errorElement.textContent = "";
    input.setAttribute("aria-invalid", "false");
  }

  function validateField(input, errorElement) {
    const value = input.value.trim();

    if (input === nameInput) {
      if (!value) {
        showError(input, errorElement, "Please enter your full name.");
        return false;
      }
    }

    if (input === emailInput) {
      if (!value) {
        showError(input, errorElement, "Please enter your email address.");
        return false;
      }

      if (!value.includes("@")) {
        showError(input, errorElement, "Please enter a valid email containing @.");
        return false;
      }
    }

    if (input === messageInput) {
      if (!value) {
        showError(input, errorElement, "Please enter your message.");
        return false;
      }

      if (value.length < 20) {
        showError(input, errorElement, "Your message must contain at least 20 characters.");
        return false;
      }
    }

    clearError(input, errorElement);
    return true;
  }

  // Clear an error as the user corrects a field.
  for (const field of fields) {
    field.input.addEventListener("input", () => {
      validateField(field.input, field.error);
      formStatus.textContent = "";
    });
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formStatus.textContent = "";

    let firstInvalidField = null;
    let formIsValid = true;

    for (const field of fields) {
      const isValid = validateField(field.input, field.error);

      if (!isValid) {
        formIsValid = false;

        if (!firstInvalidField) {
          firstInvalidField = field.input;
        }
      }
    }

    if (!formIsValid) {
      firstInvalidField.focus();
      formStatus.textContent = "Please correct the highlighted fields.";
      return;
    }

    contactForm.reset();

    for (const field of fields) {
      clearError(field.input, field.error);
    }

    formStatus.textContent =
      "Thank you! Your inquiry has passed validation.";

    formStatus.classList.add("success-message");
  });

  // Preselect a destination when arriving from a destination card.
  const params = new URLSearchParams(window.location.search);
  const requestedDestination = params.get("destination");
  const destinationSelect = document.querySelector("#destination");

  if (requestedDestination && destinationSelect) {
    const matchingOption = Array.from(destinationSelect.options).find(
      (option) => option.value === requestedDestination
    );

    if (matchingOption) {
      destinationSelect.value = requestedDestination;
    }
  }
}
