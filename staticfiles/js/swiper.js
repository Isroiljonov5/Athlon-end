const swiper = new Swiper('.swiper', {
    slidesPerView: 5,
    spaceBetween: 26,
    direction: 'horizontal',
    loop: true,
    autoplay: {
        delay: 1500,
        disableOnInteraction: false,
    },

    breakpoints: {
        280: {
            slidesPerView: 1,
        },
        320: {
            slidesPerView: 1,
        },
        640: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },

        1140: {
            slidesPerView: 4,
        }
    }
});