import { DropdownLink } from "./src/components/dropdown-link.js";

document.querySelectorAll('.section-header').forEach(header => {
  header.addEventListener('click', function () {
    const section = this.dataset.section;
    const content = document.getElementById(`${section}-content`);
    const icon = this.querySelector('.toggle-icon');

    // Toggle de la sección
    content.classList.toggle('expanded');
    icon.classList.toggle('rotated');
  });
});

// Botón para expandir/colapsar todas las secciones
let allExpanded = true;
document.getElementById('toggleAll').addEventListener('click', function () {
  const contents = document.querySelectorAll('.section-content');
  const icons = document.querySelectorAll('.toggle-icon');

  allExpanded = !allExpanded;

  contents.forEach(content => {
    if (allExpanded) {
      content.classList.add('expanded');
    } else {
      content.classList.remove('expanded');
    }
  });

  icons.forEach(icon => {
    if (allExpanded) {
      icon.classList.remove('rotated');
    } else {
      icon.classList.add('rotated');
    }
  });
});

// Botón de scroll to top
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', function () {
  if (window.pageYOffset > 300) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', function () {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Animación de entrada escalonada
const sections = document.querySelectorAll('.section-container');
sections.forEach((section, index) => {
  section.style.animationDelay = `${index * 0.1}s`;
});

// Efecto de resaltado suave en h3
document.querySelectorAll('h3').forEach(h3 => {
  h3.addEventListener('mouseenter', function() {
    this.style.color = '#4CAF50';
  });
  
  h3.addEventListener('mouseleave', function() {
    this.style.color = '#555';
  });
});
