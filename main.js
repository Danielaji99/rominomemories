// Wait for the page to fully load before running any code
document.addEventListener("DOMContentLoaded", function () {
  console.log("Website loaded successfully!");

  // VIEWPORT & DEVICE DETECTION
  function logViewportInfo() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const orientation = width > height ? "landscape" : "portrait";

    console.log(`📱 Viewport: ${width}x${height} (${orientation})`);
  }

  logViewportInfo();

  window.addEventListener("resize", logViewportInfo);
  window.addEventListener("orientationchange", function () {
    setTimeout(logViewportInfo, 100); // Small delay for accurate measurement
  });

  // TAB NAVIGATION FUNCTIONALITY

  const navButtons = document.querySelectorAll(".nav-btn");

  const tabContents = document.querySelectorAll(".tab-content");

  navButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      // Create ripple effect
      createRipple(e, this);

      // Get the tab name from the data-tab attribute
      const tabName = this.getAttribute("data-tab");

      // Remove 'active' class from all buttons
      navButtons.forEach((btn) => btn.classList.remove("active"));

      // Add 'active' class to clicked button
      this.classList.add("active");

      // Hide all tab contents
      tabContents.forEach((content) => content.classList.remove("active"));

      // Show the selected tab content
      const selectedTab = document.getElementById(tabName + "-tab");
      if (selectedTab) {
        selectedTab.classList.add("active");
      }

      // Optional: Add haptic feedback on mobile (if supported)
      if ("vibrate" in navigator) {
        navigator.vibrate(10); // Very subtle vibration
      }

      console.log(`Switched to ${tabName} tab`);
    });
  });

  // RIPPLE EFFECT FUNCTION

  function createRipple(event, element) {
    const ripple = document.createElement("span");
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    ripple.classList.add("ripple");

    element.appendChild(ripple);

    // Remove ripple after animation
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }

  // MODAL FUNCTIONALITY
  const modal = document.getElementById("photo-modal");
  const modalBackdrop = document.querySelector(".modal-backdrop");
  const modalClose = document.querySelector(".modal-close");
  const modalImage = document.getElementById("modal-image");
  const modalHeading = document.getElementById("modal-heading");
  const modalDescription = document.getElementById("modal-description");
  const modalSnippet = document.getElementById("modal-snippet");

  // Get all photo cards
  const photoCards = document.querySelectorAll(".photo-card");

  // Function to open modal
  function openModal(card) {
    // Get data from the clicked card
    const imageSrc = card.getAttribute("data-image");
    const heading = card.getAttribute("data-heading");
    const description = card.getAttribute("data-description");
    const snippet = card.getAttribute("data-snippet");

    // Update modal content
    modalImage.src = imageSrc;
    modalImage.alt = heading;
    modalHeading.textContent = heading;
    modalDescription.textContent = description;
    modalSnippet.textContent = snippet;

    // Show modal
    modal.classList.add("active");

    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";

    console.log("Modal opened:", heading);
  }

  // Function to close modal
  function closeModal() {
    modal.classList.remove("active");

    // Re-enable body scroll
    document.body.style.overflow = "";

    console.log("Modal closed");
  }

  // Add click event to each photo card
  photoCards.forEach((card) => {
    card.addEventListener("click", function () {
      openModal(this);
    });
  });

  // Close modal when clicking close button
  modalClose.addEventListener("click", closeModal);

  // Close modal when clicking backdrop
  modalBackdrop.addEventListener("click", closeModal);

  // Close modal when pressing Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
});
