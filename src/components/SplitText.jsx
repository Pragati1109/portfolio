"use client";

import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText as GSAPSplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// register only in browser
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, GSAPSplitText, useGSAP);
}

const SplitText = ({
  text,
  children,
  className = "",
  delay = 100, // ms per char/word
  duration = 0.6,
  ease = "power3.out",
  splitType = "chars",
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "-100px",
  textAlign = "center",
  tag = "p",
  onLetterAnimationComplete,
}) => {
  const ref = useRef(null);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  // wait for fonts (helps avoid janky line splits)
  useEffect(() => {
    if (typeof document === "undefined") return;

    if ("fonts" in document) {
      if (document.fonts.status === "loaded") {
        setFontsLoaded(true);
      } else {
        document.fonts.ready.then(() => setFontsLoaded(true));
      }
    } else {
      // fallback: just go ahead
      setFontsLoaded(true);
    }
  }, []);

  useGSAP(
    () => {
      if (!ref.current) return;
      if (!fontsLoaded) return;

      const el = ref.current;

      // clean previous split on text change / re-render
      if (el._splitInstance) {
        try {
          el._splitInstance.revert();
        } catch (e) {
          // ignore
        }
        el._splitInstance = null;
      }

      // build start position for ScrollTrigger
      const startPct = (1 - threshold) * 100;
      const marginMatch = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(rootMargin);
      const marginValue = marginMatch ? parseFloat(marginMatch[1]) : 0;
      const marginUnit = marginMatch ? marginMatch[2] || "px" : "px";
      const sign =
        marginValue === 0
          ? ""
          : marginValue < 0
          ? `-=${Math.abs(marginValue)}${marginUnit}`
          : `+=${marginValue}${marginUnit}`;
      const start = `top ${startPct}%${sign}`;

      let targets;

      const splitInstance = new GSAPSplitText(el, {
        type: splitType,
        smartWrap: true,
        autoSplit: splitType === "lines",
        linesClass: "split-line",
        wordsClass: "split-word",
        charsClass: "split-char",
        reduceWhiteSpace: false,
        onSplit: (self) => {
          // priority: chars > words > lines
          if (splitType.includes("chars") && self.chars.length)
            targets = self.chars;
          if (!targets && splitType.includes("words") && self.words.length)
            targets = self.words;
          if (!targets && splitType.includes("lines") && self.lines.length)
            targets = self.lines;
          if (!targets) targets = self.chars || self.words || self.lines;

          gsap.fromTo(
            targets,
            { ...from },
            {
              ...to,
              duration,
              ease,
              stagger: delay / 1000,
              scrollTrigger: {
                trigger: el,
                start,
                once: true,
                fastScrollEnd: true,
                anticipatePin: 0.4,
              },
              onComplete: () => {
                onLetterAnimationComplete?.();
              },
              force3D: true,
            }
          );
        },
      });

      el._splitInstance = splitInstance;

      return () => {
        // kill only this element's trigger(s)
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === el) st.kill();
        });
        try {
          splitInstance.revert();
        } catch (e) {
          // ignore
        }
        el._splitInstance = null;
      };
    },
    {
      dependencies: [
        text,
        children,
        delay,
        duration,
        ease,
        splitType,
        JSON.stringify(from),
        JSON.stringify(to),
        threshold,
        rootMargin,
        fontsLoaded,
      ],
      scope: ref,
    }
  );

  const content = typeof text === "string" ? text : children;

  const commonProps = {
    ref,
    style: {
      textAlign,
      wordWrap: "break-word",
      willChange: "transform, opacity",
    },
    className: `split-parent overflow-hidden inline-block whitespace-normal ${className}`,
  };

  switch (tag) {
    case "h1":
      return <h1 {...commonProps}>{content}</h1>;
    case "h2":
      return <h2 {...commonProps}>{content}</h2>;
    case "h3":
      return <h3 {...commonProps}>{content}</h3>;
    case "h4":
      return <h4 {...commonProps}>{content}</h4>;
    case "h5":
      return <h5 {...commonProps}>{content}</h5>;
    case "h6":
      return <h6 {...commonProps}>{content}</h6>;
    default:
      return <p {...commonProps}>{content}</p>;
  }
};

export default SplitText;
