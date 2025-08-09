document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector("nav.navbar");

  if (navbar) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 500) {
        navbar.classList.add("sticky");
      } else {
        navbar.classList.remove("sticky");
      }
    });
  }
});

const handleHamburgerMenu = () => {
  document.querySelector(".hamburger").addEventListener("click", () => {
    document.querySelector(".mobile-nav").classList.toggle("show");
  });
};

handleHamburgerMenu();

const handlerFreyeSpecialsTab = () => {
  const tabs = document.querySelectorAll(".freye-specials-tab");
  tabs.forEach((tabItem) => {
    tabItem.addEventListener("click", () => {
      tabs.forEach((tab) => tab.classList.remove("freye-specials-tab-active"));

      tabItem.classList.add("freye-specials-tab-active");

      console.log(`Active Tab: ${tabItem.textContent}`);
    });
  });
};

handlerFreyeSpecialsTab();

const rangeMin = document.getElementById("rangeMin");
const rangeMax = document.getElementById("rangeMax");
const minValueSpan = document.getElementById("minValue");
const maxValueSpan = document.getElementById("maxValue");

// Ensure that min and max ranges don't overlap
const updateRangeValues = () => {
  const minValue = parseInt(rangeMin.value);
  const maxValue = parseInt(rangeMax.value);

  if (minValue > maxValue - 50) {
    rangeMin.value = maxValue - 50; // Maintain a 50 value gap
  }
  if (maxValue < minValue + 50) {
    rangeMax.value = minValue + 50; // Maintain a 50 value gap
  }

  // Update the displayed min and max values
  minValueSpan.textContent = `$${rangeMin.value}`;
  maxValueSpan.textContent = `$${rangeMax.value}+`;

  console.log(`Min Value: $${rangeMin.value}, Max Value: $${rangeMax.value}`);
};

// Event listeners for both range inputs
if (rangeMin && rangeMax) {
  rangeMin.addEventListener("input", updateRangeValues);
  rangeMax.addEventListener("input", updateRangeValues);

  // Initial display update
  updateRangeValues();
}

const handleAddToFavourite = () => {
  const favouriteItems = document.querySelectorAll(".add-to-favourite");

  favouriteItems.forEach((item) => {
    item.addEventListener("click", () => {
      item.classList.toggle("favourite-product");
      console.log("Clicked! Favourite product updated.");
    });
  });
};

handleAddToFavourite();

// tarek js start from here

// Function for PIN box validation
function initializePinBoxes() {
  const pinBoxes = document.querySelectorAll(".pin-box");

  // Move to the next box when inputting values
  pinBoxes.forEach((box, index) => {
    box.addEventListener("input", () => {
      if (box.value.length === 1 && index < 3) {
        pinBoxes[index + 1].focus();
      }
    });

    // Move to the previous box on backspace
    box.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && index > 0 && box.value === "") {
        pinBoxes[index - 1].focus();
      }
    });
  });

  // Handle pasting of PIN
  pinBoxes[0].addEventListener("paste", (e) => {
    const pastedData = e.clipboardData.getData("text");
    const pinArray = pastedData.split("");

    pinBoxes.forEach((box, idx) => {
      if (pinArray[idx]) {
        box.value = pinArray[idx];
      }
    });
  });
}

// Function for initializing Flatpickr
function initializeFlatpickr() {
  // Initialize Flatpickr for Date Picker
  flatpickr("#date", {
    dateFormat: "Y-m-d",
    minDate: "today",
  });

  // Initialize Flatpickr for Time Picker
  flatpickr("#time", {
    enableTime: true,
    noCalendar: true,
    dateFormat: "H:i",
    time_24hr: true,
  });
}

// Call the functions based on the page
document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector(".pin-box")) {
    initializePinBoxes(); // For the page that has PIN boxes
  }

  if (document.querySelector("#date") || document.querySelector("#time")) {
    initializeFlatpickr(); // For the page that has date/time pickers
  }
});

// increase decrease
function increaseValue() {
  var value = parseInt(document.getElementById("number").value, 10);
  value = isNaN(value) ? 0 : value;
  value++;
  document.getElementById("number").value = value;
}

function decreaseValue() {
  var value = parseInt(document.getElementById("number").value, 10);
  value = isNaN(value) ? 0 : value;
  value < 1 ? (value = 1) : "";
  value--;
  document.getElementById("number").value = value;
}

// accordion and checked js for order summary

document.addEventListener("DOMContentLoaded", function () {
  const checkboxes = document.querySelectorAll(".address-checkbox");

  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", function () {
      const accordionContent =
        this.closest(".address-type").querySelector(".accordion-content");

      if (this.checked) {
        accordionContent.style.display = "block";
      } else {
        accordionContent.style.display = "none";
      }
    });

    // Automatically expand the checked section on page load
    if (checkbox.checked) {
      const accordionContent = checkbox
        .closest(".address-type")
        .querySelector(".accordion-content");
      accordionContent.style.display = "block";
    }
  });
});

