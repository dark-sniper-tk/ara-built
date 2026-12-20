/* =====================================================================
   A.R.A MUHAMMED BUILT — interactions
   ===================================================================== */
(function(){
  'use strict';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia('(hover: none)').matches;

  /* year */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- nav scroll state ---------- */
  var nav = document.getElementById('nav');
  var toTop = document.getElementById('toTop');
  function onScrollNav(){
    var y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('scrolled', y > 40);
    if (toTop) toTop.classList.toggle('show', y > 700);
  }
  window.addEventListener('scroll', onScrollNav, {passive:true});
  onScrollNav();
  if (toTop) toTop.addEventListener('click', function(){ window.scrollTo({top:0, behavior: reduceMotion ? 'auto':'smooth'}); });

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById('burger');
  var mobileMenu = document.getElementById('mobileMenu');
  function toggleMenu(force){
    var open = force !== undefined ? force : !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    mobileMenu.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
    if(open){
      var links = mobileMenu.querySelectorAll('a');
      links.forEach(function(a,i){ a.style.transitionDelay = (0.06*i+0.08)+'s'; });
    }
  }
  burger.addEventListener('click', function(){ toggleMenu(); });
  mobileMenu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ toggleMenu(false); }); });

  /* ---------- active nav link ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var sections = navLinks.map(function(a){ return document.querySelector(a.getAttribute('href')); });
  var secIO = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        var i = sections.indexOf(en.target);
        navLinks.forEach(function(l){ l.classList.remove('active'); });
        if(i > -1) navLinks[i].classList.add('active');
      }
    });
  }, {rootMargin:'-40% 0px -55% 0px'});
  sections.forEach(function(s){ if(s) secIO.observe(s); });

  /* ---------- custom cursor ---------- */
  if(!isTouch && !reduceMotion){
    var dot = document.querySelector('.cursor-dot');
    var ring = document.querySelector('.cursor-ring');
    var mx=-100,my=-100,rx=-100,ry=-100;
    document.addEventListener('mousemove', function(e){ mx=e.clientX; my=e.clientY; dot.style.transform='translate('+mx+'px,'+my+'px) translate(-50%,-50%)'; });
    (function loop(){
      rx += (mx-rx)*0.16; ry += (my-ry)*0.16;
      ring.style.transform='translate('+rx+'px,'+ry+'px) translate(-50%,-50%)';
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a, button, .gal-item, .svc').forEach(function(el){
      el.addEventListener('mouseenter', function(){ ring.classList.add('is-hover'); });
      el.addEventListener('mouseleave', function(){ ring.classList.remove('is-hover'); });
    });
    document.addEventListener('mousedown', function(){ ring.classList.add('is-down'); });
    document.addEventListener('mouseup', function(){ ring.classList.remove('is-down'); });
  }

  /* ---------- magnetic buttons ---------- */
  if(!isTouch && !reduceMotion){
    document.querySelectorAll('.magnetic').forEach(function(btn){
      btn.addEventListener('mousemove', function(e){
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width/2) * 0.28;
        var y = (e.clientY - r.top - r.height/2) * 0.28;
        btn.style.transform = 'translate('+x+'px,'+y+'px)';
      });
      btn.addEventListener('mouseleave', function(){ btn.style.transform=''; });
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealIO = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){ en.target.classList.add('is-revealed'); revealIO.unobserve(en.target); }
    });
  }, {threshold:0.15, rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('[data-reveal]').forEach(function(el){ revealIO.observe(el); });

  /* ---------- counters ---------- */
  var countIO = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting) return;
      var el = en.target, target = parseInt(el.getAttribute('data-count'),10), t0=null, dur=1600;
      function tick(t){
        if(!t0) t0=t;
        var p = Math.min((t-t0)/dur, 1);
        var eased = 1 - Math.pow(1-p, 3);
        el.textContent = Math.round(eased*target);
        if(p<1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      countIO.unobserve(el);
    });
  }, {threshold:0.6});
  document.querySelectorAll('[data-count]').forEach(function(el){ countIO.observe(el); });

  /* ---------- 3D tilt ---------- */
  if(!isTouch && !reduceMotion){
    document.querySelectorAll('.tilt').forEach(function(el){
      el.addEventListener('mousemove', function(e){
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left)/r.width - .5;
        var py = (e.clientY - r.top)/r.height - .5;
        el.style.transform = 'perspective(900px) rotateY('+(px*5)+'deg) rotateX('+(-py*5)+'deg) translateY(-4px)';
      });
      el.addEventListener('mouseleave', function(){ el.style.transform=''; });
    });
  }

  /* ---------- hero parallax ---------- */
  var heroGrid = document.getElementById('heroGrid');
  var heroArt = document.querySelector('.hero-art');
  if(!reduceMotion){
    window.addEventListener('scroll', function(){
      var y = window.scrollY;
      if(y < window.innerHeight * 1.2){
        heroGrid.style.transform = 'translateY('+(y*0.18)+'px)';
        if(heroArt) heroArt.style.transform = 'translateY('+(y*0.09)+'px)';
      }
    }, {passive:true});
  }

  /* ---------- process line fill ---------- */
  var stepsWrap = document.getElementById('steps');
  var lineFill = document.getElementById('lineFill');
  var stepEls = stepsWrap.querySelectorAll('.step');
  var stepIO = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        var idx = Array.prototype.indexOf.call(stepEls, en.target);
        en.target.classList.add('lit');
        lineFill.style.height = ((idx+1)/stepEls.length*100)+'%';
        stepIO.unobserve(en.target);
      }
    });
  }, {threshold:0.5});
  stepEls.forEach(function(s){ stepIO.observe(s); });

  /* Homepage project imagery now lives on showroom.html; no homepage lightbox required. */

  /* ---------- showreel: auto-detects assets/media/site-video.mp4 ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 3400);
  }
  var vo = null;
  function openVideo(src){
    vo = document.createElement('div');
    vo.className = 'video-overlay';
    vo.innerHTML = '<button class="vo-close" aria-label="Close video">✕</button>' +
                   '<video src="' + src + '" poster="assets/images/showreel-poster.jpg" controls autoplay playsinline></video>';
    document.body.appendChild(vo);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(function(){ vo.classList.add('open'); });
    function closeVo(){
      vo.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(function(){ if(vo){ vo.remove(); vo = null; } }, 380);
    }
    vo.querySelector('.vo-close').addEventListener('click', closeVo);
    vo.addEventListener('click', function(e){ if(e.target === vo) closeVo(); });
    document.addEventListener('keydown', function esh(e){ if(e.key==='Escape'){ closeVo(); document.removeEventListener('keydown', esh); } });
  }
  document.getElementById('reelPlay').addEventListener('click', function(){
    var vsrc = 'assets/media/site-video.mp4';
    if (window.fetch) {
      fetch(vsrc, { method: 'HEAD' })
        .then(function(r){ if (r.ok) { openVideo(vsrc); } else { showToast('Showreel video coming soon — call us for a live site tour!'); } })
        .catch(function(){ showToast('Showreel video coming soon — call us for a live site tour!'); });
    } else {
      showToast('Showreel video coming soon — call us for a live site tour!');
    }
  });

  /* ---------- misc SEO/perf niceties ---------- */
  Array.prototype.forEach.call(document.images, function(img){ img.decoding = 'async'; });

  /* ---------- duplicate marquee track for seamless loop ---------- */
  var mq = document.getElementById('mqTrack');
  mq.innerHTML += mq.innerHTML;
})();
