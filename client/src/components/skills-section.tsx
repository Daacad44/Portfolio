import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";

const skillCategories = [
  {
    title: "Frontend",
    icon: "fas fa-laptop-code",
    skills: [
      { name: "HTML/CSS", level: 95, icon: "fab fa-html5", color: "#E34F26" },
      { name: "JavaScript", level: 90, icon: "fab fa-js-square", color: "#F7DF1E" },
      { name: "React.js", level: 88, icon: "fab fa-react", color: "#61DAFB" },
      { name: "Tailwind CSS", level: 92, icon: "fas fa-wind", color: "#06B6D4" },
    ],
  },
  {
    title: "Backend",
    icon: "fas fa-server",
    skills: [
      { name: "Node.js", level: 85, icon: "fab fa-node-js", color: "#339933" },
      { name: "Python", level: 80, icon: "fab fa-python", color: "#3776AB" },
      { name: "PHP", level: 78, icon: "fab fa-php", color: "#777BB4" },
      { name: "Django", level: 75, icon: "fas fa-python", color: "#092E20" },
    ],
  },
  {
    title: "Databases",
    icon: "fas fa-database",
    skills: [
      { name: "MySQL", level: 88, icon: "fas fa-database", color: "#4479A1" },
      { name: "PostgreSQL", level: 82, icon: "fas fa-elephant", color: "#336791" },
      { name: "MongoDB", level: 80, icon: "fas fa-leaf", color: "#47A248" },
    ],
  },
  {
    title: "Tools & Design",
    icon: "fas fa-tools",
    skills: [
      { name: "Figma", level: 90, icon: "fab fa-figma", color: "#F24E1E" },
      { name: "Git/GitHub", level: 85, icon: "fab fa-git-alt", color: "#F05032" },
      { name: "Adobe CC", level: 88, icon: "fab fa-adobe", color: "#FF0000" },
      { name: "WordPress", level: 92, icon: "fab fa-wordpress", color: "#21759B" },
    ],
  },
];

function SkillBar({ skill, animate }: { skill: { name: string; level: number; icon: string; color: string }; animate: boolean }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center space-x-2">
          <i className={`${skill.icon} text-lg`} style={{ color: skill.color }}></i>
          <span className="text-sm font-medium" data-testid={`text-skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
            {skill.name}
          </span>
        </div>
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
