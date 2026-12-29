import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useIsMobile } from "@/hooks/use-mobile";
import profileImg from "@/assets/profile.png";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.hasAttribute("data-reduced-motion");

    if (reduced) {
      gsap.set(introRef.current, { autoAlpha: 1, y: 0 });
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        introRef.current,
        { autoAlpha: 0, y: 22 },
        { autoAlpha: 1, y: 0, duration: 0.8, delay: 0.15, ease: "power2.out" },
      );
    }, sectionRef);

    return () => context.revert();
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({
      behavior:
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.hasAttribute("data-reduced-motion")
          ? "auto"
          : "smooth",
    });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-4 pb-14 pt-28 sm:px-8 sm:pt-32"
    >
      <div className="absolute inset-0 z-[-2] overflow-hidden bg-background">
        {!isMobile && (
          <iframe
            src="https://my.spline.design/orb-2YMkvpRm5jgZz0zuRKV4A8F8/"
            frameBorder="0"
            width="100%"
            height="100%"
            loading="lazy"
            className="absolute inset-0 scale-110"
            style={{ filter: "brightness(1.4) saturate(1.5) contrast(1.1)" }}
            title="3D Background"
          />
        )}
        <div className="absolute inset-0 bg-background/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,hsl(var(--background)/0.28)_0%,hsl(var(--background)/0.76)_65%,hsl(var(--background))_100%)]" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-[16%] z-[-1] flex justify-center sm:top-[12%]">
        <img
          src={profileImg}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="hero-portrait h-[42vh] min-h-72 max-h-[34rem] w-auto max-w-[88vw] object-contain sm:h-[58vh] sm:max-w-[68vw]"
        />
      </div>

      <div className="absolute left-5 top-1/2 hidden -translate-y-1/2 flex-col gap-3 md:flex lg:left-10">
        <span className="editorial-note [writing-mode:vertical-rl]">01 / Presence</span>
        <span className="my-2 h-8 w-px bg-primary/60" aria-hidden="true" />
        <a
          href="https://github.com/Rugved-dev18"
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-note transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label="GitHub profile"
        >
          GH
        </a>
        <a
          href="https://www.linkedin.com/in/rugved-narkar-22000b314/"
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-note transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label="LinkedIn profile"
        >
          IN
        </a>
      </div>

      <div className="absolute right-5 top-1/2 hidden -translate-y-1/2 text-right md:block lg:right-10">
        <p className="editorial-note">Based in Pune, India</p>
        <p className="editorial-note mt-2">Building beyond the obvious</p>
      </div>

      <div
        ref={introRef}
        className="relative z-10 mx-auto w-full max-w-6xl text-center"
        style={{ opacity: 0 }}
      >
        <p className="editorial-kicker mb-6 justify-center">
          Software Engineering Intern · Pune
        </p>
        <p className="editorial-note mb-1 sm:mb-0">A human perspective on technology</p>
        <h1 className="editorial-heading mx-auto mb-6 max-w-full text-[clamp(3.25rem,12.4vw,10rem)] leading-[0.86] text-foreground">
          Rugved <span className="italic text-primary">Narkar</span>
        </h1>
        <p className="mx-auto mb-7 max-w-[42ch] text-sm font-light leading-7 text-foreground/75 sm:text-base sm:leading-8">
          I build Python and Go backends and AI-powered systems, and I enjoy
          working with the people who use them.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
          <button
            type="button"
            onClick={() => scrollTo("#projects")}
            className="inline-flex min-h-12 w-full max-w-[15rem] items-center justify-center gap-5 rounded-full border border-foreground/20 bg-foreground/[0.06] px-6 text-xs text-foreground transition-colors hover:border-primary/60 hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
          >
            Explore my work <span aria-hidden="true">↓</span>
          </button>
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              scrollTo("#contact");
            }}
            className="inline-flex min-h-12 items-center gap-3 border-b border-primary/55 px-1 text-xs text-foreground/80 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Start a conversation <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="editorial-note mt-7">Turning complex data into decisions people can act on</p>
      </div>

      <div className="absolute bottom-5 left-5 right-5 hidden items-end justify-between sm:flex lg:left-10 lg:right-10">
        <button
          type="button"
          onClick={() => scrollTo("#about")}
          className="editorial-note flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Scroll to discover <span className="text-primary" aria-hidden="true">↓</span>
        </button>
        <span className="editorial-note">Python · Go · AI systems</span>
      </div>
    </section>
  );
};

export default HeroSection;