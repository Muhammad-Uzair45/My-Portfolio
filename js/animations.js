(() => {
  const loader = document.querySelector(".page-loader");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typeof gsap === "undefined" || reducedMotion) {
    loader?.remove();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const intro = gsap.timeline({
    onComplete: () => loader?.remove()
  });

  intro.to(".loader-mark", { y: -8, opacity: 0, duration: .35, delay: .25 })
       .to(".page-loader", { yPercent: -100, duration: .65, ease: "power3.inOut" }, "-=.05")
       .from(".hero .reveal", { y: 28, opacity: 0, duration: .75, stagger: .1, ease: "power3.out" }, "-=.2")
       .from(".profile-frame", { scale: .88, opacity: 0, rotate: 3, duration: 1, ease: "power3.out" }, "-=.65")
       .from(".floating-chip", { scale: .7, opacity: 0, stagger: .1, duration: .45, ease: "back.out(1.7)" }, "-=.55");

  gsap.utils.toArray("section:not(#home) .reveal").forEach(element => {
    gsap.from(element, {
      y: 35, opacity: 0, duration: .8, ease: "power2.out",
      scrollTrigger: { trigger: element, start: "top 88%", once: true }
    });
  });

  gsap.utils.toArray(".skill-card").forEach((card, index) => {
    gsap.from(card, {
      y: 30, opacity: 0, duration: .55, delay: (index % 4) * .07,
      scrollTrigger: { trigger: card, start: "top 90%", once: true }
    });
  });

  gsap.to(".profile-glow", { scale: 1.18, opacity: .38, duration: 2.8, yoyo: true, repeat: -1, ease: "sine.inOut" });
  gsap.to(".orbit-one", { rotation: 338, duration: 35, repeat: -1, ease: "none" });
  gsap.to(".orbit-two", { rotation: -325, duration: 48, repeat: -1, ease: "none" });
  gsap.to(".hero-note", { y: -9, duration: 2.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
})();
