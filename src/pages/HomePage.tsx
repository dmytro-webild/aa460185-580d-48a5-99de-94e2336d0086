import HeroParticleIsland from "@/components/sections/hero/HeroParticleIsland";
import ServicesFieldCards from "@/components/sections/features/ServicesFieldCards";
import GalleryFieldRail from "@/components/sections/gallery/GalleryFieldRail";
import AboutParticleMast from "@/components/sections/about/AboutParticleMast";
import TestimonialCaseSlider from "@/components/sections/testimonial/TestimonialCaseSlider";
import FaqNumberedRows from "@/components/sections/faq/FaqNumberedRows";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

export default function HomePage() {
  return (
    <>
      <LoaderSignalDot
        readout="Est. 1990 • Auburn, AL"
        brand="Pro Lawns Inc"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroParticleIsland" data-webild-section-id="HeroParticleIsland-1" data-section="hero" data-scene>
        <HeroParticleIsland
          title="Auburn's trusted team for healthy grounds"
          description="Pro Lawns Inc brings 33 years of custom landscaping, irrigation, and steady lawn care to Auburn properties."
          primaryButton={{
            text: "Get a quote",
            href: "#contact"
          }}
          readoutValue={33}
          readoutUnit="years"
          readoutCaption="Serving Auburn grounds since 1990"
          scrollHint="Explore services"
          introDelay={1.4}
        />
      </div>

      <div id="services" data-webild-section="ServicesFieldCards" data-webild-section-id="ServicesFieldCards-1" data-section="services">
        <ServicesFieldCards
          tag="Core capabilities"
          title="Built for Auburn soil and sunshine"
          items={[
            {
              label: "Landscape & Design",
              title: "Custom Landscape Design & Turf",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MNd9Ru0ZtjrRwFXDuhHNhyymjl/uploaded-1796432220965-x71ks7qp.jpg",
              imageAlt: "Custom Landscape Design & Turf",
              description: "Design, tree planting, and synthetic grass for putting greens and play spaces."
            },
            {
              label: "Lawn Care",
              title: "Full Lawn Care & Sod Drainage",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MNd9Ru0ZtjrRwFXDuhHNhyymjl/uploaded-1796432221077-6yt8wjl4.jpg",
              imageAlt: "Full Lawn Care & Sod Drainage",
              description: "Regular mowing, sod installation, curbing, and yard drainage solutions."
            },
            {
              label: "Water Systems",
              title: "Smart Irrigation & Lake Care",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MNd9Ru0ZtjrRwFXDuhHNhyymjl/uploaded-1796432221035-hhbpm8n3.jpg",
              imageAlt: "Smart Irrigation & Lake Care",
              description: "Efficient sprinkler systems and complete lake management for healthy lawns."
            },
            {
              label: "Hardscapes & Care",
              title: "Hardscapes & Pest Control",
              imageSrc: "https://img.b2bpic.net/free-photo/gardening_23-2148020455.jpg",
              imageAlt: "Gardening",
              description: "Custom hardscaping, weed and pest controls, plus seasonal property care."
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryFieldRail" data-webild-section-id="GalleryFieldRail-1" data-section="gallery" data-scene>
        <GalleryFieldRail
          tag="Auburn Field Work"
          title="Our Work Across Auburn"
          items={[
            {
              title: "Custom Turf & Sod Care",
              readout: "1000+ Lawns",
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-small-purple-wild-flowers-growing-sunny-field_181624-32717.jpg",
              imageAlt: "Vertical shot of small purple wild flowers growing in the sunny field"
            },
            {
              title: "Precision Hedge Trimming",
              readout: "33 Years",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-shot-hand-trowel-green-grass_181624-26501.jpg",
              imageAlt: "trowel stuck in green grass"
            },
            {
              title: "Irrigation Systems",
              readout: "100% Custom",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-rake-grass_23-2148224033.jpg?_wi=1",
              imageAlt: "metal rake on green grass"
            },
            {
              title: "Soil & Garden Planting",
              readout: "557 Temple St",
              imageSrc: "https://img.b2bpic.net/free-photo/fork-harrows-grass_1339-7748.jpg",
              imageAlt: "hand fork tool on grass"
            },
            {
              title: "Hardscape & Shrub Care",
              readout: "5 Star Care",
              imageSrc: "https://img.b2bpic.net/free-photo/relaxing-fume-banking-adult-absence_1134-936.jpg",
              imageAlt: "Trimming property hedge neatly"
            },
            {
              title: "Commercial Lawn Service",
              readout: "Auburn AL",
              imageSrc: "https://img.b2bpic.net/free-photo/man-growing-cultivating-plants-indoors_23-2149854864.jpg",
              imageAlt: "Man growing and cultivating plants indoors"
            },
            {
              title: "Yard Drainage Solutions",
              readout: "1990 Founded",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MNd9Ru0ZtjrRwFXDuhHNhyymjl/uploaded-1796432221476-2ky29k40.jpg",
              imageAlt: "Yard Drainage Solutions"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutParticleMast" data-webild-section-id="AboutParticleMast-1" data-section="about">
        <AboutParticleMast
          label="Why Pro Lawns"
          title="Thirty Three Years Serving Auburn Grounds"
          items={[
            {
              title: "Owner Brent Truitt leads custom lawn and landscape installations."
            },
            {
              title: "Complete commercial and residential seasonal property care programs."
            },
            {
              title: "Precision irrigation systems designed for East Alabama soil."
            },
            {
              title: "Tailored hardscape construction and comprehensive yard drainage."
            }
          ]}
          scanLabel="Auburn Lawn"
          scanMeta="Turf Health"
          meterValue={33}
          meterUnit="yrs"
          readout={{
            label: "Local Auburn projects",
            value: 1000,
            suffix: "+"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCaseSlider" data-webild-section-id="TestimonialCaseSlider-1" data-section="testimonial">
        <TestimonialCaseSlider
          tag="Client Reviews"
          title="What Auburn property owners say"
          items={[
            {
              quote: "Brent and his crew solved our yard drainage issues completely. Our grass looks incredible now.",
              name: "Luke Kelly",
              role: "Homeowner in Auburn",
              label: "Yard Drainage",
              imageSrc: "https://img.b2bpic.net/free-photo/aerial-view-lush-green-lawn-bordered-by-dense-forest_1308-189497.jpg",
              imageAlt: "Aerial View of a Lush Green Lawn Bordered by Dense Forest"
            },
            {
              quote: "Pro Lawns handles our office grounds year-round. They are punctual, thorough, and very responsive.",
              name: "Abigail Reid",
              role: "Commercial Property Manager",
              label: "Commercial Care",
              imageSrc: "https://img.b2bpic.net/free-photo/fairy-garden_1142-828.jpg",
              imageAlt: "Fairy garden"
            },
            {
              quote: "The synthetic turf putting green they installed in our backyard is top quality. Highly recommended!",
              name: "Owen Carter",
              role: "Residential Client",
              label: "Synthetic Turf",
              imageSrc: "https://img.b2bpic.net/free-photo/natural-grass-close-up_23-2148858214.jpg",
              imageAlt: "Natural grass close up"
            },
            {
              quote: "Great communication, clear pricing, and excellent irrigation work. They saved our lawn this summer.",
              name: "Molly Shaw",
              role: "Auburn Resident",
              label: "Irrigation Care",
              imageSrc: "https://img.b2bpic.net/free-photo/green-grass_181624-12702.jpg",
              imageAlt: "Green grass"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqNumberedRows" data-webild-section-id="FaqNumberedRows-1" data-section="faq">
        <FaqNumberedRows
          tag="Questions"
          title="Frequently asked questions"
          items={[
            {
              title: "What areas do you serve in Lee County?",
              description: "We provide complete lawn care, irrigation, and landscape installation throughout Auburn, AL, and surrounding Lee County communities for both residential homes and commercial properties."
            },
            {
              title: "Do you offer custom landscape design and synthetic grass?",
              description: "Yes. Our team designs and installs custom plant beds, sod, shade trees, hardscape pavers, and synthetic turf tailored for putting greens or low-maintenance pet and play spaces."
            },
            {
              title: "How do I request a free lawn estimate?",
              description: "You can reach owner Brent Truitt's team directly by calling (334) 821-5296 or emailing prolawnsinc@ymail.com. We schedule prompt on-site property assessments."
            },
            {
              title: "What lawn maintenance and water management services are included?",
              description: "We handle comprehensive mowing, edging, shrub pruning, weed control, fertilizer applications, complete irrigation installation, repairs, and lake management solutions."
            },
            {
              title: "Are you licensed for chemical applications and commercial property care?",
              description: "Yes, Pro Lawns Inc is fully licensed and insured for professional pesticide and herbicide applications, offering year-round maintenance contracts for commercial properties."
            },
            {
              title: "How long has Pro Lawns Inc been serving Auburn?",
              description: "We have been locally owned and operated at 557 Temple St in Auburn since 1990, bringing over 33 years of dedicated landscape experience to every job."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Request Your Free Lawn Quote"
          submitText="Request Quote"
          successText="Thank you. Our team will contact you shortly."
          readout="Auburn, AL 36830"
          sendingText="Sending quote request..."
          errorText="Could not send. Please call us."
          labels={{
            name: "Full Name",
            email: "Email Address",
            company: "Property Address",
            message: "Services Needed"
          }}
        />
      </div>
    </>
  );
}
