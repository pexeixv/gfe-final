import { motion } from 'motion/react';
import { useInView } from '../../hooks/useInView';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { IMAGEKIT_URL } from '../../config';
import { projects } from '../../lib/projects';
import Masonry from 'masonry-layout';
import imagesLoaded from 'imagesloaded';

interface WorkGridProps {
  rows?: number;
  hasFilters?: boolean;
  hasViewMore?: boolean;
}

const ALL_FILTERS = [
  'All',
  'Celebrity Engagement',
  'Media Consulting',
  'Entertainment Partnerships',
  'Sports Partnerships',
  'Content & Ad Film Production',
  'PR & Communications'
];

export function WorkGrid({ rows, hasFilters = false, hasViewMore = false }: WorkGridProps) {
  const [ref, inView] = useInView();
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = projects.filter(p => {
    if (activeFilter === 'All') return true;
    return p.categories.includes(activeFilter);
  });

  const displayLimit = rows ? rows * 4 : filteredProjects.length;
  const displayedProjects = filteredProjects.slice(0, displayLimit);

  const gridRef = useRef<HTMLDivElement>(null);
  const masonryRef = useRef<Masonry | null>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    // Initialize Masonry
    masonryRef.current = new Masonry(gridRef.current, {
      itemSelector: '.masonry-item',
      columnWidth: '.masonry-sizer',
      gutter: 20,
      percentPosition: true,
      transitionDuration: '0.2s',
    });

    const imgLoad = imagesLoaded(gridRef.current);
    imgLoad.on('progress', () => {
      masonryRef.current?.layout?.();
    });

    return () => {
      masonryRef.current?.destroy?.();
    };
  }, [displayedProjects]);

  return (
    <section className="bg-[#080808] py-20 px-5 md:px-8 w-full max-w-[1600px] mx-auto" ref={ref}>
      {hasFilters && (
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {ALL_FILTERS.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-body text-[14px] uppercase tracking-wider transition-all duration-300 border ${
                activeFilter === filter 
                  ? 'bg-brand-red border-brand-red text-white' 
                  : 'bg-transparent border-white/20 text-white/70 hover:border-white/60'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      )}

      <div ref={gridRef} className="w-full relative">
        <div className="masonry-sizer w-full md:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.33px)] xl:w-[calc(25%-15px)]"></div>
        {displayedProjects.map((item, i) => (
          <motion.div
            key={item.slug}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.6, delay: Math.min(i * 0.1, 1), ease: 'easeOut' }}
            className={`masonry-item relative overflow-hidden group w-full md:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.33px)] xl:w-[calc(25%-15px)] mb-5`}
          >
            <Link to={`/work/${item.slug}`} className="block w-full h-full">
              <div className="absolute inset-0 bg-[#E8232A00] group-hover:bg-[#E8232A80] transition-opacity duration-300 z-10 flex items-center justify-center p-6 text-center">
                 <h3 className="text-white opacity-0 group-hover:opacity-100 text-xl md:text-[22px] font-body tracking-wide font-normal drop-shadow-md">
                  {item.title}
                </h3>
              </div>
              <img 
                src={`${IMAGEKIT_URL}${item.thumbnail}`} 
                alt={item.title} 
                className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
                loading="lazy"
              />
            </Link>
          </motion.div>
        ))}
      </div>

      {hasViewMore && (
        <div className="flex justify-center mt-16">
          <Link 
            to="/work"
            className="inline-block px-10 py-4 border border-white/20 text-white font-body uppercase tracking-[0.15em] text-[14px] rounded-full hover:bg-white hover:text-black transition-colors duration-300"
          >
            View All Work
          </Link>
        </div>
      )}
    </section>
  );
}
