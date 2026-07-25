import './style.scss';
import { TweenMax } from 'gsap';
import Swiper from 'swiper';
import { Navigation, Pagination, Scrollbar, Mousewheel, Autoplay } from 'swiper/modules'; 
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/autoplay';
import Lenis from 'lenis';

const lenis = new Lenis({
  duration: 1,
  lerp: 1,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  touchMultiplier: 2,
  infinite: false,
});

const raf = (time) => {
  
  lenis.raf(time);
  requestAnimationFrame(raf);
};

requestAnimationFrame(raf);

const anchors = document.querySelectorAll('a[href^="#"]');

anchors.forEach(link => {

  link.addEventListener('click', (e) => {

    e.preventDefault();

    const targetId = link.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {

      lenis.scrollTo(targetElement, {
        offset: -120,// 必要に応じてオフセット（ヘッダー分など）を設定
        duration: 1.5,// アニメーションの時間（秒）
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // イージング関数
      });
    }
  });
});

var swiper = new Swiper('.section--01 .swiper-container', {
  modules: [Navigation, Pagination, Autoplay],
  speed: 800,
  loop: true,
  watchSlidesProgress: true,
  autoplay: {// 自動再生
    delay: 5000,
    disableOnInteraction: false,// ユーザーが操作しても自動再生を止めない
  },
  navigation: {// 前へ、次へボタン
    nextEl: '.section--01 .swiper-button-next',
    prevEl: '.section--01 .swiper-button-prev',
  },
  pagination: {// ページネーション
    el: '.section--01 .swiper-pagination',
    clickable: true,
    renderBullet: function (index, className) {
      // サイズを21x21、中心座標を10.5、半径を8.5に調整
      return `
        <div class="${className} pagination-bullet">
          <svg width="21" height="21" style="overflow: visible; pointer-events: none;">
            <circle class="bullet-bg" cx="10.5" cy="10.5" r="8.5"></circle>
            <circle class="bullet-progress" cx="10.5" cy="10.5" r="8.5"></circle>
          </svg>
          <div class="bullet-inner"></div>
        </div>
      `;
    },
  },
  on: {
    progress: (slider) => {

      slider.slides.forEach((v) => {

        let slideProgress = v.progress;
        let innerOffset = slider.width * 0.5;
        let innerTranslate = slideProgress * innerOffset;
        
        TweenMax.set(v.querySelector('.section--01 .slide-inner'), {
          x: innerTranslate,
        });
        TweenMax.set(v.querySelector('.section--01 .slide-title'), {
          x: -innerTranslate * 0.3,
        });
        TweenMax.set(v.querySelector('.section--01 p'), {
          x: -innerTranslate * 0.3,
        });
      });
    },
    touchStart: (slider) => {

      slider.slides.forEach((v) => {

        v.style.transition = '';
      });
    },
    setTransition: (slider, speed) => {

      slider.slides.forEach((v) => {

        v.style.transition = speed + 'ms';
        v.querySelector('.section--01 .slide-inner').style.transition = speed + 'ms';
        v.querySelector('.section--01 .slide-title').style.transition = speed + 'ms';
        v.querySelector('.section--01 p').style.transition = speed + 'ms';
      });
    },
    autoplayTimeLeft(s, time, progress) {
      
      const activeBullet = document.querySelector('.section--01 .swiper-pagination-bullet-active .bullet-progress');

      console.log("activeBullet", activeBullet)
      
      if (activeBullet) {
      
        const radius = 8.5; 
        const circumference = 2 * Math.PI * radius; // 約53.4
        
        if (progress > 0.99) {
      
          activeBullet.style.transition = 'none';
          activeBullet.style.strokeDashoffset = '58';
      
        } else {
      
          activeBullet.style.transition = 'stroke-dashoffset 100ms linear';
          activeBullet.style.strokeDashoffset = circumference * progress;
        }
      }
    },
  }
});

const swiper2 = new Swiper('.section--02 .swiper-container', {
  modules: [Scrollbar],
  slidesPerView: 2,
  spaceBetween: 10,
  freeMode: true,
  loop: true,
  scrollbar: {
    el: '.section--02 .swiper-scrollbar',
    hide: false,      
    draggable: true,  
    snapOnRelease: false 
  },
  navigation: {// 前へ、次へボタン
    nextEl: '.section--02 .swiper-button-next',
    prevEl: '.section--02 .swiper-button-prev',
  },
  breakpoints: {
    640: {// ウィンドウサイズ640px以上
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {// ウィンドウサイズ1024px以上
      slidesPerView: 4,
      spaceBetween: 30,
    },
  },
});

const swiper3 = new Swiper('.section--03 .swiper-container', {
  modules: [Pagination, Autoplay/*, Mousewheel */],
  direction: 'vertical',
  speed: 400,
  loop: true, 
  // mousewheel: {
  //   forceToAxis: true,
  // },
  autoplay: {// 自動再生
    delay: 5000,
    disableOnInteraction: false,// ユーザーが操作しても自動再生を止めない
  },
  pagination: {
    el: '.section--03 .swiper-pagination',
    clickable: true,
  },
});