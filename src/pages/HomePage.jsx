import { useEffect, useRef, useState } from "react";
import { Hero } from "../components/Hero";
import { Proposition } from "../components/Proposition";
import { HowItWorks } from "../components/HowItWorks";
import { Benefits } from "../components/Benefits";
import { Experience } from "../components/Experience";
import { About } from "../components/About";
import { Contact } from "../components/Contact";
import Partners from "../components/Partners";

// Animated wrapper component with reversible animation
const AnimatedSection = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Section is visible - fade up
            setIsVisible(true);
          } else {
            // Section is not visible - fade down (reverse animation)
            setIsVisible(false);
          }
        });
      },
      {
        threshold: 0.05, // Trigger earlier when only 5% visible
        rootMargin: "100px 0px 100px 0px", // Start animation before entering viewport
      },
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className={`transform transition-all duration-800 ease-out ${className} ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-12 scale-95"
      }`}
      style={{
        transitionDelay: isVisible ? `${delay}ms` : "0ms",
        willChange: "transform, opacity",
      }}
    >
      {children}
    </div>
  );
};

export default function HomePage() {
  // Back to Top button logic
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  // const scrollToSection = (id) => {
  //   const element = document.getElementById(id);
  //   if (element) {
  //     element.scrollIntoView({ behavior: 'smooth' });
  //   }
  // };

  return (
    <>
      {/* Hero doesn't need animation - it's the first thing visible */}
      <div className="mb-12 sm:mb-20">
        <Hero />
      </div>

      {/* All sections animate on scroll - both directions */}
      <div className="space-y-16 sm:space-y-24">
        <AnimatedSection
          delay={100}
          className="px-4 sm:px-6 lg:px-8 animate-fade-in-up"
        >
          <div className="mb-8 text-center">
            <h3 className="text-lg font-semibold text-[#00B8A9] tracking-wide uppercase">
              What We Offer
            </h3>
            <p className="text-xl text-gray-700 mt-2">
              Discover our range of industry-driven programs
            </p>
          </div>
          <Proposition />
        </AnimatedSection>

        <div className="border-t border-gray-200 mx-auto w-11/12" />

        <AnimatedSection
          delay={200}
          className="px-4 sm:px-6 lg:px-8 animate-fade-in-left"
        >
          <div className="mb-8 text-center">
            <h3 className="text-lg font-semibold text-[#00B8A9] tracking-wide uppercase">
              How It Works
            </h3>
            <p className="text-xl text-gray-700 mt-2">
              A simple process to launch your global career
            </p>
          </div>
          <HowItWorks />
        </AnimatedSection>

        <div className="border-t border-gray-200 mx-auto w-11/12" />

        <AnimatedSection
          delay={300}
          className="px-4 sm:px-6 lg:px-8 animate-fade-in-right"
        >
          <div className="mb-8 text-center">
            <h3 className="text-lg font-semibold text-[#00B8A9] tracking-wide uppercase">
              Experience
            </h3>
            <p className="text-xl text-gray-700 mt-2">
              Real stories from our interns and partners
            </p>
          </div>
          <Experience />
        </AnimatedSection>

        <div className="border-t border-gray-200 mx-auto w-11/12" />

        <AnimatedSection
          delay={200}
          className="px-4 sm:px-6 lg:px-8 animate-fade-in-up"
        >
          <div className="mb-8 text-center">
            <h3 className="text-lg font-semibold text-[#00B8A9] tracking-wide uppercase">
              Community Benefits
            </h3>
            <p className="text-xl text-gray-700 mt-2">
              Opportunities and support for every step
            </p>
          </div>
          <Benefits />
        </AnimatedSection>

        <div className="border-t border-gray-200 mx-auto w-11/12" />

        <AnimatedSection
          delay={100}
          className="px-4 sm:px-6 lg:px-8 animate-fade-in-up"
        >
          <div className="mb-8 text-center">
            <h3 className="text-lg font-semibold text-[#00B8A9] tracking-wide uppercase">
              Our Partners
            </h3>
            <p className="text-xl text-gray-700 mt-2">
              Trusted by leading organizations worldwide
            </p>
          </div>
          <Partners />
        </AnimatedSection>

        <div className="border-t border-gray-200 mx-auto w-11/12" />

        <AnimatedSection
          delay={200}
          className="px-4 sm:px-6 lg:px-8 animate-fade-in-left"
        >
          <div className="mb-8 text-center">
            <h3 className="text-lg font-semibold text-[#00B8A9] tracking-wide uppercase">
              About Us
            </h3>
            <p className="text-xl text-gray-700 mt-2">
              Our mission, vision, and impact
            </p>
          </div>
          <About />
        </AnimatedSection>

        <div className="border-t border-gray-200 mx-auto w-11/12" />
        <AnimatedSection
          delay={100}
          className="px-4 sm:px-6 lg:px-8 animate-fade-in-up"
        >
          <div className="mb-8 text-center">
            <h3 className="text-lg font-semibold text-[#00B8A9] tracking-wide uppercase">
              Contact
            </h3>
            <p className="text-xl text-gray-700 mt-2">
              Get in touch with our team
            </p>
          </div>
          <Contact />
        </AnimatedSection>

        {/* Testimonials Section */}
        <div className="border-t border-gray-200 mx-auto w-11/12 my-16" />
        <section className="px-4 sm:px-6 lg:px-8 py-16 bg-linear-to-b from-white to-gray-50 rounded-3xl max-w-5xl mx-auto shadow-lg">
          <div className="mb-8 text-center">
            <h3 className="text-lg font-semibold text-[#FF8C42] tracking-wide uppercase">
              Testimonials
            </h3>
            <p className="text-xl text-gray-700 mt-2">
              What our interns and partners say
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100">
              <p className="text-lg text-gray-800 italic">
                “The internship program gave me real-world experience and
                confidence. I landed my dream job right after!”
              </p>
              <div className="mt-4 flex items-center gap-3">
                <img
                  src="/testimonials/intern1.jpg"
                  alt="Intern testimonial"
                  className="w-12 h-12 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <div className="font-bold text-[#00B8A9]">Sara M.</div>
                  <div className="text-sm text-gray-500">
                    Software Engineer, USA
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100">
              <p className="text-lg text-gray-800 italic">
                “Partnering with PraktikaX helped us find talented interns who
                made a real impact on our projects.”
              </p>
              <div className="mt-4 flex items-center gap-3">
                <img
                  src="/testimonials/partner1.jpg"
                  alt="Partner testimonial"
                  className="w-12 h-12 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <div className="font-bold text-[#FF8C42]">John D.</div>
                  <div className="text-sm text-gray-500">
                    CTO, Tech Innovations Inc.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* Floating Back to Top Button */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 z-9999 bg-[#00B8A9] text-white p-3 rounded-full shadow-lg hover:bg-[#1A4D4D] transition-all focus:outline-none focus:ring-4 focus:ring-cyan-300"
          aria-label="Back to top"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
        </button>
      )}
    </>
  );
}
