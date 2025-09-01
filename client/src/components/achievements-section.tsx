import { useEffect, useRef, useState } from "react";
import { Users, Clock, Award, FolderOpen } from "lucide-react";

const achievements = [
  {
    icon: FolderOpen,
    value: 150,
    label: "Projects Completed",
    suffix: "+",
  },
  {
    icon: Users,
    value: 85,
    label: "Happy Clients",
    suffix: "+",
  },
  {
    icon: Clock,
    value: 5,
    label: "Years Experience",
    suffix: "",
  },
  {
    icon: Award,
    value: 12,
    label: "Certifications",
    suffix: "",
  },
];

function CounterAnimation({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return;

    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        setHasAnimated(true);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, hasAnimated]);

  return (
    <div className="counter" data-testid={`counter-${target}`}>
      {count}{suffix}
    </div>
  );
}

export default function AchievementsSection() {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animate) {
          setAnimate(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [animate]);

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className="py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-achievements-title">
            Achievements & <span className="gradient-text">Stats</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-achievements-subtitle">
            Numbers that reflect my commitment to excellence
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <div key={index} className="text-center" data-testid={`achievement-item-${index}`}>
                <div className="w-20 h-20 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="text-2xl text-white" />
                </div>
                {animate && (
                  <CounterAnimation target={achievement.value} suffix={achievement.suffix} />
                )}
                <p className="text-muted-foreground font-medium" data-testid={`text-achievement-label-${index}`}>
                  {achievement.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
