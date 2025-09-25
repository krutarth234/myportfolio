import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const rydeRef = useRef(null);
  const libraryRef = useRef(null);
  const ycDirectoryRef = useRef(null);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each app showcase
    const cards = [rydeRef.current, libraryRef.current, ycDirectoryRef.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <div ref={rydeRef} className="first-project-wrapper">
            <div className="image-wrapper">
              <a href="https://broken-bridge-studio.itch.io/octo-cross" target="_blank" rel="noopener noreferrer">
                <img src="/images/OctoCross.png" alt="OctoCross The Game"   className="transition-transform duration-500 transform hover:scale-105"/>
              </a>
            </div>
            <div className="text-content">
              <h2>
                OctoCross
              </h2>
              <p className="text-white-50 md:text-xl">
                A Game built using Unity3d and Motion Capture Technology.
              </p>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            <div className="project" ref={libraryRef}>
              <div className="">
                <a href="https://krutarth234.itch.io/pinball" target="_blank" rel="noopener noreferrer">
                  <img src="/images/pinball.png" alt="Pinball Machine Game" className="transition-transform duration-500 transform hover:scale-105"/>
                </a>
              </div>
              <h2>Pinball Game</h2>
              <p className="text-white-50 md:text-xl">
                Old Casino Pinball Machine Game, built using Unity3D.
              </p>
            </div>

            <div className="project" ref={ycDirectoryRef}>
              <div className=" ">
                <a href="https://krutarth234.itch.io/first-game" target="_blank" rel="noopener noreferrer">
                  <img src="/images/space.png" alt="SpaceShip Battles" className="transition-transform duration-500 transform hover:scale-105"/>
                </a>
                
              </div>
              <h2>Spaceship Battles</h2>
              <p className="text-white-50 md:text-xl">
                First Game of my life, built using Unity2D.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
