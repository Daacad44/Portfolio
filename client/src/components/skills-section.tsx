import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiDjango,
  SiPhp,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiFirebase,
  SiFigma,
  SiAdobexd,
  SiAdobephotoshop,
  SiGit,
  SiWordpress,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import { Monitor, Server, Database, Palette, type LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

interface SkillEntry {
  name: string;
  level: number;
  icon: IconType;
  color: string;
}

interface SkillCategory {
  title: string;
  icon: LucideIcon;
  gradient: string;
  skills: SkillEntry[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: Monitor,
    gradient: "from-blue-500 to-purple-600 dark:from-blue-600 dark:to-purple-700",
    skills: [
      { name: "HTML5", level: 95, icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", level: 92, icon: SiCss3, color: "#1572B6" },
      { name: "JavaScript", level: 90, icon: SiJavascript, color: "#F7DF1E" },
      { name: "React", level: 88, icon: SiReact, color: "#61DAFB" },
      { name: "TypeScript", level: 85, icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", level: 92, icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    gradient: "from-green-500 to-teal-600 dark:from-green-600 dark:to-teal-700",
    skills: [
      { name: "Node.js", level: 85, icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", level: 83, icon: SiExpress, color: "#000000" },
      { name: "Python", level: 80, icon: SiPython, color: "#3776AB" },
      { name: "Django", level: 75, icon: SiDjango, color: "#092E20" },
      { name: "PHP", level: 78, icon: SiPhp, color: "#777BB4" },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    gradient: "from-orange-500 to-red-600 dark:from-orange-600 dark:to-red-700",
    skills: [
      { name: "MySQL", level: 88, icon: SiMysql, color: "#4479A1" },
      { name: "PostgreSQL", level: 82, icon: SiPostgresql, color: "#336791" },
      { name: "MongoDB", level: 80, icon: SiMongodb, color: "#47A248" },
      { name: "Redis", level: 75, icon: SiRedis, color: "#DC382D" },
      { name: "Firebase", level: 78, icon: SiFirebase, color: "#FFCA28" },
    ],
  },
  {
    title: "Tools & Design",
    icon: Palette,
    gradient: "from-pink-500 to-violet-600 dark:from-pink-600 dark:to-violet-700",
    skills: [
      { name: "Figma", level: 90, icon: SiFigma, color: "#F24E1E" },
      { name: "Adobe XD", level: 85, icon: SiAdobexd, color: "#FF61F6" },
      { name: "Photoshop", level: 88, icon: SiAdobephotoshop, color: "#31A8FF" },
      { name: "Git/GitHub", level: 85, icon: SiGit, color: "#F05032" },
      { name: "VS Code", level: 95, icon: VscCode, color: "#007ACC" },
      { name: "WordPress", level: 92, icon: SiWordpress, color: "#21759B" },
    ],
  },
];

function SkillBar({ skill, animate }: { skill: SkillEntry; animate: boolean }) {
  const IconComponent = skill.icon;
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center space-x-2">
          <IconComponent className="text-lg tech-icon" style={{ color: skill.color }} />
          <span className="text-sm font-medium" data-testid={`text-skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
            {skill.name}
          </span>
        </div>
        <span className="text-sm text-muted-foreground" data-testid={`text-skill-level-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
          {skill.level}%
        </span>
      </div>
      <div 
        className="w-full bg-muted rounded-full h-2 skill-bar" 
        role="progressbar" 
        aria-valuenow={skill.level} 
        aria-valuemin={0} 
        aria-valuemax={100}
        aria-label={`${skill.name} skill level`}
      >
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
                <div className={`w-16 h-16 bg-gradient-to-r ${category.gradient} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg skill-category-icon`}>
                  <category.icon className="text-2xl text-white animate-pulse-slow" />
                </div>
                <h3 className="text-xl font-semibold" data-testid={`text-category-${category.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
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
