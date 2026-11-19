import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export function useMagneticEffect(containerRef) {
  useGSAP(() => {
    // Create media query manager
    const mm = gsap.matchMedia();

    mm.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        // Find magnetic elements inside the container
        const buttons = containerRef.current?.querySelectorAll(
          "[data-magnetic]"
        );

        if (!buttons?.length) return;

        const cleanupFunctions = [];

        buttons.forEach((button) => {
          // Smooth horizontal movement
          const xTo = gsap.quickTo(button, "x", {
            duration: 0.4,
            ease: "power3.out",
          });

          // Smooth vertical movement
          const yTo = gsap.quickTo(button, "y", {
            duration: 0.4,
            ease: "power3.out",
          });

          // Mouse movement
          const handleMouseMove = (event) => {
            const rect = button.getBoundingClientRect();

            const x =
              event.clientX - rect.left - rect.width / 2;

            const y =
              event.clientY - rect.top - rect.height / 2;

            xTo(x * 0.2);
            yTo(y * 0.2);
          };

          // Reset button position
          const handleMouseLeave = () => {
            xTo(0);
            yTo(0);
          };

          // Attach event listeners
          button.addEventListener("mousemove", handleMouseMove);
          button.addEventListener("mouseleave", handleMouseLeave);

          // Store cleanup function
          cleanupFunctions.push(() => {
            button.removeEventListener("mousemove", handleMouseMove);
            button.removeEventListener("mouseleave", handleMouseLeave);

            xTo.tween.kill();
            yTo.tween.kill();

            gsap.set(button, {
              clearProps: "x,y",
            });
          });
        });

        // Cleanup all buttons when media query changes
        return () => {
          cleanupFunctions.forEach((cleanup) => cleanup());
        };
      }
    );

    // Cleanup media query manager
    return () => mm.revert();
  }, {
    scope: containerRef,
    dependencies: [],
  });
}