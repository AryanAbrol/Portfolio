import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaAngular,
  FaAws,
  FaJava,
  FaPython,
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiSpringboot,
  SiFastapi,
  SiMysql,
  SiGooglecloud,
  SiCplusplus,
  SiNextdotjs,
  SiFirebase,
} from "react-icons/si";

const skills = [
  { name: "React", icon: <FaReact size={36} className="text-cyan-400" /> },
  { name: "Next.js", icon: <SiNextdotjs size={36} /> },
  { name: "Angular", icon: <FaAngular size={36} className="text-red-600" /> },
  { name: "Tailwind", icon: <SiTailwindcss size={36} className="text-cyan-500" /> },
  { name: "Node.js", icon: <FaNodeJs size={36} className="text-green-500" /> },
  { name: "Express", icon: <SiExpress size={36} /> },
  { name: "Spring Boot", icon: <SiSpringboot size={36} className="text-green-500" /> },
  { name: "FastAPI", icon: <SiFastapi size={36} className="text-teal-500" /> },
  { name: "JavaScript", icon: <SiJavascript size={36} className="text-yellow-400" /> },
  { name: "TypeScript", icon: <SiTypescript size={36} className="text-blue-500" /> },
  { name: "Python", icon: <FaPython size={36} className="text-yellow-400" /> },
  { name: "Java", icon: <FaJava size={36} className="text-orange-500" /> },
  { name: "C++", icon: <SiCplusplus size={36} className="text-blue-700" /> },
  { name: "MongoDB", icon: <SiMongodb size={36} className="text-green-600" /> },
  { name: "MySQL", icon: <SiMysql size={36} className="text-blue-600" /> },
  { name: "Firebase", icon: <SiFirebase size={36} className="text-yellow-500" /> },
  { name: "AWS", icon: <FaAws size={36} className="text-orange-500" /> },
  { name: "Google Cloud", icon: <SiGooglecloud size={36} className="text-blue-500" /> },
];

const About = () => {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0 z-0 hidden dark:block">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-2/3 w-2/3 rounded-full bg-[radial-gradient(circle_at_center,theme(colors.gray.800),transparent_70%)] opacity-40 blur-3xl" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl mx-auto"
        >
          <div className="w-full text-center">
            <p className="text-lg md:text-xl leading-relaxed text-gray-800 dark:text-neutral-300 mb-16">
              Hello! I'm a Full-Stack Developer who loves to architect and build seamless digital experiences from end-to-end. My passion lies in transforming complex problems into elegant, high-performance applications, from designing robust backend systems to crafting pixel-perfect user interfaces.
            </p>

            <h3 className="text-3xl font-semibold text-gray-900 dark:text-white mb-8">
              Core Technologies
            </h3>
            
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {skills.map((skill) => (
                <div 
                  key={skill.name} 
                  className="flex flex-col items-center justify-center gap-2 p-2 h-28 rounded-xl 
                             bg-gray-100 dark:bg-slate-800
                             border border-neutral-200 dark:border-slate-700
                             transition-colors duration-300
                             hover:border-blue-500"
                >
                  {skill.icon}
                  <p className="text-sm font-medium text-center text-gray-700 dark:text-neutral-300">
                    {skill.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;