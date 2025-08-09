// steps navigation start
const step1 = document.getElementById('product-step-1');
const step2 = document.getElementById('product-step-2');
const step3 = document.getElementById('product-step-3');

const step1NextBtn = document.getElementById('product-first-step-next-btn');
const step2BackBtn = document.getElementById('product-second-step-back-btn');
const step2NextBtn = document.getElementById('product-second-step-next-btn');
const step3BackBtn = document.getElementById('product-third-step-back-btn');

step1NextBtn.addEventListener('click', ()=>{
    step1.style.display='none';
    step2.style.display='block';
})
step2BackBtn.addEventListener('click', ()=>{
    step2.style.display='none';
    step1.style.display='block';
})
step2NextBtn.addEventListener('click', ()=>{
    step2.style.display='none';
    step3.style.display='block';
})
step3BackBtn.addEventListener('click', ()=>{
    step3.style.display='none';
    step2.style.display='block';
})

// select lens type
const checkboxes = document.querySelectorAll('.type-form-check-input');
      const hiddenInput = document.getElementById('selected-lense-type');
    
      checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
          checkboxes.forEach(box => box.checked = false);
          this.checked = true;
    
          hiddenInput.value = this.dataset.lens;
          console.log(hiddenInput);
        });
});

// select lens brand
const brandCheckboxes = document.querySelectorAll('.brand-form-check-input');
      const brandHiddenInput = document.getElementById('selected-lense-brand');
    
      brandCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            brandCheckboxes.forEach(box => box.checked = false);
          this.checked = true;
    
          brandHiddenInput.value = this.dataset.lens;
          console.log(brandHiddenInput);
        });
});