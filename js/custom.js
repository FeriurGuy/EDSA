(function ($) {
  
  "use strict";
  $('.navbar-collapse a:not(.dropdown-toggle)').on('click',function(){
    $(".navbar-collapse").collapse('hide');
  });

    $('.smoothscroll').click(function(){
      var el = $(this).attr('href');
      var elWrapped = $(el);
      var header_height = $('.navbar').height();
  
      scrollToDiv(elWrapped,header_height);
      return false;
  
      function scrollToDiv(element,navheight){
        var offset = element.offset();
        var offsetTop = offset.top;
        var totalScroll = offsetTop-0;
  
        $('body,html').animate({
        scrollTop: totalScroll
        }, 300);
      }
    });

    $('.owl-carousel').owlCarousel({
        center: true,
        loop: true,
        margin: 20,
        autoplay: true,
        responsiveClass: true,
        responsive:{
            0:{
                items: 1,
            },
            767:{
                items: 2,
            },
            1200:{
                items: 3,
            }
        }
    });
  
  })(window.jQuery);


let mybutton = document.getElementById("myBtn");

window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

function topFunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}

window.addEventListener('load', function () {
    var preloader = document.getElementById('preloader');
    preloader.style.display = 'none';
});

const videoModal = document.getElementById("videoModal");
const modalFrame = document.getElementById("modalFrame");

// Fungsi Buka Video
function openVideo(url) {
    videoModal.style.display = "flex"; 
    modalFrame.src = url + "?autoplay=1&rel=0"; 
}

function closeVideo() {
    videoModal.style.display = "none";
    modalFrame.src = ""; 
}

window.onclick = function(event) {
    if (event.target == videoModal) {
        closeVideo();
    }
}

/*---------------------------------------
  Gallery              
-----------------------------------------*/
// --- SCRIPT MODAL POPUP & CAPTION ---
const imageModal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const modalCaption = document.getElementById("modalCaption");

const galleryItems = document.querySelectorAll('.gallery-item');

// 1. Logic Buka Modal + Ambil Caption
galleryItems.forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        if (img) {
            imageModal.style.display = "flex"; 
            modalImg.src = img.src; 
            
            const captionText = img.getAttribute('data-caption');
            
            if (captionText) {
                modalCaption.innerText = captionText;
                modalCaption.style.display = "inline-block";
            } else {
                modalCaption.style.display = "none";
            }
        }
    });
});

// 2. Tutup Modal
function closeImage() {
    imageModal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == imageModal) {
        closeImage();
    }
}

// --- ANIMASI SCROLL ---
document.addEventListener("DOMContentLoaded", function () {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => { 
                    entry.target.classList.add('is-visible'); 
                }, index * 50);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    animatedElements.forEach(el => observer.observe(el));
});

document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter-number');
    const speed = 200; // Kecepatan animasi

    const animateCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                
                const updateCount = () => {
                    const count = +counter.innerText;
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    };

    const observer = new IntersectionObserver(animateCounters, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        observer.observe(counter);
    });
});

/* ===== ECO Programs slider (ECO.html) ===== */
    (function () {
        var track = document.getElementById('ecoProgTrack');
        if (!track) return;
        var cards = track.querySelectorAll('.eco-card');
        var dotsBox = document.getElementById('ecoProgDots');
        var dots = [];
        cards.forEach(function (c, i) {
            var b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('aria-label', 'Go to program ' + (i + 1));
            b.addEventListener('click', function () { track.scrollTo({ left: c.offsetLeft - track.offsetLeft - 24, behavior: 'smooth' }); });
            dotsBox.appendChild(b);
            dots.push(b);
        });
        function step() { return cards[0].offsetWidth + 14; }
        function update() {
            var i = Math.round(track.scrollLeft / step());
            i = Math.max(0, Math.min(cards.length - 1, i));
            dots.forEach(function (d, k) { d.classList.toggle('active', k === i); });
        }
        document.getElementById('ecoProgNext').addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
        document.getElementById('ecoProgPrev').addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
        track.addEventListener('scroll', update);
        update();
    })();

/* ===== Proker slide viewer (prokerIT / prokerSC / prokerHRD / prokerECO / prokerPRC / prokerPresidential .html) ===== */
(function () {
    var viewer = document.querySelector('.proker-viewer');
    if (!viewer) return;

    var track = viewer.querySelector('.proker-track');
    var total = track.children.length;
    var prev = viewer.querySelector('.proker-prev');
    var next = viewer.querySelector('.proker-next');
    var full = viewer.querySelector('.proker-full');
    var current = viewer.querySelector('.proker-current');
    var thumbWrap = viewer.querySelector('.proker-thumbs');
    var thumbs = viewer.querySelectorAll('.proker-thumb');
    var index = 0;
    var ticking = false;

    function setActive(i) {
        index = i;
        current.textContent = i + 1;
        prev.disabled = i === 0;
        next.disabled = i === total - 1;
        thumbs.forEach(function (t, k) { t.classList.toggle('active', k === i); });
        var t = thumbs[i];
        if (t && thumbWrap.offsetParent !== null) {
            thumbWrap.scrollTo({ left: t.offsetLeft - (thumbWrap.clientWidth - t.clientWidth) / 2, behavior: 'smooth' });
        }
    }

    function go(i) {
        i = Math.max(0, Math.min(total - 1, i));
        track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
        setActive(i);
    }

    track.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
            var i = Math.round(track.scrollLeft / track.clientWidth);
            if (i !== index && i >= 0 && i < total) setActive(i);
            ticking = false;
        });
    });

    prev.addEventListener('click', function () { go(index - 1); });
    next.addEventListener('click', function () { go(index + 1); });
    thumbs.forEach(function (t, k) { t.addEventListener('click', function () { go(k); }); });

    viewer.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    });

    function realign() {
        track.style.scrollBehavior = 'auto';
        track.scrollLeft = index * track.clientWidth;
        track.style.scrollBehavior = '';
    }
    window.addEventListener('resize', realign);

    var canFull = viewer.requestFullscreen || viewer.webkitRequestFullscreen;
    if (!canFull) {
        full.hidden = true;
    } else {
        full.addEventListener('click', function () {
            var active = document.fullscreenElement || document.webkitFullscreenElement;
            if (active) {
                (document.exitFullscreen || document.webkitExitFullscreen).call(document);
            } else {
                canFull.call(viewer);
            }
        });
        ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (ev) {
            document.addEventListener(ev, function () { setTimeout(realign, 60); });
        });
    }

    setActive(0);
})();
/* ===== end Proker slide viewer ===== */