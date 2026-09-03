import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  BookOpen, 
  ArrowRight, 
  HeartHandshake, 
  Leaf, 
  Globe2 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const OurStoriesSection: React.FC = () => {
  const { setActivePage, setSelectedBlogPost, blogPosts } = useApp();

  const storyItems = [
    {
      title: 'The Guardians of Ceylon Cinnamon: A 70-Year Family Legacy',
      excerpt: 'In the lush red loam soils of Galle and Matara, peeling true cinnamon quills is a sacred generational craft done by hand.',
      image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80',
      tag: 'Heritage & Origins',
      author: 'Estate Master Senaka Perera',
      readTime: '5 min read'
    },
    {
      title: 'Ethical Agroforestry in the Western Ghats: Protecting Biodiversity',
      excerpt: 'How multi-layered polyculture canopies provide sanctuary for endangered hornbills while nurturing world-class Malabar black peppercorns.',
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
      tag: 'Sustainability',
      author: 'Richmount Ecology Desk',
      readTime: '7 min read'
    },
    {
      title: 'Pampore Plateau: The High-Altitude Saffron Blossom Harvest',
      excerpt: 'At dawn in late autumn, purple Crocus flowers bloom across Kashmir. Discover why hand-separating Mogra stigmas demands absolute precision.',
      image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80',
      tag: 'Harvest Chronicles',
      author: 'Chef Tariq Al-Mansoor',
      readTime: '4 min read'
    }
  ];

  return (
    <section className="py-20 bg-white border-b border-[#DFEAE2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2ECE5] text-[#007832] text-xs font-semibold uppercase tracking-wider mb-3">
              <BookOpen className="w-3.5 h-3.5 text-[#76BD1F]" />
              Farm to Table Heritage
            </div>
            <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-[#142419] tracking-tight">
              Our Stories & Farm Origins
            </h2>
            <p className="text-[#4B6353] text-sm sm:text-base mt-2 max-w-xl">
              Step into the fragrant plantations where centuries of agricultural heritage meet modern purity science.
            </p>
          </div>

          <button
            onClick={() => setActivePage('stories')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#007832] hover:text-[#76BD1F] transition-colors group cursor-pointer"
          >
            <span>Read All Origin Chronicles</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Stories Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {storyItems.map((story, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => {
                const matchedBlog = blogPosts[idx] || blogPosts[0];
                setSelectedBlogPost(matchedBlog);
                setActivePage('blog');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group bg-[#FBFDF9] rounded-2xl border border-[#DFEAE2] overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div className="relative h-56 w-full overflow-hidden bg-[#E2ECE5]">
                <img
                  src={story.image}
                  alt={story.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-md text-xs font-semibold bg-[#007832] text-white shadow-xs">
                    {story.tag}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 text-xs text-[#A9D2BB] font-medium bg-black/60 px-2 py-0.5 rounded-sm backdrop-blur-xs">
                  {story.readTime}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-medium text-[#4A9A6B] block mb-2">
                    By {story.author}
                  </span>
                  <h3 className="font-serif-title text-xl font-bold text-[#142419] group-hover:text-[#007832] transition-colors mb-3 leading-snug">
                    {story.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B6353] leading-relaxed mb-4">
                    {story.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DFEAE2] flex items-center justify-between text-xs font-bold text-[#007832] group-hover:text-[#76BD1F]">
                  <span>Explore Story</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Heritage Trust Badges */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-[#DFEAE2]">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-[#F3F8F4] border border-[#DFEAE2]">
            <HeartHandshake className="w-8 h-8 text-[#007832] shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-[#142419]">Direct Farmer Partnerships</h4>
              <p className="text-xs text-[#4B6353]">Guaranteed price premiums paid above market rates.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-[#F3F8F4] border border-[#DFEAE2]">
            <Leaf className="w-8 h-8 text-[#76BD1F] shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-[#142419]">100% Biodynamic Soils</h4>
              <p className="text-xs text-[#4B6353]">Zero toxic synthetic pesticides or microplastic runoff.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-[#F3F8F4] border border-[#DFEAE2]">
            <Globe2 className="w-8 h-8 text-[#4A9A6B] shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-[#142419]">Complete Traceability</h4>
              <p className="text-xs text-[#4B6353]">QR code verifiable lot numbers on every master bag.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
