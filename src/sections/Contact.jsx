import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import GradientButton from "../components/lightswind/gradient-button";

const Contact = () => {
  const whatsappNumber = "918618752753";

  return (
    <section className="py-20 text-center">
      <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
        I'm currently open to new opportunities. Feel free to reach out!
      </p>

      <a 
        href="mailto:aryanabrol95@gmail.com" 
        className="inline-block text-white font-bold py-8 px-12 rounded-full transition-transform transform hover:scale-105 mb-12"
      >
        <GradientButton>Say Hello</GradientButton>
      </a>
      <div className="flex justify-center gap-8">
        <a 
          href="https://github.com/AryanAbrol" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-gray-800 dark:text-gray-200 hover:scale-110 transition-transform duration-300"
        >
          <FaGithub size={32} />
        </a>
        <a 
          href="https://www.linkedin.com/in/aryan-abrol-873819233" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-blue-600 hover:scale-110 transition-transform duration-300"
        >
          <FaLinkedin size={32} />
        </a>
        <a 
          href={`https://wa.me/${whatsappNumber}`} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-green-500 hover:scale-110 transition-transform duration-300"
        >
          <FaWhatsapp size={32} />
        </a>
        <a 
          href="mailto:aryanabrol95@gmail.com" 
          className="text-red-500 hover:scale-110 transition-transform duration-300"
        >
          <FaEnvelope size={32} />
        </a>
      </div>
    </section>
  );
};

export default Contact;