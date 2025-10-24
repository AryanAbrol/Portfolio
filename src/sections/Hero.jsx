import { motion } from "framer-motion";
import ShaderBackground from "../components/lightswind/shader-background";
import GradientButton from "../components/lightswind/gradient-button";
import image from "../assets/unnamed.jpg"
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "../components/lightswind/avatar";

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center pt-20">
      <ShaderBackground
        className="absolute inset-0 z-0 hidden dark:block"
        backdropBlurAmount="sm"
        color="#DED1C6" 
      />
      <ShaderBackground
        className="absolute inset-0 z-0 block dark:hidden"
        backdropBlurAmount="sm"
        color="#FFFFFF" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="flex-shrink-0">
            <Avatar className="h-60 w-60 md:h-72 md:w-72 border-4 border-white/10 shadow-lg">
              <AvatarImage src={image} alt="Aryan Abrol" />
              <AvatarFallback className="text-4xl font-semibold">AA</AvatarFallback>
            </Avatar>
          </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white">
          Aryan Abrol
        </h1>
        <p className="text-xl md:text-2xl text-blue-500 dark:text-blue-400 font-semibold mb-8">
          Full Stack Developer
        </p>
        <p className="max-w-2xl mx-auto text-neutral-200 mb-10">
          I build beautiful, responsive, and user-friendly web applications.
          Passionate about clean code and modern web technologies.
        </p>
        <div className="dark">
          <a href="#projects">
            <GradientButton>View my Projects</GradientButton>
          </a>
        </div>
        
      </motion.div>
    </section>
  );
};

export default Hero;