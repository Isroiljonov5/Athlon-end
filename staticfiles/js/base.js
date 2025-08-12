let lang = document.querySelector('.header__content__right__lang'),
    lang_text = document.querySelector('.header__content__right__lang__text'),
    list = document.querySelector('.header__content__right__list'),
    bars = document.querySelector('.header__content__right__bars'),
    index_cards = document.querySelectorAll('.ourteam__content__swiper__wrapper__slide__img'),
    our_team_cards = document.querySelectorAll('.our_team__content__wrapper__card');



our_team_cards.forEach((el, index) => {
    if (index % 2 == 0) {
        el.classList.add('background__black')
    } else {
        el.classList.add('background__red')
    }
})

index_cards.forEach((el, index) => {
    if (index % 2 == 0) {
        el.classList.add('background__black')
    } else {
        el.classList.add('background__red')
    }
})

const items = document.querySelectorAll('.faq__content__list__item');

items.forEach(item => {
    const top = item.querySelector('.faq__content__list__item__top');

    top.addEventListener('click', () => {
        items.forEach(i => {
            if (i !== item) {
                i.classList.remove('active');
            }
        });

        item.classList.toggle('active');
    });
});

function contact_page() {
    window.location.href = './contact.html';
}

function see_events_page() {
    window.location.href = './events.html';
}


bars.addEventListener('click', () => {
    if (bars.classList.contains('active')) {
        bars.classList.remove('active');
    } else {
        bars.classList.add('active');
    }
    list.classList.toggle('active');
})

window.addEventListener('click', (el) => {
    if (!bars.contains(el.target) && !list.contains(el.target)) {
        list.classList.remove('active')
        bars.classList.remove('active')
    }
})

window.addEventListener('scroll', () => {
    if (window.scrollY) {
        list.classList.remove('active')
        bars.classList.remove('active')
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 991) {
        bars.classList.remove('active')
        list.classList.remove('active')
    }
})