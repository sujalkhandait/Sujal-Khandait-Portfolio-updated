import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import TitleHeader from "../components/TitleHeader";
import { techStackIcons } from "../constants";

const TechStack = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".tech-card",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
        stagger: 0.2,
        scrollTrigger: {
          trigger: "#skills",
          start: "top center",
        },
      }
    );
  });

  return (
    <div id="skills" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="How I Can Contribute & My Key Skills"
          sub="🤝 What I Bring to the Table"
        />

        <div className="tech-grid">
          {techStackIcons.map((techStackIcon) => (
            <div
              key={techStackIcon.name}
              className="
                card-border tech-card
                w-44 h-48
                overflow-hidden
                group
                rounded-xl
                flex items-center justify-center
              "
            >
              <div className="tech-card-animated-bg" />

              {/* CONTENT */}
              <div className="tech-card-content flex flex-col items-center justify-center gap-2 z-10">
                {/* LOGO */}
                <img
                  src={techStackIcon.imgPath}
                  alt={techStackIcon.name}
                  className="w-16 h-16 object-contain"
                />

                {/* NAME */}
                <p className="text-sm font-medium text-center">
                  {techStackIcon.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStack;
