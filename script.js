
document.querySelector('#menu-toggle').addEventListener('click', () => {
  document.querySelector('#nav-menu').classList.toggle('active');
});

// Enable dropdowns on mobile
document.querySelectorAll('.dropdown-parent').forEach(item => {
  item.addEventListener('click', e => {
    // Only run on mobile screens
    if (window.innerWidth <= 768) {
      e.preventDefault();
      item.classList.toggle('open');
    }
  });
});








  
// 🚀 Support My Work!  
// 👉 Subscribe on YouTube: https://www.youtube.com/@CodeWeb_0  
// 🎥 Get more HTML, CSS & JavaScript projects and tutorials.  

// Thank you for visiting ❤️  
