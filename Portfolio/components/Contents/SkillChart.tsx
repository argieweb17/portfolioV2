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

const chartColors = [
  "#38bdf8",
  "#0ea5e9",
  "#0284c7",
  "#0369a1",
  "#22d3ee",
  "#2dd4bf",
  "#3b82f6",
  "#2563eb",
  "#14b8a6",
  "#60a5fa",
  "#06b6d4",
];

const getConicGradient = () => {
  const total = skillChartData.reduce((sum, item) => sum + item.value, 0);
  let current = 0;
  const stops = skillChartData.map((item, index) => {
    const start = (current / total) * 100;
    current += item.value;
    const end = (current / total) * 100;
    return `${chartColors[index]} ${start}% ${end}%`;
  });
  return `conic-gradient(${stops.join(", ")})`;
};

const AnimatedPercent = ({
  value,
  start,
}: {
  value: number;
  start: boolean;
}) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (!start) return;
    const controls = animate(count, value, { duration: 2, ease: "easeOut" });
    return () => controls.stop();
  }, [count, start, value]);

  return <motion.span>{rounded}</motion.span>;
};

const SkillChart = () => {
  const legendRef = useRef<HTMLDivElement>(null);
  const shouldCount = useInView(legendRef, { once: true, amount: 0.3 });

  return (
    <section id="skill-chart" className="z-20">
      <Header
        title="Tech Stack Skill Chart"
        description="A quick view of my strongest development frameworks and tools."
      />

      <div className="mx-5 md:mx-20 mt-5 p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="flex items-center justify-center"
          >
            <motion.div
              initial={{ rotate: 0 }}
              whileInView={{ rotate: -360 }}
              viewport={{ once: true }}
              transition={{ duration: 2.8, ease: "easeInOut" }}
              className="relative h-[320px] w-[320px] md:h-[430px] md:w-[430px]"
            >
              <div
                className="h-full w-full rounded-full shadow-[0_0_30px_rgba(56,189,248,0.25)]"
                style={{ background: getConicGradient() }}
              ></div>
              <div className="absolute inset-[23%] rounded-full bg-slate-900/95 border border-cyan-500/20 flex flex-col items-center justify-center text-center px-4">
                <h3 className="text-white font-bold text-xl md:text-2xl">
                  Tech Stack
                </h3>
                <p className="text-cyan-300 text-sm md:text-base">Proficiency Mix</p>
              </div>
            </motion.div>
          </motion.div>

          <div ref={legendRef} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {skillChartData.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={"hidden"}
                whileInView={"visible"}
                viewport={{ once: true }}
                variants={slideInFromLeft(index / 10)}
                className="rounded-xl border border-white/10 bg-slate-900/60 p-3 flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-sm"
                    style={{ backgroundColor: chartColors[index] }}
                  ></span>
                  <h2 className="text-white font-semibold text-xs md:text-sm">
                    {skill.name}
                  </h2>
                </div>
                <span className="text-cyan-300 font-semibold text-sm">
                  <AnimatedPercent value={skill.value} start={shouldCount} />%
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillChart;
