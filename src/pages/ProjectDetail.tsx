import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { projects } from '../lib/projects';
import { IMAGEKIT_URL } from '../config';
import { ArrowLeft, Play, Tag, ExternalLink } from 'lucide-react';

function getYouTubeEmbedUrl(url: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11
    ? `https://www.youtube-nocookie.com/embed/${match[2]}?autoplay=1&rel=0`
    : null;
}

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const projectIndex = projects.findIndex(p => p.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    return (
      <div className="min-h-screen bg-[#080808] text-white flex flex-col justify-between">
        <Navbar />
        <div className="max-w-xl mx-auto text-center py-40 px-5">
          <h1 className="text-4xl font-display font-bold mb-4">Project Not Found</h1>
          <p className="text-white/60 mb-8 font-body">The campaign or case study you are looking for does not exist or has been moved.</p>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 px-8 py-3 bg-brand-red text-white rounded-full font-body uppercase tracking-wider text-sm font-semibold hover:bg-brand-red/90 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Work
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : projects[projects.length - 1];
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : projects[0];

  const firstVideoUrl = project.videos && project.videos.length > 0 ? project.videos[0] : null;
  const embedUrl = firstVideoUrl ? getYouTubeEmbedUrl(firstVideoUrl) : null;

  return (
    <div className="min-h-screen bg-[#080808] text-white selection:bg-brand-red selection:text-white">
      <Navbar />

      <main className="pt-32 pb-24 px-5 md:px-8 max-w-7xl mx-auto">
        {/* Breadcrumb / Back button */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/work')}
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors text-xs md:text-sm uppercase tracking-widest font-body group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Work</span>
          </button>
        </div>

        {/* Header Details */}
        <div className="mb-10 max-w-4xl">
          {project.categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {project.categories.map(cat => (
                <span
                  key={cat}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-red/10 border border-brand-red/20 text-brand-red text-xs font-semibold tracking-wider uppercase font-body"
                >
                  <Tag size={12} />
                  {cat}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold uppercase tracking-tight text-white mb-6 leading-[1.1]">
            {project.title}
          </h1>
        </div>

        {/* Media Showcase (Video Embed or High-Res Poster) */}
        <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden bg-black border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.9)] mb-16">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={project.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <img
              src={`${IMAGEKIT_URL}${project.thumbnail}?tr=w-1600,q-90,f-auto`}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Content & Case Study Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-white/10 pt-12">
          <div className="lg:col-span-8 flex flex-col gap-6 text-white/80 font-body text-base md:text-lg leading-relaxed">
            <h2 className="text-2xl font-display font-medium text-white tracking-wide uppercase">
              Campaign Overview
            </h2>
            {project.content ? (
              <p className="whitespace-pre-line">{project.content}</p>
            ) : (
              <p>
                An impactful entertainment and brand marketing collaboration curated and delivered end-to-end by Go Fish Group. Our strategic alignment ensured maximum brand recall, high organic reach, and sustained audience engagement.
              </p>
            )}

            {firstVideoUrl && (
              <div className="mt-4">
                <a
                  href={firstVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-body text-xs uppercase tracking-widest font-semibold transition-colors"
                >
                  <ExternalLink size={14} />
                  Watch on YouTube
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-4 bg-[#111] p-6 rounded-xl border border-white/5 h-fit">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-red mb-4">
              Project Specs
            </h3>
            <div className="flex flex-col gap-4 text-sm font-body">
              <div>
                <span className="text-white/40 block text-xs uppercase tracking-wider mb-1">Agency</span>
                <span className="text-white font-medium">Go Fish Entertainment</span>
              </div>
              <div>
                <span className="text-white/40 block text-xs uppercase tracking-wider mb-1">Capabilities</span>
                <span className="text-white font-medium">{project.categories.join(', ')}</span>
              </div>
              <div>
                <span className="text-white/40 block text-xs uppercase tracking-wider mb-1">Focus</span>
                <span className="text-white font-medium">Celebrity &amp; Entertainment Marketing</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-20 pt-8 border-t border-white/10 flex justify-between items-center">
          <Link
            to={`/work/${prevProject.slug}`}
            className="flex items-center gap-3 text-white/60 hover:text-white transition-colors text-sm font-body"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Previous:</span>
            <span className="text-white font-medium truncate max-w-[180px] sm:max-w-xs">{prevProject.title}</span>
          </Link>

          <Link
            to={`/work/${nextProject.slug}`}
            className="flex items-center gap-3 text-white/60 hover:text-white transition-colors text-sm font-body text-right"
          >
            <span className="hidden sm:inline">Next:</span>
            <span className="text-white font-medium truncate max-w-[180px] sm:max-w-xs">{nextProject.title}</span>
            <ArrowLeft size={16} className="rotate-180" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
