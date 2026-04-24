// ── NAV SCROLL
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
});

// ── HAMBURGER MENU
function toggleMenu() { 
  document.getElementById('mobileMenu').classList.toggle('open'); 
}

function closeMenu() { 
  document.getElementById('mobileMenu').classList.remove('open'); 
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

// ── PHOTO UPLOAD
document.getElementById('photo-input').addEventListener('change', function() {
  if (!this.files[0]) return;
  const url = URL.createObjectURL(this.files[0]);
  const img = document.getElementById('heroImg');
  img.src = url;
  img.classList.add('loaded');
  document.getElementById('photoPlaceholder').style.display = 'none';
});

// ── CERTIFICATE IMAGE UPLOAD
function loadCertImg(idx, input) {
  if (!input.files[0]) return;
  const url = URL.createObjectURL(input.files[0]);
  const img = document.getElementById('certImg' + idx);
  img.src = url; 
  img.classList.add('loaded');
  document.getElementById('certPlaceholder' + idx).style.display = 'none';
}

// ── ADD NEW CERTIFICATE CARD
let certCount = 1;

function addCertCard() {
  const idx = certCount++;
  const card = document.createElement('div');
  card.className = 'cert-card';
  card.innerHTML = `
    <div class="cert-image">
      <img class="cert-img-tag" id="certImg${idx}" alt="Certificate">
      <div class="cert-img-placeholder" id="certPlaceholder${idx}">
        <svg width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="14" rx="2"/><path d="M8 6V4a2 2 0 014 0v2"/><circle cx="12" cy="13" r="2"/></svg>
        <p>Certificate image</p>
        <label class="cert-upload-btn" for="certUpload${idx}">Upload Image</label>
      </div>
      <input type="file" id="certUpload${idx}" accept="image/*" style="display:none" onchange="loadCertImg(${idx}, this)">
    </div>
    <div class="cert-body">
      <h3 contenteditable="true" style="outline:none">Certificate Title</h3>
      <p contenteditable="true" style="outline:none">Issuing Organization</p>
      <span class="cert-year" contenteditable="true" style="outline:none">2025</span>
    </div>`;
  
  const addBtn = document.getElementById('addCertCard');
  document.getElementById('certGrid').insertBefore(card, addBtn);
}

// ── CONTACT FORM HANDLER
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  btn.textContent = 'Sending…'; 
  btn.disabled = true;
  
  setTimeout(() => {
    document.getElementById('formSuccess').style.display = 'block';
    btn.textContent = 'Send Message →'; 
    btn.disabled = false;
    e.target.reset();
    setTimeout(() => { 
      document.getElementById('formSuccess').style.display = 'none'; 
    }, 5000);
  }, 1200);
}

// ── RESUME DOWNLOAD (placeholder)
function downloadResume(e) {
  e.preventDefault();
  alert('📄 Please add your resume file (PDF) to this folder and update the download link in the code.\n\nExample: replace alert with:\nwindow.location.href = "resume.pdf";');
}