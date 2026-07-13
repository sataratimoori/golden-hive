const product = new Swiper('.product', {
  slidesPerView: 4,
  spaceBetween: 25,
  loop: true,

  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    992: {
      slidesPerView: 4,
    },
  },
});


const testimonial = new Swiper('.testimonial', {
    slidesPerView: 3,
    spaceBetween: 30,

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },

    breakpoints: {
        0: {
            slidesPerView: 1,
        },

        768: {
            slidesPerView: 2,
        },

        992: {
            slidesPerView: 3,
        }
    }
});


let map = L.map('map').setView([34.3529, 62.2040], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
}).addTo(map);

L.marker([34.3529, 62.2040])
    .addTo(map)
    .bindPopup('<b>Herat, Afghanistan</b>')
    .openPopup();