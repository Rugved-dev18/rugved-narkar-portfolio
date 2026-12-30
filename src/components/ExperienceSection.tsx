import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    role: "Open Source Contributor",
    organization: "Open Source Connect India",
    duration: "Dec 2025 – Present",
    description:
      "Contributed to the Various DevTools project, fixing accessibility bugs and improving the network inspector UI for better developer experience.",
    tags: ["JavaScript", "CSS", "Git", "Open Source"],
  },
  {
    role: "Campus Ambassador Intern",
    organization: "IIT Bombay - Techfest",
    duration: "Jul 2025 – Nov 2025",
    description:
      "Represented IIT Bombay's Techfest at my campus by promoting events, managing outreach campaigns, increasing student engagement, and coordinating registrations through strategic marketing and peer networking",
    tags: ["HTML", "CSS", "JavaScript", "Adobe Photoshop"],
  },
  {
    role: "Marketing Intern",
    organization: "Eduveda Academy",
    duration: "Jun 2025 – Jul 2025",
    description:
      "Worked as a Marketing Intern at EduVeda Academy, where I contributed to digital marketing campaigns, content creation, and social media management. Assisted in promoting courses, engaging with students online, and analyzing campaign performance to improve outreach and brand visibility. Gained hands-on experience in strategic marketing and audience engagement.",
    tags: ["Sales", "Advertising", "Student Services"],
  },
];

const ExperienceSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );

      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.querySelectorAll(".experience-card"),
          { opacity: 0, y: 50, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 75%",
            },
          }
        );

        // Animate the timeline line
        const line = cardsRef.current.querySelector(".timeline-line");
        if (line) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              duration: 1.2,
              ease: "power2.out",
              scrollTrigger: {
                trigger: cardsRef.current,
                start: "top 75%",
              },
            }
          );
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-16 md:py-32 px-4 sm:px-6 overflow-hidden"
    >
      <div className="section-divider absolute top-0 left-1/4 right-1/4" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-12">
          <p className="editorial-kicker mb-4">03 / The journey</p>
          <h2 className="editorial-heading text-5xl sm:text-6xl md:text-7xl">
            Work that <span className="gradient-text">moves people.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm font-light leading-6 text-muted-foreground">
            The roles, teams, and communities shaping how I build and collaborate.
          </p>
        </div>

        {/* Timeline */}
        <div ref={cardsRef} className="relative">
          {/* Vertical line – visible on md+ */}
          <div
            className="timeline-line hidden md:block absolute left-[22px] top-0 bottom-0 w-px origin-top"
            style={{
              background:
                "linear-gradient(180deg, hsl(var(--primary) / 0.65), hsl(var(--border)), transparent)",
            }}
          />

          <div className="flex flex-col gap-8">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className="experience-card relative md:pl-14 group"
              >
                {/* Timeline dot */}
                <span className="hidden md:block absolute left-[14px] top-6 w-[18px] h-[18px] rounded-full border-2 border-primary/60 bg-background z-10 group-hover:border-primary group-hover:shadow-[0_0_12px_hsl(var(--primary)/0.5)] transition-all duration-500" />

                {/* Card */}
                <div className="glass rounded-xl p-5 md:p-7 transition-colors duration-300 hover:border-primary/40 cursor-default">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                    <div>
                      <h3 className="font-display text-2xl font-normal text-foreground">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-primary/80 font-light">
                        {exp.organization}
                      </p>
                    </div>
                    <span className="editorial-note whitespace-nowrap">
                      {exp.duration}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground font-light leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-2.5 py-1 rounded-full border border-primary/25 text-primary font-light tracking-wider"
                        style={{
                          boxShadow:
                            "0 0 8px hsl(var(--primary) / 0.1)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
