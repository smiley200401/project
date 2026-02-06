function showSection(id) {
  const sections = document.querySelectorAll('.card');
  sections.forEach(section => {
    section.classList.add('hidden');
  });

  document.getElementById(id).classList.remove('hidden');
}
