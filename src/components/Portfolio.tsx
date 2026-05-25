import { useState } from 'react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { X, MapPin, Minimize2, Calendar, Layout, MessageSquare } from 'lucide-react';

type FilterType = 'Todos' | 'Moradia' | 'Remodelação' | 'Planta' | 'Comercial';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('Todos');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Filter project arrays dynamically
  const filteredProjects = activeFilter === 'Todos'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  const filters: FilterType[] = ['Todos', 'Moradia', 'Remodelação', 'Planta', 'Comercial'];

  return (
    <section className="py-20 sm:py-28 bg-gray-light" id="projetos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section with brand colors */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="text-left">
            <span className="font-montserrat text-xs sm:text-sm font-extrabold tracking-widest text-gold-primary uppercase">
              Galeria de Trabalho
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-dark mt-2 tracking-tight">
              Os Nossos Projetos
            </h2>
            <div className="w-16 h-1 bg-gold-primary mt-4" />
          </div>

          {/* Dynamic Filter Pills */}
          <div className="flex flex-wrap gap-2" id="portfolio-filter-pills">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 sm:px-5 py-2 rounded-full font-montserrat text-xs font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer border-gold-primary/60 ${
                  activeFilter === filter
                    ? 'bg-gold-primary text-white shadow-md shadow-gold-primary/20'
                    : 'bg-transparent text-gold-primary hover:bg-gold-primary hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Dynamic Grid List with transition fades */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]" id="portfolio-grid">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer relative"
              id={`portfolio-item-${project.id}`}
            >
              {/* Image Frame */}
              <div className="relative aspect-3/2 overflow-hidden bg-stone-100">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  referrerPolicy="no-referrer"
                />
                
                {/* Dourado semi-transparente overlay that appears on Hover */}
                <div className="absolute inset-0 bg-gold-primary/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                  <span className="font-montserrat text-[10px] font-bold tracking-widest text-white uppercase mb-1">
                    {project.category}
                  </span>
                  <h4 className="font-serif text-white text-xl font-bold tracking-tight mb-2 leading-tight">
                    {project.title}
                  </h4>
                  <div className="flex items-center space-x-1.5 text-xs text-stone-100 font-extrabold tracking-widest uppercase">
                    <span>Ver Detalhes</span>
                    <span className="text-sm">→</span>
                  </div>
                </div>
              </div>

              {/* Lower details visible on load */}
              <div className="p-5 border-t border-stone-100 bg-white">
                <div className="flex items-center justify-between">
                  <span className="font-montserrat text-[10px] font-bold uppercase tracking-widest text-gold-primary bg-gold-soft/50 px-2.5 py-1 rounded-sm">
                    {project.category}
                  </span>
                  <div className="flex items-center text-gray-medium space-x-1">
                    <MapPin className="h-3.5 w-3.5 text-gold-primary" />
                    <span className="text-xs font-sans font-medium">
                      {project.location.split(',')[0]}
                    </span>
                  </div>
                </div>
                <h3 className="font-serif text-gray-dark text-base font-bold tracking-tight mt-3 mb-1 line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-xs text-stone-500 font-sans line-clamp-2 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox / Modal for selected Project with details sheet */}
        {selectedProject && (
          <div className="fixed inset-0 bg-gray-dark/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fade-in" id="project-lightbox-overlay">
            <div className="bg-white rounded-2xl w-full max-w-lg md:max-w-3xl shadow-[0_30px_60px_-15px_rgba(184,150,12,0.3)] border-4 border-gold-primary overflow-hidden relative transform duration-300 animate-scale-up" id="project-lightbox-box">
              
              {/* Close Button top-right in box */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-gray-medium hover:text-gold-primary bg-white/90 hover:bg-gold-soft/30 rounded-full p-2.5 shadow-md z-25 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 md:max-h-[85vh] overflow-y-auto">
                {/* Photo Pane */}
                <div className="md:col-span-6 relative bg-gray-dark h-56 md:h-full min-h-[250px] md:min-h-[450px]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-gold-primary text-white font-montserrat text-xs font-bold tracking-wider uppercase px-3.5 py-1.5 rounded-sm shadow-md">
                    {selectedProject.category}
                  </div>
                </div>

                {/* Details Sheet Pane */}
                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    {/* Header */}
                    <div className="flex items-center space-x-1 text-gold-primary mb-2">
                      <MapPin className="h-4 w-4" />
                      <span className="font-montserrat text-xs font-bold uppercase tracking-widest">
                        {selectedProject.location}
                      </span>
                    </div>
                    
                    <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-dark mb-4 leading-tight border-b border-light-grey pb-3">
                      {selectedProject.title}
                    </h3>

                    {/* Description text */}
                    <p className="font-sans text-stone-600 text-sm leading-relaxed mb-6">
                      {selectedProject.description}
                    </p>

                    {/* Spec Sheet Grid containing area, timeline, and layout details */}
                    <div className="grid grid-cols-2 gap-4 mb-8 bg-gray-light/60 p-4 rounded-xl border border-stone-bege/50" id="project-specs">
                      <div className="flex items-center space-x-2.5">
                        <Layout className="h-4.5 w-4.5 text-gold-primary" />
                        <div>
                          <p className="text-[10px] font-montserrat font-extrabold tracking-wider uppercase text-gray-medium leading-none">
                            Área Útil:
                          </p>
                          <p className="text-xs font-bold text-gray-dark mt-0.5">
                            {selectedProject.area}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2.5">
                        <Calendar className="h-4.5 w-4.5 text-gold-primary" />
                        <div>
                          <p className="text-[10px] font-montserrat font-extrabold tracking-wider uppercase text-gray-medium leading-none">
                            Elaboração:
                          </p>
                          <p className="text-xs font-bold text-gray-dark mt-0.5">
                            {selectedProject.timeline}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp contact prompt tailored to this specific project */}
                  <div className="pt-2">
                    <a
                      href={`https://wa.me/258834666316?text=Olá!%20Fiquei%20interessado%20no%20projeto%3A%20${encodeURIComponent(selectedProject.title)}%20em%20${encodeURIComponent(selectedProject.location)}.%20Poderíamos%20falar%20sobre%20ele%3F`}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="w-full text-center shimmer-btn inline-flex items-center justify-center space-x-2 bg-gold-primary hover:bg-gold-light text-white font-montserrat font-extrabold text-xs sm:text-sm tracking-wider uppercase py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
                    >
                      <MessageSquare className="h-4 w-4 fill-current" />
                      <span>Quero um projeto similar</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
