import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";
import { words } from "../constants";

const Hero = () => {
  const cardRef = useRef(null);
  const sceneRef = useRef(null);
  const shadowRef = useRef(null);

  useGSAP(() => {
    // Text animation
    gsap.fromTo(
      ".hero-text h1",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
      }
    );

    const handleMove = (e) => {
      const bounds = sceneRef.current.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const y = e.clientY - bounds.top;

      const rotateY = gsap.utils.mapRange(0, bounds.width, -18, 18, x);
      const rotateX = gsap.utils.mapRange(0, bounds.height, 18, -18, y);

      gsap.to(cardRef.current, {
        rotateX,
        rotateY,
        y: -22,
        duration: 0.5,
        ease: "power3.out",
      });

      gsap.to(shadowRef.current, {
        scale: 0.85,
        opacity: 0.35,
        duration: 0.5,
        ease: "power3.out",
      });
    };

    const handleLeave = () => {
      gsap.to(cardRef.current, {
        rotateX: 0,
        rotateY: 0,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.to(shadowRef.current, {
        scale: 1,
        opacity: 0.55,
        duration: 0.8,
        ease: "power3.out",
      });
    };

    sceneRef.current.addEventListener("mousemove", handleMove);
    sceneRef.current.addEventListener("mouseleave", handleLeave);

    return () => {
      sceneRef.current.removeEventListener("mousemove", handleMove);
      sceneRef.current.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute top-0 left-0 z-10">
        <img src="/images/bg.png" alt="" />
      </div>

      <div className="hero-layout">
        {/* LEFT CONTENT (UNCHANGED) */}
        <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
          <div className="flex flex-col gap-7">
            <div className="hero-text">
              <h1>
                Shaping
                <span className="slide">
                  <span className="wrapper">
                    {words.map((word, index) => (
                      <span
                        key={index}
                        className="flex items-center md:gap-3 gap-1 pb-2"
                      >
                        <img
                          src={word.imgPath}
                          alt="person"
                          className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
                        />
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </h1>
              <h1>into Real Projects</h1>
              <h1>that Deliver Results</h1>
            </div>

            <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
              Hi, I’m Sujal, a Software Engineer Graduating in AIDS, “Driven by
              Curiosity. Powered by Code. Focused on Impact.”
            </p>

            <Button
              text="My Resume"
              className="md:w-80 md:h-16 w-60 h-12"
              id="https://drive.google.com/file/d/1YXpXhSYJ-IZF1pnv-ghnwqvyQc9Rhihc/view?usp=drive_link"
            />
          </div>
        </header>

        {/* RIGHT: SINGLE 3D CARD */}
        <figure className="hero-cube-wrapper">
          <div className="scene" ref={sceneRef}>
            {/* Image */}
            <div className="card-imge" ref={cardRef}>
              <img
                src="/my-images/profile-choice-green-removebg-preview.png"
                alt="Profile"
                className="main-img"
              />
            </div>
          </div>
        </figure>
      </div>

      <AnimatedCounter />
    </section>
  );
};

export default Hero;
