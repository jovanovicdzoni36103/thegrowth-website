const swiper = new Swiper('.swiper', {
    direction: 'horizontal', // Horizontal slider
    loop: true,              // Infinite loop
    grabCursor: true,        // Show the grab cursor
    slidesPerView: 'auto',   // Or a number for a fixed slide count
    spaceBetween: 16,        // Gap between slides, in px
    freeMode: {
    enabled: true,
    momentum: true,             // Enable momentum
    momentumRatio: 1,           // How far it glides after release
    momentumBounce: true,       // Slight bounce at the ends
    sticky: false               // Do not snap to the next slide
  },
  });

/* ---------------------------------------- */

document.addEventListener("DOMContentLoaded", function () {
    const wrapper = document.querySelector(".carousel_list-wrapper");
    const list = document.querySelector(".carousel_list");

    if (!wrapper || !list) return;

    // Duplicate the list contents
    const clone = list.cloneNode(true);
    wrapper.appendChild(clone);

    // Place the clone immediately to the right
    clone.style.position = "absolute";
    clone.style.left = `${list.scrollWidth}px`;
    clone.style.top = "0";

    // Make the wrapper a positioning context
    wrapper.style.position = "relative";

    // Starting offset
    let translateX = 0;
    let speed = 0.5; // Scroll speed

    function scroll() {
      translateX -= speed;

      // Reset once the list has scrolled fully off the left
      if (Math.abs(translateX) >= list.scrollWidth) {
        translateX = 0;
      }

      list.style.transform = `translateX(${translateX}px)`;
      clone.style.transform = `translateX(${translateX}px)`;

      requestAnimationFrame(scroll);
    }

    scroll();

    // Pause on hover
    wrapper.addEventListener("mouseenter", () => (speed = 0));
    wrapper.addEventListener("mouseleave", () => (speed = 0.5));
  });

/* ---------------------------------------- */

// FOOTER INFINITE MARQUEE
  document.addEventListener("DOMContentLoaded", function () {
    const track = document.querySelector(".marquee_track");
    const clone = track.cloneNode(true);
    track.parentElement.appendChild(clone);

    let offset = 0;
    function scrollMarquee() {
      offset -= 1;
      track.style.transform = `translateX(${offset}px)`;
      clone.style.transform = `translateX(${offset + track.clientWidth}px)`;

      if (Math.abs(offset) >= track.clientWidth) {
        offset = 0;
      }

      requestAnimationFrame(scrollMarquee);
    }

    scrollMarquee();
  });

/* ---------------------------------------- */

document.addEventListener("DOMContentLoaded", function () {
    // Find every counter
    const counters = document.querySelectorAll(".stats_number");

    // Only start counting once the element enters the viewport
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = +counter.textContent;
          const duration = 2000; // animation duration in ms
          let start = 0;
          let current = 0;
          const increment = target / (duration / 16); // aiming for ~60fps

          // The count-up routine
          function countUp() {
            current += increment;
            if (current < target) {
              counter.textContent = Math.ceil(current);
              requestAnimationFrame(countUp);
            } else {
              counter.textContent = target;
            }
          }

          // Start the animation
          countUp();

          // Run it once only, so stop observing
          observer.unobserve(counter);
        }
      });
    }, { threshold: 0.5 }); // fires when the element is 50% visible

    // Observe every counter
    counters.forEach(counter => observer.observe(counter));
  });
