'use client';

import React, { useEffect } from 'react';
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LenisScroller() {

    useEffect(() => {
        const lenisScroll = new Lenis({
            lerp: 0.1,
            wheelMultiplier: 1.3
        });

        // Synchronize Lenis scrolling with GSAP's ScrollTrigger plugin
        lenisScroll.on('scroll', ScrollTrigger.update);

        // Add Lenis's requestAnimationFrame (raf) method to GSAP's ticker
        // This ensures Lenis's smooth scroll animation updates on each GSAP tick
        gsap.ticker.add((time) => {
            lenisScroll.raf(time * 1000); // Convert time from seconds to milliseconds
        });

        // Disable lag smoothing in GSAP to prevent any delay in scroll animations
        gsap.ticker.lagSmoothing(0);

        return () => {
            lenisScroll.destroy();
            gsap.ticker.remove(lenisScroll.raf);
        };
    }, []);

    return <></>;
}
