// ── NAV SCROLL
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }
});

// ── HAMBURGER MENU
function toggleMenu() { 
  const menu = document.getElementById('mobileMenu');
  if (menu) menu.classList.toggle('open'); 
}

function closeMenu() { 
  const menu = document.getElementById('mobileMenu');
  if (menu) menu.classList.remove('open'); 
}

// ── FADE IN OBSERVER
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { 
    if (e.isIntersecting) { 
      e.target.classList.add('visible'); 
    } 
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ============================================
// PROFILE PHOTO - WITH LOCALSTORAGE
// ============================================
function saveProfilePhoto(imageData) {
  try {
    localStorage.setItem('profilePhoto', imageData);
    console.log('Profile photo saved successfully');
  } catch(e) {
    console.error('Failed to save profile photo:', e);
  }
}

function loadProfilePhoto() {
  try {
    const savedPhoto = localStorage.getItem('profilePhoto');
    if (savedPhoto) {
      const heroImg = document.getElementById('heroImg');
      const photoPlaceholder = document.getElementById('photoPlaceholder');
      
      if (heroImg && photoPlaceholder) {
        heroImg.src = savedPhoto;
        heroImg.classList.add('loaded');
        photoPlaceholder.style.display = 'none';
        console.log('Profile photo loaded successfully');
      }
    }
  } catch(e) {
    console.error('Failed to load profile photo:', e);
  }
}

const photoInput = document.getElementById('photo-input');
if (photoInput) {
  photoInput.addEventListener('change', function(e) {
    if (!this.files || !this.files[0]) return;
    
    const file = this.files[0];
    const reader = new FileReader();
    
    reader.onload = function(evt) {
      const imageData = evt.target.result;
      saveProfilePhoto(imageData);
      
      const heroImg = document.getElementById('heroImg');
      const photoPlaceholder = document.getElementById('photoPlaceholder');
      
      if (heroImg && photoPlaceholder) {
        heroImg.src = imageData;
        heroImg.classList.add('loaded');
        photoPlaceholder.style.display = 'none';
      }
    };
    
    reader.onerror = function() {
      console.error('Error reading file');
      alert('Error uploading photo. Please try again.');
    };
    
    reader.readAsDataURL(file);
  });
}

loadProfilePhoto();

// ============================================
// CERTIFICATE IMAGES - WITH LOCALSTORAGE
// ============================================
function saveCertificateImage(index, imageData) {
  try {
    localStorage.setItem('certificate_image_' + index, imageData);
    console.log('Certificate ' + index + ' saved successfully');
    return true;
  } catch(e) {
    console.error('Failed to save certificate:', e);
    if (e.name === 'QuotaExceededError') {
      alert('Image too large! Please use an image under 2MB.');
    }
    return false;
  }
}

function loadCertificateImage(index) {
  try {
    const savedImage = localStorage.getItem('certificate_image_' + index);
    if (savedImage && savedImage !== 'undefined') {
      const imgElement = document.getElementById('certImg' + index);
      const placeholder = document.getElementById('certPlaceholder' + index);
      
      if (imgElement && placeholder) {
        imgElement.src = savedImage;
        imgElement.classList.add('loaded');
        placeholder.style.display = 'none';
        console.log('Certificate ' + index + ' loaded successfully');
        return true;
      }
    }
  } catch(e) {
    console.error('Failed to load certificate:', e);
  }
  return false;
}

window.loadCertImg = function(index, inputElement) {
  console.log('Upload triggered for certificate', index);
  
  if (!inputElement || !inputElement.files || !inputElement.files[0]) {
    console.log('No file selected');
    return;
  }
  
  const file = inputElement.files[0];
  const reader = new FileReader();
  
  reader.onload = function(evt) {
    const imageData = evt.target.result;
    const saved = saveCertificateImage(index, imageData);
    
    if (saved) {
      const imgElement = document.getElementById('certImg' + index);
      const placeholder = document.getElementById('certPlaceholder' + index);
      
      if (imgElement && placeholder) {
        imgElement.src = imageData;
        imgElement.classList.add('loaded');
        placeholder.style.display = 'none';
        console.log('Certificate ' + index + ' displayed successfully');
      }
    }
  };
  
  reader.onerror = function() {
    console.error('Error reading certificate file');
    alert('Error uploading certificate. Please try again.');
  };
  
  reader.readAsDataURL(file);
};

function loadAllCertificatesOnStart() {
  console.log('Loading all certificates...');
  loadCertificateImage(0);
}

window.saveCertText = function(index, field, value) {
  try {
    localStorage.setItem('certificate_text_' + index + '_' + field, value);
    console.log('Certificate text saved:', index, field, value);
  } catch(e) {
    console.error('Failed to save certificate text:', e);
  }
};

function loadCertificateTexts() {
  for (let i = 0; i <= 20; i++) {
    const title = localStorage.getItem('certificate_text_' + i + '_title');
    const org = localStorage.getItem('certificate_text_' + i + '_org');
    const year = localStorage.getItem('certificate_text_' + i + '_year');
    
    if (title) {
      const titleEl = document.getElementById('certImg' + i)?.closest('.cert-card')?.querySelector('h3');
      if (titleEl) titleEl.innerText = title;
    }
    if (org) {
      const orgEl = document.getElementById('certImg' + i)?.closest('.cert-card')?.querySelector('p');
      if (orgEl) orgEl.innerText = org;
    }
    if (year) {
      const yearEl = document.getElementById('certImg' + i)?.closest('.cert-card')?.querySelector('.cert-year');
      if (yearEl) yearEl.innerText = year;
    }
  }
}

// ============================================
// MOCKUP IMAGE UPLOAD FOR PROJECTS (13 PHOTOS)
// ============================================
window.uploadMockupImage = function(project, index, inputElement) {
  if (!inputElement.files || !inputElement.files[0]) return;
  
  const file = inputElement.files[0];
  const reader = new FileReader();
  
  reader.onload = function(evt) {
    const imageData = evt.target.result;
    
    // Save to localStorage
    localStorage.setItem(project + '_mockup_' + index, imageData);
    
    // Display the image
    const imgElement = document.getElementById(project + 'Img' + index);
    const placeholder = document.getElementById(project + 'Placeholder' + index);
    
    if (imgElement && placeholder) {
      imgElement.src = imageData;
      imgElement.classList.add('loaded');
      placeholder.style.display = 'none';
      console.log(project + ' mockup ' + index + ' uploaded successfully');
    }
  };
  
  reader.readAsDataURL(file);
}

// Load all saved mockup images
function loadAllMockupImages() {
  // Load Fitness App mockups (0-12) - 13 photos
  for (let i = 0; i <= 12; i++) {
    const savedImage = localStorage.getItem('fitness_mockup_' + i);
    if (savedImage) {
      const imgElement = document.getElementById('fitnessImg' + i);
      const placeholder = document.getElementById('fitnessPlaceholder' + i);
      if (imgElement && placeholder) {
        imgElement.src = savedImage;
        imgElement.classList.add('loaded');
        placeholder.style.display = 'none';
      }
    }
  }
  
  // Load Practice Project mockups (0-2)
  for (let i = 0; i <= 2; i++) {
    const savedImage = localStorage.getItem('practice_mockup_' + i);
    if (savedImage) {
      const imgElement = document.getElementById('practiceImg' + i);
      const placeholder = document.getElementById('practicePlaceholder' + i);
      if (imgElement && placeholder) {
        imgElement.src = savedImage;
        imgElement.classList.add('loaded');
        placeholder.style.display = 'none';
      }
    }
  }
}

// ============================================
// CONTACT FORM HANDLER
// ============================================
window.handleSubmit = function(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  const originalText = btn.textContent;
  btn.textContent = 'Sending…'; 
  btn.disabled = true;
  
  setTimeout(() => {
    const successDiv = document.getElementById('formSuccess');
    if (successDiv) {
      successDiv.style.display = 'block';
      setTimeout(() => {
        successDiv.style.display = 'none';
      }, 5000);
    }
    
    btn.textContent = originalText; 
    btn.disabled = false;
    e.target.reset();
  }, 1200);
  
  return false;
};

// ============================================
// RESUME DOWNLOAD
// ============================================
window.downloadResume = function(e) {
  e.preventDefault();
  // This will download the PDF if it exists in the same folder
  window.location.href = 'Elueche_Chisom_Victory_CV.pdf';
};

// ============================================
// DARK MODE TOGGLE
// ============================================
const themeToggle = document.getElementById('themeToggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark-mode');
} else if (savedTheme === 'light') {
  document.body.classList.remove('dark-mode');
} else if (prefersDarkScheme.matches) {
  document.body.classList.add('dark-mode');
}

// Toggle theme when button is clicked
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
  });
}

// Mobile theme toggle
window.toggleMobileTheme = function() {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
};

// ============================================
// INITIALIZE EVERYTHING
// ============================================
function init() {
  console.log('Initializing...');
  loadAllCertificatesOnStart();
  loadCertificateTexts();
  loadAllMockupImages();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

console.log('Script loaded successfully!');