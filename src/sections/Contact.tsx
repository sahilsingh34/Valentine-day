import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Send, CheckCircle, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-content',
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

      gsap.fromTo(
        '.contact-image',
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Animate success
    gsap.fromTo(
      '.success-message',
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
    );
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-20 sm:py-32 overflow-hidden scroll-section"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#ffc6c7] rounded-full blur-[200px] opacity-20" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#ff8ba7] rounded-full blur-[150px] opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="contact-content text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-5 h-5 text-[#ff8ba7]" fill="#ff8ba7" />
            <span className="text-[#ff8ba7] font-semibold uppercase tracking-wider text-sm">
              Get in Touch
            </span>
            <Heart className="w-5 h-5 text-[#ff8ba7]" fill="#ff8ba7" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#33272a] dark:text-[#fffffe] mb-4 font-['Petrona']">
            Send Your <span className="gradient-text">Love</span>
          </h2>
          <p className="text-lg text-[#33272a] dark:text-[#fffffe]/90 max-w-xl mx-auto">
            Share your heart with someone special. We'd love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Form Column */}
          <div className="contact-content">
            <div className="glass rounded-3xl p-8 sm:p-10 shadow-2xl">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className={`block text-sm font-medium transition-colors ${focusedField === 'name'
                          ? 'text-[#ff8ba7]'
                          : 'text-[#33272a]/70'
                        }`}
                    >
                      Your Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        required
                        placeholder="Enter your name"
                        className="input-romantic w-full px-5 py-4 rounded-xl text-[#33272a] placeholder:text-[#33272a]/40"
                      />
                      <Heart
                        className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${focusedField === 'name'
                            ? 'text-[#ff8ba7]'
                            : 'text-[#33272a]/30'
                          }`}
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className={`block text-sm font-medium transition-colors ${focusedField === 'email'
                          ? 'text-[#ff8ba7]'
                          : 'text-[#33272a]/70'
                        }`}
                    >
                      Your Email
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        required
                        placeholder="Enter your email"
                        className="input-romantic w-full px-5 py-4 rounded-xl text-[#33272a] placeholder:text-[#33272a]/40"
                      />
                      <Heart
                        className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${focusedField === 'email'
                            ? 'text-[#ff8ba7]'
                            : 'text-[#33272a]/30'
                          }`}
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className={`block text-sm font-medium transition-colors ${focusedField === 'message'
                          ? 'text-[#ff8ba7]'
                          : 'text-[#33272a]/70'
                        }`}
                    >
                      Your Message
                    </label>
                    <div className="relative">
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        required
                        rows={4}
                        placeholder="Write your message..."
                        className="input-romantic w-full px-5 py-4 rounded-xl text-[#33272a] placeholder:text-[#33272a]/40 resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-romantic w-full py-4 rounded-xl text-white font-semibold text-lg flex items-center justify-center gap-3 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Sparkles className="w-5 h-5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Love</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="success-message text-center py-8">
                  <div className="w-20 h-20 bg-[#ff8ba7] rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#33272a] mb-3 font-['Petrona']">
                    Message Sent!
                  </h3>
                  <p className="text-[#33272a]/70 mb-6">
                    Thank you for sharing your love. We'll get back to you soon!
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', message: '' });
                    }}
                    className="text-[#ff8ba7] font-semibold hover:underline"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Image Column */}
          <div className="contact-image relative hidden lg:block">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/contact-couple.jpg"
                alt="Couple with heart gift"
                className="w-full h-[600px] object-cover"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#33272a]/40 to-transparent" />

              {/* Floating Card */}
              <div className="absolute bottom-8 left-8 right-8 glass rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#ff8ba7] rounded-full flex items-center justify-center">
                    <Heart className="w-7 h-7 text-white" fill="white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-lg">
                      Spread the Love
                    </p>
                    <p className="text-white/70 text-sm">
                      Every message brings joy
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#ffc6c7] rounded-full blur-[40px] opacity-50" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#ff8ba7] rounded-full blur-[50px] opacity-40" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
