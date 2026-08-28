import { useEffect, useRef } from "react";
import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

function NetworkBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    let particlesContainer;

    const initParticles = async () => {
      await loadSlim(tsParticles);

      particlesContainer = await tsParticles.load({
        id: "network-background",
        element: containerRef.current,
        options: {
          fullScreen: {
            enable: false,
          },

          background: {
            color: {
              value: "transparent",
            },
          },

          fpsLimit: 60,

          particles: {
            number: {
              value: 55,
              density: {
                enable: true,
                width: 1200,
                height: 800,
              },
            },

            color: {
              value: ["#ef4444", "#a855f7", "#ffffff"],
            },

            opacity: {
              value: 0.35,
              animation: {
                enable: true,
                speed: 0.5,
                minimumValue: 0.1,
              },
            },

            size: {
              value: {
                min: 1,
                max: 3,
              },
            },

            links: {
              enable: true,
              distance: 150,
              color: "#a855f7",
              opacity: 0.18,
              width: 1,
            },

            move: {
              enable: true,
              speed: 0.35,
              direction: "none",
              random: true,
              straight: false,
              outModes: {
                default: "bounce",
              },
            },
          },

          interactivity: {
            detectsOn: "window",

            events: {
              onHover: {
                enable: true,
                mode: "grab",
              },

              onClick: {
                enable: true,
                mode: "push",
              },

              resize: {
                enable: true,
              },
            },

            modes: {
              grab: {
                distance: 180,
                links: {
                  opacity: 0.45,
                },
              },

              push: {
                quantity: 3,
              },
            },
          },

          detectRetina: true,
        },
      });
    };

    initParticles();

    return () => {
      if (particlesContainer) {
        particlesContainer.destroy();
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="network-background"
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    />
  );
}

export default NetworkBackground;