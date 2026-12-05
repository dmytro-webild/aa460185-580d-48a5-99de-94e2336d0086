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
          title="Auburn's Premier Grass Mowing & Lawn Cutting Specialists"
          description="Pro Lawns Inc brings 33 years of dedicated, precision lawn mowing, grass cutting, and sharp edge trimming to residential and commercial properties across Auburn, AL."
          primaryButton={{
            text: "Request Mowing Quote",
            href: "#contact"
          }}
          readoutValue={33}
          readoutUnit="years"
          readoutCaption="Mowing Auburn lawns since 1990"
          scrollHint="Explore mowing services"
          introDelay={1.4}
        />
      </div>

      <div id="services" data-webild-section="ServicesFieldCards" data-webild-section-id="ServicesFieldCards-1" data-section="services">
        <ServicesFieldCards
          tag="Grass Mowing Services"
          title="Specialized Lawn & Grass Mowing Services"
          items={[
            {
              label: "Weekly Mowing",
              title: "Residential Weekly Lawn Mowing",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-mowing-yard-close-up_23-2148579933.jpg",
              imageAlt: "Woman mowing the yard close-up",
              description: "Precision lawn mowing, sharp perimeter edging, and thorough sidewalk blowdown for pristine Auburn homes."
            },
            {
              label: "Commercial Mowing",
              title: "Commercial Property Grass Cutting",
              imageSrc: "https://img.b2bpic.net/free-photo/tree-lawns_1136-307.jpg",
              imageAlt: "tree and lawns",
              description: "Reliable, scheduled grass mowing contracts for office parks, HOA communities, and commercial grounds."
            },
            {
              label: "Flexible Cuts",
              title: "Bi-Weekly Lawn Cut & Edging",
              imageSrc: "https://img.b2bpic.net/free-photo/aerial-topdown-view-tropical-resort-grounds-tennis-court_1308-191208.jpg",
              imageAlt: "Aerial TopDown View of Tropical Resort Grounds and Tennis Court",
              description: "Tailored mowing frequency featuring clean line trimming along fences, flower beds, and walkways."
            },
            {
              label: "Field & Acreage",
              title: "Large Acreage & Field Mowing",
              imageSrc: "https://img.b2bpic.net/free-photo/green-grass_1417-1672.jpg",
              imageAlt: "green grass",
              description: "Heavy-duty commercial mowers for large rural properties, open fields, and expansive grass estates."
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryFieldRail" data-webild-section-id="GalleryFieldRail-1" data-section="gallery" data-scene>
        <GalleryFieldRail
          tag="Auburn Lawn Work"
          title="Pristine Stripes & Sharp Edges Across Auburn"
          items={[
            {
              title: "Residential Lawn Mowing",
              readout: "1000+ Lawns",
              imageSrc: "https://img.b2bpic.net/free-photo/male-hands-cutting-bushes-with-big-scissors_651396-1549.jpg",
              imageAlt: "Male hands cutting bushes with big scissors"
            },
            {
              title: "Precision Perimeter Edging",
              readout: "33 Years",
              imageSrc: "https://img.b2bpic.net/free-photo/vintage-garden-nature-easter-light_1203-5618.jpg",
              imageAlt: "vintage garden nature easter light"
            },
            {
              title: "Commercial Turf Mowing",
              readout: "100% Focused",
              imageSrc: "https://img.b2bpic.net/free-photo/natural-grass-close-up_23-2148858215.jpg",
              imageAlt: "Natural grass close up"
            },
            {
              title: "Acreage & Field Cutting",
              readout: "557 Temple St",
              imageSrc: "https://img.b2bpic.net/free-photo/man-collects-leaves-cleans-park_1157-27388.jpg",
              imageAlt: "Man collects leaves and cleans the park"
            },
            {
              title: "Estate Grass Maintenance",
              readout: "5 Star Rated",
              imageSrc: "https://img.b2bpic.net/free-photo/scissors-mower-isolated-white-background_1368-6164.jpg",
              imageAlt: "scissors mower over isolated white background"
            },
            {
              title: "Sidewalk Debris Blowdown",
              readout: "Auburn AL",
              imageSrc: "https://img.b2bpic.net/free-photo/young-handsome-cheerful-gardener-smiling-watering-taking-care-plants_176420-3835.jpg",
              imageAlt: "Young handsome cheerful gardener smiling, watering, taking care of plants"
            },
            {
              title: "Custom Cutting Height",
              readout: "1990 Founded",
              imageSrc: "https://img.b2bpic.net/free-photo/reforestation-done-by-voluntary-group_23-2149500825.jpg",
              imageAlt: "Reforestation done by voluntary group"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutParticleMast" data-webild-section-id="AboutParticleMast-1" data-section="about">
        <AboutParticleMast
          label="Why Pro Lawns"
          title="Thirty-Three Years Dedicated Exclusively to Lawn Mowing"
          items={[
            {
              title: "Locally owned team dedicated exclusively to professional lawn and grass mowing."
            },
            {
              title: "Dedicated weekly and bi-weekly mowing schedules tailored to your turf's seasonal growth."
            },
            {
              title: "Commercial-grade zero-turn mowers delivering clean cuts and sharp lawn stripes."
            },
            {
              title: "Every mowing service includes edge trimming, string clipping, and complete hard surface blowdown."
            }
          ]}
          readout={{
            label: "Lawns mowed in Auburn",
            value: 1000,
            suffix: "+"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCaseSlider" data-webild-section-id="TestimonialCaseSlider-1" data-section="testimonial">
        <TestimonialCaseSlider
          tag="Client Reviews"
          title="What Auburn homeowners & businesses say"
          items={[
            {
              quote: "Brent and his crew have been mowing our lawn every Thursday for two years. Always on time, super clean stripes, and the edges look razor sharp.",
              name: "Luke Kelly",
              role: "Auburn Homeowner",
              label: "Weekly Mowing",
              imageSrc: "https://img.b2bpic.net/free-photo/outdoors-portrait-young-attractive-bearded-caucasian-male-gardener-smiling-sitting-grass-garden_176420-19940.jpg",
              imageAlt: "Outdoors portrait of young attractive bearded caucasian male gardener smiling, sitting on grass in garden."
            },
            {
              quote: "Pro Lawns handles our office park grass mowing. They are punctual, thorough, and leave our property looking immaculate every single week.",
              name: "Abigail Reid",
              role: "Commercial Property Manager",
              label: "Commercial Mowing",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-serene-mid-adult-man-lying-grass_74855-19379.jpg",
              imageAlt: "Portrait of serene mid adult man lying on grass"
            },
            {
              quote: "Finding a reliable lawn mowing service in Auburn was tough until we hired Pro Lawns. They set the mower height perfectly so our lawn stays green and healthy.",
              name: "Owen Carter",
              role: "Residential Client",
              label: "Lawn Care",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-woman-enjoying-life-field-with-flowers-nature-beauty-blue-cloudy-sky-colorful-field-with-flowers-outdoor-lifestyle-freedom-concept-woman-summer-field_1391-668.jpg",
              imageAlt: "Happy woman enjoying the life in the field with flowers. Nature beauty, blue cloudy sky and colorful field with flowers."
            },
            {
              quote: "Great communication, fair pricing, and flawless grass cutting every single time. They never miss a week and always blow off the driveway.",
              name: "Molly Shaw",
              role: "Auburn Resident",
              label: "Grass Cutting",
              imageSrc: "https://img.b2bpic.net/free-photo/people-helping-each-other-community_23-2149139734.jpg",
              imageAlt: "People helping each other in the community"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqNumberedRows" data-webild-section-id="FaqNumberedRows-1" data-section="faq">
        <FaqNumberedRows
          tag="Questions"
          title="Frequently asked questions about our mowing service"
          items={[
            {
              title: "What areas do you serve in Lee County for grass mowing?",
              description: "We provide professional lawn mowing, grass cutting, and edging throughout Auburn, AL, and surrounding Lee County communities for both residential homes and commercial properties."
            },
            {
              title: "Do you offer weekly and bi-weekly lawn mowing schedules?",
              description: "Yes! We offer flexible weekly and bi-weekly grass cutting plans customized for your lawn's growth rate and preferred appearance."
            },
            {
              title: "How do I request a free lawn mowing quote?",
              description: "You can reach owner Brent Truitt's team directly by calling (334) 821-5296 or emailing prolawnsinc@ymail.com. We provide prompt on-site mowing estimates."
            },
            {
              title: "Is string trimming and sidewalk blowdown included with mowing?",
              description: "Yes! Every single mowing service includes sharp perimeter edging along walkways, string trimming around trees and fences, and thorough blowdown of all grass clippings."
            },
            {
              title: "What equipment do you use for lawn mowing?",
              description: "We utilize commercial-grade zero-turn and walk-behind mowers equipped with sharp, balanced blades to promote healthy turf growth and pristine striped patterns."
            },
            {
              title: "How long has Pro Lawns Inc been mowing lawns in Auburn?",
              description: "We have been locally owned and operated at 557 Temple St in Auburn since 1990, bringing over 33 years of dedicated grass mowing experience to Auburn property owners."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Request Your Free Lawn Mowing Quote"
          submitText="Request Mowing Quote"
          successText="Thank you. Our mowing team will contact you shortly."
          sendingText="Sending quote request..."
          errorText="Could not send. Please call us at (334) 821-5296."
          labels={{
            name: "Full Name",
            email: "Email Address",
            company: "Property Address",
            message: "Lawn Size / Mowing Details"
          }}
        />
      </div>
    </>
  );
}
