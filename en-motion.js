/* Easy Nivesh — starfield, scroll reveal, parallax, header */
(function () {
  try {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function onScroll() {
      document.body.classList.toggle("scrolled", window.scrollY > 8);
      if (!reduce) {
        document.querySelectorAll("[data-parallax]").forEach(function (el) {
          var speed = parseFloat(el.getAttribute("data-parallax")) || 0.15;
          var y = window.scrollY * speed;
          el.style.transform = "translate3d(0," + y + "px,0)";
        });
      }
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var canvas = document.getElementById("starfield");
    if (canvas && canvas.getContext && !reduce) {
      var ctx = canvas.getContext("2d");
      var stars = [];
      var w, h, raf;
      function resize() {
        var parent = canvas.parentElement;
        w = canvas.width = parent.clientWidth;
        h = canvas.height = parent.clientHeight;
        stars = [];
        var n = Math.min(140, Math.floor((w * h) / 12000));
        for (var i = 0; i < n; i++) {
          stars.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 1.4 + 0.3,
            a: Math.random() * 0.6 + 0.15,
            s: Math.random() * 0.25 + 0.05
          });
        }
      }
      function draw() {
        ctx.clearRect(0, 0, w, h);
        for (var i = 0; i < stars.length; i++) {
          var s = stars[i];
          s.y += s.s;
          if (s.y > h) { s.y = 0; s.x = Math.random() * w; }
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(200,255,230," + s.a + ")";
          ctx.fill();
        }
        raf = requestAnimationFrame(draw);
      }
      resize();
      draw();
      window.addEventListener("resize", function () {
        cancelAnimationFrame(raf);
        resize();
        draw();
      });
    }

    var els = document.querySelectorAll(".reveal, .reveal-scale");
    if (reduce || !els.length) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.06 }
    );
    els.forEach(function (el) { io.observe(el); });
  } catch (err) {}
})();
