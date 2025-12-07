function userScroll() {
  const navbar = document.querySelector('.navbar');

  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-shrink');
    } else {
      navbar.classList.remove('navbar-shrink');
    }
  };

  window.addEventListener('scroll', onScroll);
  // run once to set initial state
  onScroll();
}

window.addEventListener('DOMContentLoaded', userScroll);
