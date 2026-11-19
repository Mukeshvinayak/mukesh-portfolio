import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export function useHeroAnimation(containerRef) {
  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    // Entrance animation timeline
    const tl = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
      onComplete: () => {
        // Floating profile image animation
        gsap.to("[data-hero='image']", {
          y: -12,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      },
    });

    // 1. Greeting
    tl.from("[data-hero='greeting']", {
      y: 30,
      autoAlpha: 0,
      duration: 0.6,
    });

    // 2. Name reveal
    tl.from(
      "[data-hero='name'] .hero-letter",
      {
        y: 80,
        autoAlpha: 0,
        rotateX: -90,
        stagger: 0.1,
        duration: 0.7,
      },
      "-=0.2"
    );

    // 3. Designation
    tl.from(
      "[data-hero='role']",
      {
        y: 40,
        autoAlpha: 0,
        duration: 0.6,
      },
      "-=0.3"
    );

    // 4. Description
    tl.from(
      "[data-hero='description']",
      {
        y: 30,
        autoAlpha: 0,
        duration: 0.8,
      },
      "-=0.2"
    );

    // 5. Buttons
    tl.from(
      "[data-hero='buttons'] a",
      {
        y: 20,
        autoAlpha: 0,
        stagger: 0.2,
        duration: 0.5,
      },
      "-=0.3"
    );

    // 6. Social icons
    tl.from(
      "[data-hero='socials'] a",
      {
        y: 20,
        autoAlpha: 0,
        stagger: 0.15,
        duration: 0.4,
      },
      "-=0.2"
    );

    // 7. Profile image
    tl.from(
      "[data-hero='image']",
      {
        scale: 0.85,
        autoAlpha: 0,
        duration: 1,
      },
      "-=1.5"
    );

    // 8. Floating label
    tl.from(
      "[data-hero='label']",
      {
        y: 30,
        autoAlpha: 0,
        duration: 0.5,
      },
      "-=0.3"
    );

    // 9. Background glow
    gsap.to("[data-hero='glow']", {
      x: 40,
      y: 30,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

  }, {
    scope: containerRef,
    dependencies: [],
  });
}