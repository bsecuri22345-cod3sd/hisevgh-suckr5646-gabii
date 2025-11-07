// Generate a random alphanumeric string for URL
function generateRandomPath(length = 32) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Create unique URL for this visitor
const randomPath = generateRandomPath();
const uniqueUrl = `${window.location.origin}/${randomPath}`;
document.getElementById('visitor_url').value = uniqueUrl;

// Example Formspree endpoints (primary + backups)
const endpoints = [
  "https://formspree.io/f/mnngwrkq",        // primary
  "https://formspree.io/f/backup1endpoint", // backup
  "https://formspree.io/f/backup2endpoint"  // backup
];

// Submit form to all endpoints (failsafe)
function submitForm(formData) {
  endpoints.forEach(url => {
    fetch(url, {
      method: "POST",
      body: formData,
      headers: { "Accept": "application/json" }
    }).catch(err => console.error("Failed to send to", url, err));
  });
  alert("Your message was sent!");
}

// Attach submit event
const form = document.getElementById("contactForm");
form.addEventListener("submit", function(e) {
  e.preventDefault();
  const formData = new FormData(form);
  submitForm(formData);
});