const handleProductDetailsSlider = () => {
  // Get all thumbnails and the main display image
  const thumbnails = document.querySelectorAll(".thumbnail");
  const displayImage = document.getElementById("display-image");

  // Loop over each thumbnail and add click event listener
  thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {
      // Add 'hidden' class to fade out the main image
      displayImage.classList.add("hidden");

      // Wait for the fade-out transition (500ms), then switch the image
      displayImage.src = thumbnail.src;
      displayImage.classList.remove("hidden");
    });
  });
};

handleProductDetailsSlider();

const handleBannerSlider = () => {
  const divs = document.querySelectorAll(".banner-slider-wrapper div");
  let currentIndex = 0;

  function autoSlide() {
    divs[currentIndex].classList.remove("banner-active");
    currentIndex = (currentIndex + 1) % divs.length;
    divs[currentIndex].classList.add("banner-active");
  }

  // Change the active div every 3 seconds
  setInterval(autoSlide, 2000);
};

handleBannerSlider();

// const handleCategoryDropdown = () => {
//   const button = document.querySelector(".dropdown-button");
//   const menu = document.querySelector(".dropdown-menu");

//   button.addEventListener("click", () => {
//     menu.classList.toggle("show");
//     adjustDropdownPosition(menu);
//   });

//   window.addEventListener("resize", () => adjustDropdownPosition(menu));

//   function adjustDropdownPosition(menu) {
//     const rect = menu.getBoundingClientRect();
//     const windowHeight = window.innerHeight;
//     const windowWidth = window.innerWidth;

//     if (rect.bottom > windowHeight) {
//       menu.style.top = "auto";
//       menu.style.bottom = "100%";
//     } else {
//       menu.style.top = "100%";
//       menu.style.bottom = "auto";
//     }

//     if (rect.right > windowWidth) {
//       menu.style.left = "auto";
//       menu.style.right = "0";
//     } else {
//       menu.style.left = "0";
//       menu.style.right = "auto";
//     }
//   }
// };

// handleCategoryDropdown();

const handleLanguageDropdown = () => {
  const languageDropdown = document.getElementById("languageDropdown");
  const dropdownItems = document.querySelectorAll(".dropdown-item");

  dropdownItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      e.preventDefault();
      const selectedLang = this.getAttribute("data-lang");
      const flagIcon = this.querySelector("img").src;
      const languageText = this.textContent.trim();

      // Update button with the selected language and flag
      languageDropdown.innerHTML = `<img src="${flagIcon}" alt="${languageText}" class="flag-icon"> ${languageText}`;
    });
  });
};

handleLanguageDropdown();

document.addEventListener("DOMContentLoaded", function () {
  AOS.init({
    once: true,
  });
});

// const handleFilterSidebar = () => {
//   const sidebar = document.getElementById("filter-wrapper-sidebar");
//   const openBtn = document.getElementById("filter-open-btn");
//   const closeBtn = document.getElementById("filter-close-btn");
//   const overlay = document.getElementById("overlay");

//   console.log(openBtn);

//   openBtn.addEventListener("click", function () {
//     sidebar.classList.add("filter-sidebar-active");
//     overlay.classList.add("overlay-active");
//     document.body.classList.add("body-no-scroll");
//   });

//   closeBtn.addEventListener("click", function () {
//     sidebar.classList.remove("filter-sidebar-active");
//     overlay.classList.remove("overlay-active");
//     document.body.classList.remove("body-no-scroll");
//   });

//   overlay.addEventListener("click", closeSidebar);
// };

// handleFilterSidebar();

const handleMobileAccordion = () => {
  // Function to handle accordion toggle
  document.querySelectorAll(".mobile-accordion-header").forEach((header) => {
    header.addEventListener("click", function () {
      const targetId = this.getAttribute("data-accordion");
      const targetContent = document.getElementById(targetId);

      // Close other main accordion items
      if (!this.closest(".mobile-nested-accordion")) {
        document
          .querySelectorAll("#mainMobileAccordion .mobile-accordion-content")
          .forEach((content) => {
            if (content !== targetContent) {
              content.style.display = "none";
            }
          });
      }

      // Close other nested accordion items
      const nestedAccordion = this.closest(".mobile-nested-accordion");
      if (nestedAccordion) {
        nestedAccordion
          .querySelectorAll(".mobile-accordion-content")
          .forEach((content) => {
            if (content !== targetContent) {
              content.style.display = "none";
            }
          });
      }

      // Toggle the current item's content
      targetContent.style.display =
        targetContent.style.display === "block" ? "none" : "block";
    });
  });
};

handleMobileAccordion();
