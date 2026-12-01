// Life-app pages: each scene's line (and each wide picture's and trio caption) rises in as it comes into view. Readable without it.
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll(".scene:not(.hero), .pano, .trio figure");
  if (targets.length && !still && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -15% 0px" });
    targets.forEach((t) => io.observe(t));
  }
})();
