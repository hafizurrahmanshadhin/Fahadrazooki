// Initialize Flatpickr on the input field
const dateInput = document.querySelector('.date-input-content');
const flatpickrInstance = flatpickr(dateInput, {
  dateFormat: "Y-m-d",
});


document.querySelector('.select-date-container').addEventListener('click', function() {
  flatpickrInstance.open();
});


// booking slot item
const slotItems = document.querySelectorAll('.slot-item');
  const hiddenInput = document.getElementById('booking-slot');

  slotItems.forEach(item => {
    item.addEventListener('click', function() {
      slotItems.forEach(slot => slot.classList.remove('slot-active-item'));

      this.classList.add('slot-active-item');

      hiddenInput.value = this.id;
    });
  });