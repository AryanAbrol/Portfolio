import ProjectCard from '../components/ProjectCard';

const projectsData = [
  {
    title: 'Product Store',
    description: 'A full-featured E-commerce site with cart, checkout, and Filter Functionality.',
    image: 'https://i.ibb.co/xp4cCD2/Screenshot-2025-10-01-110610.png',
    tags: ['React', 'Hooks', 'Fetch'],
    liveUrl: 'https://product-store-react.web.app/',
    repoUrl: '#',
  },
  {
    title: 'ShopNext',
    description: 'A E-commerce site with Product cards, Searchbar and filter sidebar.',
    image: 'https://i.ibb.co/whfCXSF3/Screenshot-2025-10-01-105430.png',
    tags: ['Angular', 'CSS', 'Angular Directives', 'Firebase'],
    liveUrl: 'https://product-store-angular.web.app/',
    repoUrl: '#',
  },
  {
    title: 'Ticket Booking System',
    description: 'The very website you are looking at, built with modern technologies.',
    image: 'https://t3.ftcdn.net/jpg/16/86/83/92/360_F_1686839216_QPQthElhKOr1pBELo7EXnsHPy6KmN3kq.jpg',
    tags: ['React', 'Redux', 'FastApi', 'Spring Boot', 'SqlLite', 'Firebase', 'Google Cloud'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    title: 'Nodejs Agent Api',
    description: 'The very website you are looking at, built with modern technologies.',
    image: 'https://bs-uploads.toptal.io/blackfish-uploads/components/open_graph_image/10227551/og_image/optimized/secure-rest-api-in-nodejs-18f43b3033c239da5d2525cfd9fdc98f.png',
    tags: ['Nodejs', 'Expressjs', 'MongoDb','Jwt'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    title: 'Quantiphi-Rest',
    description: 'The very website you are looking at, built with modern technologies.',
    image: 'https://voyager.postman.com/social-preview/ai-agent-builder-unfurl-social-preview.png',
    tags: ['Angular', 'TailwindCss', 'Nodejs', 'LLM', 'Open-APi'],
    liveUrl: '#',
    repoUrl: '#',
  },
];

const Projects = () => {
  return (
    <section className="py-20">
      <h2 className="text-4xl font-bold text-center mb-12">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projectsData.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;