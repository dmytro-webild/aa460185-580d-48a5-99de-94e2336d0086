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
              imageSrc: "https://img.b2bpic.net/free-photo/lush-green-grass-texture_84443-73808.jpg",
              imageAlt: "Lush Green Grass Texture",
              description: "Precision lawn mowing, sharp perimeter edging, and thorough sidewalk blowdown for pristine Auburn homes."
            },
            {
              label: "Commercial Mowing",
              title: "Commercial Property Grass Cutting",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-green-wheat-fields-ukraine-green-wheat-sprouts-field-close-up-concept-ecology-protection-explore-world-s-beauty_169016-15541.jpg?_wi=1",
              imageAlt: "Beautiful green wheat fields in Ukraine. Green wheat sprouts in a field, close-up. Concept ecology protection. Explore t",
              description: "Reliable, scheduled grass mowing contracts for office parks, HOA communities, and commercial grounds."
            },
            {
              label: "Flexible Cuts",
              title: "Bi-Weekly Lawn Cut & Edging",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-green-wheat-fields-ukraine-green-wheat-sprouts-field-close-up-concept-ecology-protection-explore-world-s-beauty_169016-15541.jpg?_wi=2",
              imageAlt: "Beautiful green wheat fields in Ukraine. Green wheat sprouts in a field, close-up. Concept ecology protection. Explore t",
              description: "Tailored mowing frequency featuring clean line trimming along fences, flower beds, and walkways."
            },
            {
              label: "Field & Acreage",
              title: "Large Acreage & Field Mowing",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-green-wheat-fields-ukraine-green-wheat-sprouts-field-close-up-concept-ecology-protection-explore-world-s-beauty_169016-15541.jpg?_wi=3",
              imageAlt: "Beautiful green wheat fields in Ukraine. Green wheat sprouts in a field, close-up. Concept ecology protection. Explore t",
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
              imageSrc: "https://img.b2bpic.net/free-photo/natural-grass-close-up_23-2148858218.jpg",
              imageAlt: "Natural grass close up"
            },
            {
              title: "Precision Perimeter Edging",
              readout: "33 Years",
              imageSrc: "https://img.b2bpic.net/free-photo/covered-ground-lawn_1122-882.jpg",
              imageAlt: "Covered ground of lawn"
            },
            {
              title: "Commercial Turf Mowing",
              readout: "100% Focused",
              imageSrc: "https://img.b2bpic.net/free-photo/path-leads-white-building-green-hill_1304-3762.jpg",
              imageAlt: "Path leads to the white building in green hill"
            },
            {
              title: "Acreage & Field Cutting",
              readout: "557 Temple St",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-shot-beautiful-trees-grass-covered-hill-bright-sky_181624-9266.jpg",
              imageAlt: "High angle shot of the beautiful trees on a grass-covered hill under the bright sky"
            },
            {
              title: "Estate Grass Maintenance",
              readout: "5 Star Rated",
              imageSrc: "https://img.b2bpic.net/free-photo/panoramic-shot-golf-course-otocec-slovenia-sunny-summer-day_181624-13786.jpg",
              imageAlt: "Panoramic shot of a golf course in Otocec, Slovenia on a sunny summer day"
            },
            {
              title: "Sidewalk Debris Blowdown",
              readout: "Auburn AL",
              imageSrc: "https://img.b2bpic.net/free-photo/green-grass-surface_1137-68.jpg",
              imageAlt: "Green grass surface"
            },
            {
              title: "Custom Cutting Height",
              readout: "1990 Founded",
              imageSrc: "https://img.b2bpic.net/free-photo/fenced-field-with-green-grass_1353-148.jpg",
              imageAlt: "Fenced field with green grass"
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
          scanLabel="Mower Health"
          scanMeta="Turf Cut"
          meterValue={33}
          meterUnit="yrs"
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
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-image-fresh-spring-green-grass_1232-4933.jpg",
              imageAlt: "Close-up image of fresh spring green grass ."
            },
            {
              quote: "Pro Lawns handles our office park grass mowing. They are punctual, thorough, and leave our property looking immaculate every single week.",
              name: "Abigail Reid",
              role: "Commercial Property Manager",
              label: "Commercial Mowing",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-attractive-modern-stylish-man-casual-cloth-hat-sunglasses-sitting-park-green-grass-eating-red-apple_158538-1997.jpg",
              imageAlt: "portrait of young attractive modern stylish man in casual cloth in hat in sunglasses sitting in the park in green grass "
            },
            {
              quote: "Finding a reliable lawn mowing service in Auburn was tough until we hired Pro Lawns. They set the mower height perfectly so our lawn stays green and healthy.",
              name: "Owen Carter",
              role: "Residential Client",
              label: "Lawn Care",
              imageSrc: "https://img.b2bpic.net/free-photo/fresh-grass_1122-414.jpg",
              imageAlt: "Fresh grass"
            },
            {
              quote: "Great communication, fair pricing, and flawless grass cutting every single time. They never miss a week and always blow off the driveway.",
              name: "Molly Shaw",
              role: "Auburn Resident",
              label: "Grass Cutting",
              imageSrc: "https://img.b2bpic.net/free-photo/daisy-flowers-from-netherlands-holland_58702-16327.jpg",
              imageAlt: "Daisy flowers from the Netherlands Holland"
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
          readout="Auburn, AL 36830"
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
