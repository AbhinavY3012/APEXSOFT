import React from 'react';
import { useNavigate } from 'react-router-dom';

const Portfolio = () => {
  const navigate = useNavigate();

  const handleGetInTouch = () => {
    navigate('/contact');
  };

  const projects = [
    {
      title: "E-commerce Platform Overhaul",
      description: "Complete redesign and development of a scalable e-commerce platform for a leading retail brand, resulting in a 40% increase in conversions.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPjyNCV2PQ5qiTiHgBNY-L8i81fflMhJze33wpaetpOTW5g1Dd2idLjYXDI_Xw9i6XyPHoXpjMcKAIKgUldNCBWHkkeFzmzoSx8SUuxJ6f8KXrZOc2qYEoSgR1KZuH0DACOnyNUC_ki1QIVB2v1rl9a3B4OaWU8sckDUW8pE4FeiKZ_vtzDS93J1fzejDJyXfTbFZ2QkfEXkB3TpMRPNOQIpc1Gsa2wVYGLdR3--A49gKPr0Fnq2K83XEbNazPDlIghXOBDtrNw50",
      technologies: ["React", "Node.js", "PostgreSQL", "AWS"]
    },
    {
      title: "Mobile Banking Application",
      description: "Developed a secure and user-friendly mobile banking application for a financial institution, featuring biometric login and P2P payments.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZL36PHcnTTmFgwpSv0toF6PiB3Bp4FUcP1XIXz0IPNFw_CQAz_-So_xko8IVCAoHeoG6EVbzVC6-tlor9I7WvKjbgQlCXzNp8M_ew0b9wtUvsKAr2YjfHOY2d-9aADR9fI_7G0LRKUiiRwxLo4tqkh7t9OSi1ocppkeqy9ah_Cobn-oVaut6UPfjYYb_FOPbHN_egJYIJ-931UFwAXP9CvY_6IfIHmXNqGzl0Z1bMROJNFHUW1k_jP5M1tNYBE3NMLwbEp7oBpv0",
      technologies: ["Swift (iOS)", "Kotlin (Android)", "Firebase"]
    },
    {
      title: "Healthcare Management System",
      description: "Built a comprehensive HIPAA-compliant management system for a healthcare provider, streamlining patient records and appointment scheduling.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPuoMsbCGMYBq6peb06v9_CFvyHEB0N2Me5RVS9L_Q7_uUBbTjnBfK3ZsTX_w2CKRi1FwXVwhLv-EJTEbxLBxp5kPc8ZZTw-3RmWtf0-NITqCYFbbXKoPA5eSbAM6bbGTUxvgJm7MOubOhHhS5Ibg-Opons4ggkIZNMYFjYMFhjBXwE0z6JjYxZxTRbTzKOqZaYsAvOdI0qj342Pc9guTxDpOkyOSeL2wrZFSy9g4g_B3-NHlT4creLdQ4ML_FJywVKO030CjyT88",
      technologies: ["Angular", ".NET Core", "MS SQL Server", "Azure"]
    },
    {
      title: "AI-Powered Analytics Platform",
      description: "Created an AI-driven platform that provides predictive analytics and data visualization for a marketing firm, improving campaign ROI by 25%.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1v45lno72NTLi32BYCETkwSeuuYgeDnhwTFDaz581ntIN9zKFcvrSVJ_XyfdsiWQ9M5NoTjVrrn6SG9kovOAXizBhyQlz6AvAm2OpQUtABbvXeD4rdQSf5g6dw2drLXOSmN02_6dV50pa7-c4iTAfYrQ1eJT6D--ys2s0UayMPzWLR6GkWrr2kqXnTjACUu8l5HPYV_fil9-LPhW-XeX86YzP_3s8DC-1zIPcu3ohtbMSKqd1Pe7L-jz7YYaiV26-gSE7wtnsATo",
      technologies: ["Python (Flask)", "Vue.js", "TensorFlow", "Docker"]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-white dark:bg-gray-900 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white">Our Portfolio</h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A showcase of our successful projects and the innovative solutions we've delivered for our clients.
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 sm:py-24 bg-background-light dark:bg-background-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {projects.map((project, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-16 items-start ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={`group ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="overflow-hidden rounded-lg shadow-lg mb-6">
                    <img 
                      alt={project.title}
                      className="w-full h-auto transform group-hover:scale-105 transition-transform duration-500" 
                      src={project.image}
                    />
                  </div>
                </div>
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="bg-primary/10 text-primary text-xs font-semibold px-2.5 py-0.5 rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button className="font-semibold text-primary hover:underline flex items-center gap-2">
                    View Case Study 
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary/90 dark:bg-primary/90 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Have a project in mind?</h2>
          <p className="max-w-2xl mx-auto mb-8 text-lg">
            Let's collaborate to build the next generation of software solutions. Our team is ready to turn your vision into reality.
          </p>
          <button 
            onClick={handleGetInTouch}
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-all duration-300 ease-out shadow-lg hover:shadow-xl transform hover:scale-105 hover:-translate-y-1 animate-pulse hover:animate-none focus:outline-none focus:ring-4 focus:ring-primary-300"
          >
            Get in Touch
          </button>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
