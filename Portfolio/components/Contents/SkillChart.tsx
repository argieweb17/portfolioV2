import Header from "../utils/Header";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { slideInFromLeft } from "@/utils";
import { useEffect, useRef } from "react";

const skillChartData = [
  { name: "Next.js", value: 99 },
  { name: "React", value: 98 },
  { name: "Laravel", value: 97 },
  { name: "Symfony", value: 96 },
  { name: "TypeScript", value: 95 },
  { name: "JavaScript", value: 94 },
  { name: "Tailwind", value: 93 },
  { name: "Node.js", value: 92 },
  { name: "PostgreSQL", value: 91 },
  { name: "MySQL", value: 97 },
  { name: "Prisma", value: 96 },
];

const AnimatedPercent = ({ value, start }: { value: number; start: boolean }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (!start) return;
    const controls = animate(count, value, { duration: 2.2, ease: "easeOut" });
    return () => controls.stop();
  }, [count, start, value]);

  return <motion.span>{rounded}</motion.span>;
};

const SkillChart = () => {
  const maxValue = 100;
  const chartRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(chartRef, { once: true, amount: 0.3 });

  return (
    <section id="skill-chart" className="z-20">
      <Header
        title="Tech Stack Skill Chart"
        description="A quick view of my strongest development frameworks and tools."
      />

      <div className="relative mx-5 md:mx-20 mt-5 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-6 md:p-8 shadow-2xl backdrop-blur-lg">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-sky-500/10 opacity-60 pointer-events-none rounded-2xl"></div>
        <div className="relative z-10">
          <div
            ref={chartRef}
            className="flex items-end gap-2 md:gap-3 h-[340px] border-l border-b border-slate-500/50 pl-4 pb-3"
          >
            {skillChartData.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={"hidden"}
                whileInView={"visible"}
                viewport={{ once: true }}
                variants={slideInFromLeft(index / 10)}
                className="flex-1 h-full flex flex-col justify-end items-center gap-2"
              >
                <span className="text-cyan-300 text-xs md:text-sm font-semibold">
                  <AnimatedPercent value={skill.value} start={isInView} />%
                </span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{
                    height: isInView ? `${(skill.value / maxValue) * 100}%` : "0%",
                  }}
                  transition={{
                    duration: 1.8,
                    ease: "easeOut",
                    delay: index * 0.1,
                  }}
                  className="w-full max-w-[64px] rounded-t-md bg-gradient-to-b from-blue-500 to-sky-400 shadow-lg"
                  style={{ height: `${(skill.value / maxValue) * 100}%` }}
                ></motion.div>
                <h2 className="text-white font-semibold text-[11px] md:text-sm text-center">
                  {skill.name}
                </h2>
              </motion.div>
            ))}
            <div className="absolute inset-0 pointer-events-none">
              {[20, 40, 60, 80, 100].map((line) => (
                <div
                  key={line}
                  className="absolute left-4 right-0 border-t border-slate-500/20"
                  style={{ bottom: `${(line / maxValue) * 100}%` }}
                ></div>
              ))}
            </div>
            <div className="absolute left-0 top-0 h-full -translate-x-5 text-[10px] md:text-xs text-slate-300">
              <div className="flex h-full flex-col justify-between py-1">
                {[100, 80, 60, 40, 20, 0].map((value) => (
                  <span key={value}>{value}%</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillChart;
