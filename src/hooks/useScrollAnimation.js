import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation(containerRef) {
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) return;

      const section = containerRef.current;

      if (!section) return;

      // Heading animation
      const heading = section.querySelector(
        "[data-scroll='heading']"
      );

      if (heading) {
        gsap.fromTo(
          heading,
          {
            y: 40,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      // Content animation
      const items = gsap.utils.toArray(
        "[data-scroll='item']",
        section
      );

      if (items.length > 0) {
        gsap.fromTo(
          items,
          {
            y: 40,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: items[0],
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    },
    {
      scope: containerRef,
      dependencies: [],
    }
  );
}