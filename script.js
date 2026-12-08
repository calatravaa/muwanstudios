document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => revealObserver.observe(el));

  const videoCards = document.querySelectorAll("[data-video-card]");

  videoCards.forEach((card) => {
    const video = card.querySelector("video");
    if (!video) return;

    card.addEventListener("mouseenter", () => {
      card.classList.add("is-playing");
      video.play().catch(() => {});
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("is-playing");
      video.pause();
      video.currentTime = 0;
    });
  });
});
