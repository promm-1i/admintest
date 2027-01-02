// 장면마다 글이 한 번 올라온다. 스크립트가 없거나 움직임 줄이기면 그냥 보인다.
(() => {
  if (!("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
  }), { rootMargin: "0px 0px -18% 0px" });
  document.querySelectorAll(".scene").forEach((s) => io.observe(s));
})();
