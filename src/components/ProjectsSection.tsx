import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import project1 from "@/assets/samudra-ai.jpg";
import project2 from "@/assets/care4elders.png";
import project3 from "@/assets/portfolio-3d-new.jpg";
import project4 from "@/assets/project-4.png";
import project5 from "@/assets/project-5.png";


gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Samudra AI",
    description: "An integrated web platform for the Indian marine community providing real-time ocean data, safety alerts, SOS features, and AI-powered insights for fishermen and marine researchers",
    image: project1,
    tags: ["Html", "CSS 3", "Typescript"],
    link: "https://samudra-india.vercel.app/",
  },
  {
    title: "Care4Elder – Elder's Assistant App",
    description: "Care4Elders is a compassionate support initiative dedicated to providing care, assistance, and well-being services for senior citizens, ensuring they live safely, comfortably, and with dignity.",
    image: project2,
    tags: ["CSS 3", "Typescript", "API"],
    link: "https://care4elders-phi.vercel.app/",
  },
  {
    title: "3D Portfolio",
    description: "Creative developer portfolio with immersive 3D elements",
    image: project3,
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "To-Do App",
    description: "A full-stack task management application with authentication, CRUD operations, and a sleek dark-themed UI",
    image: project4,
    tags: ["Go", "Gin", "PostgreSQL", "JWT Auth"],
  },
  {
    title: "Animation Portfolio",
    description: "Web animation toolkit showcase with smooth interactions",
    image: project5,
    tags: ["GSAP", "Spline", "React"],
  },
];

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );

      if (scrollContainerRef.current) {
        gsap.fromTo(
          scrollContainerRef.current.querySelectorAll(".project-card"),
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: scrollContainerRef.current,
              start: "top 75%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="relative py-16 md:py-32 px-4 sm:px-6 overflow-hidden">
      <div className="section-divider absolute top-0 left-1/4 right-1/4" />
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="mb-12 grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
          <div>
          <p className="editorial-kicker mb-4">02 / Selected work</p>
          <h2 className="editorial-heading text-5xl sm:text-6xl md:text-7xl">
            Ideas are a start. <span className="gradient-text">This is the work.</span>
          </h2>
          </div>
          <p className="max-w-xs text-sm font-light leading-6 text-muted-foreground md:text-right">
            A few things built to solve real problems and move useful ideas into the world.
          </p>
        </div>

        <div
          ref={scrollContainerRef}
          className="grid grid-cols-1 gap-5 pb-2 sm:grid-cols-2 xl:grid-cols-3"
        >
          {projects.map((project, i) => {
            const CardWrapper = project.link ? 'a' : 'div';
            const wrapperProps = project.link ? { href: project.link, target: "_blank", rel: "noopener noreferrer" } : {};
            return (
              <CardWrapper
                key={i}
                {...wrapperProps}
                className={`project-card group overflow-hidden border-b border-border/80 pb-5 no-underline transition-colors duration-300 hover:border-primary/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${i === 0 ? "sm:col-span-2 xl:col-span-2" : ""}`}
              >
                <div className={`relative mb-4 overflow-hidden bg-secondary/60 ${i === 0 ? "aspect-[1.9/1]" : "aspect-[1.55/1]"}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="absolute left-3 top-3 border border-foreground/20 bg-background/85 px-2.5 py-1 text-[9px] uppercase tracking-[0.17em] text-foreground/80">
                    {String(i + 1).padStart(2, "0")} / Selected work
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-normal leading-tight text-foreground sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-[55ch] text-sm font-light leading-6 text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span aria-hidden="true" className="mt-1 shrink-0 text-lg text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </div>
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
