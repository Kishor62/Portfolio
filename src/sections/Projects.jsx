import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import todoimage from "../../public/image/Todo-app.png";
import shopmartimage from "../../public/image/Shopmart.png";
import protfoileimage from "../../public/image/Portfolio.png";
const projects = [
  {
    name: "ShopMart E-commerce Website",
    description:
      "A full-featured e-commerce platform with product catalog, cart, checkout, user authentication, and admin dashboard. Built for performance and seamless shopping experience.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "Stripe",
    ],
    liveUrl: "https://shopmart-e-commerce-tz1f.vercel.app/",
    githubUrl: "https://github.com/Kishor62/Shopmart-E-commerce.git",
    image: shopmartimage,
  },
  {
    name: "Todo-App",
    description:
      "A full-stack MERN Todo App featuring user authentication (Login & Sign Up), task management, CRUD operations, REST APIs, and MongoDB database integration with a responsive React interface.",
    technologies: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    liveUrl: "https://todo-app-mg2h.vercel.app/",
    githubUrl: "https://github.com/Kishor62/Todo-app.git",
    image: todoimage,
  },
  {
    name: "Personal Portfolio Website",
    description:
      "A premium animated portfolio showcasing projects, skills, and experience with smooth Framer Motion animations, glassmorphism design, and full responsiveness.",
    technologies: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    liveUrl: "#",
    githubUrl: "https://github.com/yourusername/portfolio",
    image: protfoileimage,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading title="Featured Projects" subtitle="My Work" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
