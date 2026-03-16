const sections = ['hero', 'about', 'skills', 'projects', 'aws-hosting', 'contact'];
const container = document.getElementById('sections-container');

sections.forEach(section => {
  fetch(`sections/${section}.html`)
    .then(response => response.text())
    .then(html => container.insertAdjacentHTML('beforeend', html))
    .catch(err => console.error(`Error loading ${section}:`, err));
});