// steps navigation start
const step1 = document.getElementById('product-step-1');
const step2 = document.getElementById('product-step-2');
const step3 = document.getElementById('product-step-3');

const step1NextBtn = document.getElementById('product-first-step-next-btn');
const step2BackBtn = document.getElementById('product-second-step-back-btn');
const step2NextBtn = document.getElementById('product-second-step-next-btn');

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
// step navigation end

// select reason to use glass
const items = document.querySelectorAll('#product-step-1 .item');
    const inputField = document.getElementById('reason-of-glass');
    items.forEach(item => {
      item.addEventListener('click', () => {
        items.forEach(i => i.classList.remove('step-option-active'));
  
        item.classList.add('step-option-active');
  
        inputField.value = item.id;
        console.log(inputField);

      });
    });



//   for step 2
const stepImageUpload = document.getElementById('step-image-upload');
const fileInput = document.getElementById('file-input');
const stepFileIcon = document.getElementById('step-file-icon');
const uploadedImg = document.getElementById('uploaded-img');
const deleteBtn = document.getElementById('step-img-delete-btn');
const uploadedStepImage = document.querySelector('.uploaded-step-image');
const step2FirstItem = document.getElementById('step-2-first-item');
const prescriptionTypeInput = document.getElementById('prescription-type');
const usedSavePrescription =  document.getElementById('used-save-prescription');
const productSecondStepSubmitBtn =  document.getElementById('product-second-step-submit-btn');
const productSecondStepNextBtn =  document.getElementById('product-second-step-next-btn');

// for step 2 2nd item click
stepImageUpload.addEventListener('click', () => {
  fileInput.click();
});

fileInput.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      uploadedImg.src = e.target.result;
      uploadedImg.style.display = 'block';
      deleteBtn.style.display = 'block';
      stepFileIcon.style.display = 'none';
      step2FirstItem.classList.remove('step-option-active');
      stepImageUpload.classList.add('step-option-active');
      usedSavePrescription.classList.remove('step-option-active');
      prescriptionTypeInput.value="step-image-upload";
      productSecondStepSubmitBtn.style.display='block';
      productSecondStepNextBtn.style.display='none';
    };
    reader.readAsDataURL(file);
  }
});


deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
  fileInput.value = '';
  stepImageUpload.classList.remove('step-option-active');
  step2FirstItem.classList.add('step-option-active');
  prescriptionTypeInput.value="step-2-first-item";
  uploadedImg.style.display = 'none';
  deleteBtn.style.display = 'none';
  stepFileIcon.style.display = 'block';
  productSecondStepSubmitBtn.style.display='none';
  productSecondStepNextBtn.style.display='block';

});

// for step 2 3rd item click
usedSavePrescription.addEventListener('click', ()=>{
    prescriptionTypeInput.value="used-save-prescription";
    usedSavePrescription.classList.add('step-option-active');
    step2FirstItem.classList.remove('step-option-active');
    stepImageUpload.classList.remove('step-option-active');

    uploadedImg.style.display = 'none';
  deleteBtn.style.display = 'none';
  stepFileIcon.style.display = 'block';
  productSecondStepSubmitBtn.style.display='block';
  productSecondStepNextBtn.style.display='none';
})

// for step 2 1st item click
step2FirstItem.addEventListener('click', ()=>{
    prescriptionTypeInput.value="step-2-first-item";
    usedSavePrescription.classList.remove('step-option-active');
    step2FirstItem.classList.add('step-option-active');
    stepImageUpload.classList.remove('step-option-active');

    uploadedImg.style.display = 'none';
  deleteBtn.style.display = 'none';
  stepFileIcon.style.display = 'block';
  productSecondStepSubmitBtn.style.display='none';
  productSecondStepNextBtn.style.display='block';
})
