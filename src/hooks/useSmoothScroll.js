import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll() {
  useEffect(() => {
    // Create Lenis instance
    const lenis = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      duration: 1.2,
      anchors: true,
    });

    // Update ScrollTrigger when Lenis scrolls
    const handleScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on("scroll", handleScroll);

    // Connect Lenis with GSAP ticker
    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);

    // Disable GSAP lag smoothing
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger measurements
    ScrollTrigger.refresh();

    // Cleanup
    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
    };
  }, []);
}