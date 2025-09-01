import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";

const skillCategories = [
  {
    title: "Frontend",
    icon: "fas fa-laptop-code",
    skills: [
      { name: "HTML/CSS", level: 95 },
      { name: "JavaScript", level: 90 },
      { name: "React.js", level: 88 },
      { name: "Tailwind CSS", level: 92 },
    ],
  },
  {
    title: "Backend",
    icon: "fas fa-server",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Python", level: 80 },
      { name: "PHP", level: 78 },
      { name: "Django", level: 75 },
    ],
  },
  {
    title: "Databases",
    icon: "fas fa-database",
    skills: [
      { name: "MySQL", level: 88 },
      { name: "PostgreSQL", level: 82 },
      { name: "MongoDB", level: 80 },
    ],
  },
  {
    title: "Tools & Design",
    icon: "fas fa-tools",
    skills: [
      { name: "Figma", level: 90 },
      { name: "Git/GitHub", level: 85 },
      { name: "Adobe CC", level: 88 },
      { name: "WordPress", level: 92 },
    ],
  },
];

function SkillBar({ skill, animate }: { skill: { name: string; level: number }; animate: boolean }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium" data-testid={`text-skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
          {skill.name}
        </span>
        <span className="text-sm text-muted-foreground" data-testid={`text-skill-level-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
          {skill.level}%
        </span>
      </div>
      <div className="w-full bg-muted rounded-full h-2 skill-bar">
        <div
          className="skill-progress h-2 rounded-full"
          style={{
            width: animate ? `${skill.level}%` : "0%",
          }}
          data-testid={`progress-skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animate) {
          setTimeout(() => setAnimate(true), 500);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [animate]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-skills-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-skills-subtitle">
            A comprehensive toolkit for building modern digital solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <Card key={categoryIndex} className="p-6 card-hover" data-testid={`card-skill-category-${categoryIndex}`}>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${category.icon} text-2xl text-white`}></i>
                </div>
                <h3 className="text-xl font-semibold" data-testid={`text-category-${category.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skillIndex}
                    skill={skill}
                    animate={animate}
                  />
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
