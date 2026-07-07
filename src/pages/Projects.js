import React from 'react';
import Reveal from '../components/Reveal';
import buildingImage from '../assets/building.png';

const Projects = () => {
  const projectList = [
    {
      title: "THE HORIZON TOWER",
      category: "RESIDENTIAL",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEuuR7QoSKhY4PN3inji1UL8fd7GruMAbnTpxxEB2FUA30oocwBRKC9FTImv9s_u7UKo7ZgR8-3pK4a7PrcD_g0Rhh6dOL_zcNEHaoRUnawQ-EquAJNEck_N77ECGy65btqoOhh50jFaY2UzN3ccSUQEjqpwHHLBVbFyGBeJ9tLYO7aq3k6SoO7oF2jy7kzH91Jn5bNIC6hz6xd7r1w1d1XJFDDDqFf3lMFCJkyv4ePUiaxiiR0OAL3pH60VgIGVtyVayQMPbhyPU"
    },
    {
      title: "AURORA PLAZA",
      category: "COMMERCIAL",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuByd3nHdLV07J9eH6mZfaAVbqz-GnbyTt5uMyEgcyUPXXYPADaJXi2GpllcAaeH4HCvxYKcCXSYlw4GpMkoWKfwq3LP3agggmnPJZqhlVNBrRKwUzg2BB4CZV8sIBZPNJS6ybzKuueF_a-s7osVcUQWqNM6K81lfXoxYsAjDhmpg6RFlybktq5ONlBzMUbwb9uAPwMoe3I4m7l9fN8_Xem064qgzcotigqFd0OWvt4apKxgsnpdpSakhmhf-xuTbNe3QUKtTiXCLtI"
    },
    {
      title: "ZENITH ESTATES",
      category: "RESIDENTIAL",
      image: buildingImage
    }
  ];

  return (
    <div className="pt-32 pb-20 px-6 md:px-margin-desktop min-h-screen">
      <div className="max-w-container-max mx-auto">
        <Reveal>
          <div className="mb-16">
            <h1 className="font-display-lg text-display-lg text-on-surface mb-6">
              OUR <span className="text-secondary font-medium">PROJECTS</span>
            </h1>
            <div className="w-12 h-px bg-secondary mb-8"></div>
            <p className="font-body-md text-on-surface-variant max-w-2xl">
              Explore our portfolio of iconic developments that redefine luxury and functionality. Each project is a masterpiece designed with precision and care.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, index) => (
            <Reveal key={index} delay={0.2 * (index + 1)}>
              <div className="group relative overflow-hidden h-[450px] border border-outline-variant/30 flex items-end cursor-pointer">
                <div className="absolute inset-0 bg-surface-container-low">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src={project.image} 
                    alt={project.title}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div className="relative z-10 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="font-label-caps text-[10px] text-secondary tracking-widest mb-2 block">{project.category}</span>
                  <h3 className="font-headline-lg text-[20px] text-on-surface mb-2 flex items-center justify-between">
                      {project.title}
                      <span className="material-symbols-outlined text-[18px] opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300">arrow_forward</span>
                  </h3>
                  <div className="w-0 h-px bg-secondary group-hover:w-full transition-all duration-500 ease-in-out mt-4"></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
