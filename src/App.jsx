import { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import MagicLoader from "./components/lightswind/magic-loader";
import { useToast } from "./components/hooks/use-toast";
import { Toaster } from "./components/lightswind/toaster";

const navItems = ["Home", "About", "Projects", "Resume", "Contact"];
const scrollableSectionIds = ["home", "about", "projects", "contact"];
const ANIMATION_DURATION = 700;

function App() {
  const { mode } = useSelector((state) => state.theme);
  const [isLoading, setIsLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      toast({
        title: "Welcome! 👋",
        description: "Welcome to my portfolio Website. Hope to connect with you soon!",
        variant: "info",
      });
    }
  }, [isLoading, toast]);

  const updateActiveIndexOnScroll = useCallback(() => {
    const scrollPosition = window.scrollY;
    const threshold = window.innerHeight * 0.4;
    
    let currentActiveIndex = 0;

    for (let i = navItems.length - 1; i >= 0; i--) {
      const sectionId = navItems[i].toLowerCase();
      if (scrollableSectionIds.includes(sectionId)) {
        const section = document.getElementById(sectionId);
        if (section) {
          const sectionTop = section.offsetTop;
          if (scrollPosition >= sectionTop - threshold) {
            currentActiveIndex = i;
            break;
          }
        }
      }
    }

    setActiveIndex(prevIndex => {
      if (prevIndex !== currentActiveIndex) {
        return currentActiveIndex;
      }
      return prevIndex;
    });
  }, []); 

  useEffect(() => {
    window.addEventListener("scroll", updateActiveIndexOnScroll);
    return () => {
      window.removeEventListener("scroll", updateActiveIndexOnScroll);
    };
  }, [updateActiveIndexOnScroll]);


  const handleItemClick = (index) => {
    const itemName = navItems[index];

    if (itemName === "Resume") {
      setActiveIndex(index);
      setTimeout(() => {
        const resumeUrl = 'https://drive.google.com/file/d/1--8wRqQu9WFhybJiZ0M2IRT4YDOoy95z/view?usp=drivesdk';
        window.open(resumeUrl, '_blank');
        updateActiveIndexOnScroll();

      }, ANIMATION_DURATION);

    } else {
      setActiveIndex(index);
      const sectionId = itemName.toLowerCase();
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <>
      {isLoading ? (
        <div className="h-screen w-screen flex items-center justify-center bg-gray-900">
          <MagicLoader size={150} speed={0.8} hueRange={[180, 220]} />
        </div>
      ) : (
        <div className={mode === "dark" ? "dark" : ""}>
          <div className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-500">
            <Navbar
              navItems={navItems}
              activeIndex={activeIndex}
              onItemClick={handleItemClick}
            />
            <main className="container mx-auto px-6 md:px-12">
              <div id="home"><Hero /></div>
              <div id="about"><About /></div>
              <div id="projects"><Projects /></div>
              <div id="contact"><Contact /></div>
            </main>
            <footer className="text-center py-6 text-sm text-gray-500">
              © {new Date().getFullYear()} Aryan Abrol. All Rights Reserved.
            </footer>
             <Toaster />
          </div>
        </div>
      )}
    </>
  );
}

export default App;