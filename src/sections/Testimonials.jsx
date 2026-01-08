import { testimonials } from "../constants";
import TitleHeader from "../components/TitleHeader";
import GlowCard from "../components/GlowCard";

const Testimonials = () => {
  return (
    <section id="testimonials" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="My Achievements & Leadership"
          sub="🏆 Roles, responsibilities, and recognitions"
        />

        <div className="lg:columns-3 md:columns-2 columns-1 mt-16">
          {testimonials.map((testimonial, index) => (
            <GlowCard card={testimonial} key={index} index={index}>
              <div className="flex items-center gap-3">
                {/* Image + heading below image */}
                <div className="flex flex-col items-center">
                  <img
                    src={testimonial.imgPath}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />

                  <p className="mt-1 text-xs font-semibold text-white-70">
                    {testimonial.photoTitle}
                  </p>
                </div>

                {/* Title & Skill Tags */}
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-white-50">{testimonial.mentions}</p>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
