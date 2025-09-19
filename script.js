let items = document.querySelectorAll('.slider .item');
let next = document.getElementById('next');
let previous = document.getElementById('previous');
let active = 0;

// Slider
function loadShow() {
    items.forEach((item, index) => {
        let offset = index - active;

        if (offset === 0) {
            item.style.transform = `translateX(0) scale(1)`;
            item.style.zIndex = 10;
            item.style.opacity = 1;
            item.style.filter = 'none';
        } else if (offset > 0) {
            item.style.transform = `translateX(${150 * offset}px) scale(${1 - 0.15 * offset})`;
            item.style.zIndex = 10 - offset;
            item.style.opacity = offset > 2 ? 0 : 0.6;
            item.style.filter = 'blur(3px)';
        } else {
            item.style.transform = `translateX(${150 * offset}px) scale(${1 + 0.15 * offset})`;
            item.style.zIndex = 10 + offset;
            item.style.opacity = offset < -2 ? 0 : 0.6;
            item.style.filter = 'blur(3px)';
        }
    });
}

next.onclick = () => {
    if (active < items.length - 1) {
        active++;
        loadShow();
    }
};

previous.onclick = () => {
    if (active > 0) {
        active--;
        loadShow();
    }
};

loadShow();

// Counter animation
const counters = document.querySelectorAll('.counter');
const speed = 200;

const animateCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = Math.ceil(target / speed);

            if (count < target) {
                counter.innerText = count + increment;
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

// Run counters when about section is visible
let aboutSection = document.getElementById('about');
let started = false;

window.addEventListener('scroll', () => {
    let sectionPos = aboutSection.getBoundingClientRect().top;
    let screenPos = window.innerHeight;

    if (sectionPos < screenPos && !started) {
        animateCounters();
        started = true;
    }
});

// Scroll animations
document.addEventListener("scroll", () => {
    document.querySelectorAll(".about-img, .about-text").forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});

// Nav switch
const sideNav = document.querySelector('.side-nav');
const topNav = document.querySelector('.top-nav');
const banner = document.getElementById('home');

window.addEventListener('scroll', () => {
    const bannerBottom = banner.offsetHeight - 100;
    if (window.scrollY > bannerBottom) {
        sideNav.style.opacity = '0';
        topNav.classList.add('show');
    } else {
        sideNav.style.opacity = '1';
        topNav.classList.remove('show');
    }
});

// Initialize Tooltips
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))

// Highlight Active Side Navbar Link on Scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute('id');
        }
    });

    const navLinks = document.querySelectorAll('.side-navbar .nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Staggered fade-in for scroll
const fadeEls = document.querySelectorAll(".fade-in");

const fadeObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Reset initial state
      entry.target.style.opacity = 0;
      entry.target.style.transform = "translateY(20px)";
      
      setTimeout(() => {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
      }, i * 200); // stagger same as Technical tab

      obs.unobserve(entry.target); // animate once
    }
  });
}, { threshold: 0.2 });

fadeEls.forEach(el => fadeObserver.observe(el));

// Re-run fade-in on tab change
const tabPanes = document.querySelectorAll('.tab-pane');

document.querySelectorAll('button[data-bs-toggle="tab"]').forEach(tab => {
  tab.addEventListener('shown.bs.tab', () => {
    tabPanes.forEach(pane => {
      if (pane.classList.contains('active')) {
        const paneEls = pane.querySelectorAll('.fade-in');
        paneEls.forEach((el, i) => {
          el.style.opacity = 0;      // reset
          el.style.transform = "translateY(20px)";
          setTimeout(() => {
            el.style.opacity = 1;
            el.style.transform = "translateY(0)";
          }, i * 200); 
        });
      }
    });
  });
});
