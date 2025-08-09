const dropdownButtons = document.querySelectorAll(".home-category-dropdown-btn");
const categoryLists = document.querySelectorAll(".home-categories-list");

// Toggle dropdowns and ensure only one is open at a time
dropdownButtons.forEach((button, index) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation(); // Prevent immediate closure
    closeAllDropdowns(); // Close other dropdowns

    const dropdown = categoryLists[index];
    dropdown.classList.toggle("open");

    // Adjust dropdown position dynamically
    adjustDropdownPosition(button, dropdown);
  });
});

// Close all dropdowns if clicked outside
document.addEventListener("click", (event) => {
  if (![...dropdownButtons].some((btn) => btn.contains(event.target))) {
    closeAllDropdowns();
  }
});

// Function to close all dropdowns
function closeAllDropdowns() {
  categoryLists.forEach((list) => list.classList.remove("open"));
}

// Function to adjust dropdown position to prevent overflow
function adjustDropdownPosition(button, dropdown) {
  const dropdownRect = dropdown.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  if (dropdownRect.bottom > windowHeight) {
    dropdown.style.top = 'auto'; // Reset top positioning
    dropdown.style.bottom = `100%`; // Position above the button
  } else {
    dropdown.style.top = '65px'; // Maintain default position below button
    dropdown.style.bottom = 'auto'; // Reset bottom positioning
  }
}
