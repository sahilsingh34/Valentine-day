import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, X, ZoomIn, ChevronLeft, ChevronRight, Share2, Download } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface GalleryImage {
  id: number;
  src: string;
  title: string;
  description: string;
  likes: number;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: '/gallery-1.jpg',
    title: 'Cozy Moments',
    description: 'Sharing warmth and love over a cup of coffee',
    likes: 234,
  },
  {
    id: 2,
    src: '/gallery-2.jpg',
    title: 'Flower Surprise',
    description: 'The joy of receiving unexpected flowers',
    likes: 189,
  },
  {
    id: 3,
    src: '/gallery-3.jpg',
    title: 'Heart Full of Love',
    description: 'Celebrating love with a heart full of joy',
    likes: 312,
  },
  {
    id: 4,
    src: '/gallery-4.jpg',
    title: 'Gift of Love',
    description: 'The happiness of giving and receiving',
    likes: 278,
  },
];

const Gallery = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [likedImages, setLikedImages] = useState<Set<number>>(new Set());
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        '.gallery-title',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Gallery items masonry stagger animation
      const items = sectionRef.current?.querySelectorAll('.gallery-item');
      if (items) {
        gsap.fromTo(
          items,
          { y: 80, opacity: 0, scale: 0.85, rotateX: -20 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            duration: 1,
            stagger: {
              each: 0.15,
              from: 'start',
            },
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Parallax on images
      items?.forEach((item, i) => {
        gsap.to(item, {
          y: (i % 2 === 0 ? -30 : 30),
          ease: 'none',
          scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Lightbox navigation
  const nextImage = useCallback(() => {
    const next = (currentIndex + 1) % galleryImages.length;
    setCurrentIndex(next);
    setSelectedImage(galleryImages[next]);
  }, [currentIndex]);

  const prevImage = useCallback(() => {
    const prev = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    setCurrentIndex(prev);
    setSelectedImage(galleryImages[prev]);
  }, [currentIndex]);

  const openLightbox = (image: GalleryImage, index: number) => {
    setSelectedImage(image);
    setCurrentIndex(index);

    gsap.fromTo(
      '.lightbox-overlay',
      { opacity: 0 },
      { opacity: 1, duration: 0.3 }
    );
    gsap.fromTo(
      '.lightbox-content',
      { scale: 0.8, opacity: 0, y: 50 },
      { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.7)' }
    );
  };

  const closeLightbox = () => {
    gsap.to('.lightbox-content', {
      scale: 0.8,
      opacity: 0,
      y: 50,
      duration: 0.3,
    });
    gsap.to('.lightbox-overlay', {
      opacity: 0,
      duration: 0.3,
      onComplete: () => setSelectedImage(null),
    });
  };

  const toggleLike = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setLikedImages(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
        // Animate heart
        gsap.fromTo(
          `.like-btn-${id}`,
          { scale: 1 },
          { scale: 1.4, duration: 0.2, yoyo: true, repeat: 1 }
        );
      }
      return newSet;
    });
  };

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative py-20 sm:py-32 overflow-hidden scroll-section"
    >
      {/* Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#ffc6c7]/30 to-transparent rounded-full blur-[200px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#ff8ba7]/20 to-transparent rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="gallery-title text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-5 h-5 text-[#ff8ba7]" fill="#ff8ba7" />
            <span className="text-[#ff8ba7] font-semibold uppercase tracking-wider text-sm">
              Memories
            </span>
            <Heart className="w-5 h-5 text-[#ff8ba7]" fill="#ff8ba7" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#33272a] dark:text-[#fffffe] mb-4 font-['Petrona']">
            Moments of <span className="gradient-text">Love</span>
          </h2>
          <p className="text-lg text-[#33272a] dark:text-[#fffffe]/90 max-w-2xl mx-auto">
            Capturing the beauty of togetherness in every frame
          </p>
        </div>

        {/* Gallery Grid - Masonry Style */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => {
            const isHovered = hoveredId === image.id;
            const isLiked = likedImages.has(image.id);

            return (
              <div
                key={image.id}
                className={`gallery-item relative group cursor-pointer ${index === 0 || index === 3 ? 'sm:row-span-2' : ''
                  }`}
                style={{ perspective: '1000px' }}
                onMouseEnter={() => setHoveredId(image.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => openLightbox(image, index)}
              >
                <div
                  className={`relative overflow-hidden rounded-2xl shadow-lg transition-all duration-500 ${isHovered ? 'shadow-2xl scale-[1.02]' : ''
                    }`}
                  style={{
                    height: index === 0 || index === 3 ? '520px' : '250px',
                    transform: isHovered ? 'rotateY(-5deg) rotateX(5deg)' : 'rotateY(0) rotateX(0)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Image */}
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  />

                  {/* Gradient Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-[#33272a]/90 via-[#33272a]/30 to-transparent transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                  />

                  {/* Content Overlay */}
                  <div
                    className={`absolute inset-0 flex flex-col justify-end p-5 transition-all duration-500 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                      }`}
                  >
                    <h3 className="text-xl font-bold text-white mb-1 font-['Petrona'] drop-shadow-md">
                      {image.title}
                    </h3>
                    <p className="text-white/90 text-sm mb-3 drop-shadow-sm">{image.description}</p>

                    {/* Like Button */}
                    <div className="flex items-center justify-between">
                      <button
                        onClick={(e) => toggleLike(e, image.id)}
                        className={`like-btn-${image.id} flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 ${isLiked
                            ? 'bg-[#ff8ba7] text-white'
                            : 'bg-white/20 text-white hover:bg-white/30'
                          }`}
                      >
                        <Heart
                          className="w-4 h-4"
                          fill={isLiked ? 'white' : 'none'}
                        />
                        <span className="text-sm">
                          {image.likes + (isLiked ? 1 : 0)}
                        </span>
                      </button>

                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <ZoomIn className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Border Glow on Hover */}
                  <div
                    className={`absolute inset-0 rounded-2xl border-2 border-[#ff8ba7] transition-opacity duration-500 pointer-events-none ${isHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                    style={{ boxShadow: '0 0 30px rgba(255, 139, 167, 0.5)' }}
                  />

                  {/* Corner Heart */}
                  <div
                    className={`absolute top-4 right-4 transition-all duration-300 ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                      }`}
                  >
                    <Heart className="w-6 h-6 text-white" fill="white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Decorative Element */}
        <div className="flex justify-center mt-16">
          <div className="flex items-center gap-4">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-[#ff8ba7]" />
            <Heart className="w-6 h-6 text-[#ff8ba7] gentle-pulse" fill="#ff8ba7" />
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-[#ff8ba7]" />
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="lightbox-overlay fixed inset-0 z-50 bg-[#33272a]/95 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="lightbox-content relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute -top-14 right-0 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Navigation */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full max-h-[70vh] object-contain bg-[#33272a]"
              />

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#33272a] via-[#33272a]/80 to-transparent p-8">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 font-['Petrona']">
                      {selectedImage.title}
                    </h3>
                    <p className="text-white/80">{selectedImage.description}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                      <Share2 className="w-5 h-5 text-white" />
                    </button>
                    <button className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                      <Download className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Thumbnail Navigation */}
            <div className="flex justify-center gap-3 mt-6">
              {galleryImages.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => {
                    setCurrentIndex(i);
                    setSelectedImage(img);
                  }}
                  className={`w-16 h-16 rounded-lg overflow-hidden transition-all duration-300 ${i === currentIndex
                      ? 'ring-2 ring-[#ff8ba7] ring-offset-2 ring-offset-[#33272a] scale-110'
                      : 'opacity-50 hover:opacity-80'
                    }`}
                >
                  <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
