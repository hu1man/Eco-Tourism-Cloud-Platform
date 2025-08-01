// ETCP Discovery Hub - Filter Interactivity (Fake)
// Add/remove 'active' class on filter icons, and fake filter dropdowns

document.querySelectorAll('.filter-icon').forEach(icon => {
  icon.addEventListener('click', () => {
    document.querySelectorAll('.filter-icon').forEach(i => i.classList.remove('active'));
    icon.classList.add('active');
    // In a real app, filter the grid here
  });
});

// Optionally, handle dropdown changes (fake)
document.querySelectorAll('.filters select').forEach(sel => {
  sel.addEventListener('change', () => {
    // In a real app, filter the grid here
  });
});
