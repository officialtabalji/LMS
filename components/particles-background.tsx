"use client"

import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Container, Engine } from "@tsparticles/engine";

export function ParticlesBackground() {
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine: Engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    const particlesLoaded = async (container?: Container): Promise<void> => {
        // console.log(container);
        return Promise.resolve();
    };

    if (!init) {
        return <></>;
    }

    return (
        <div className="absolute inset-0 -z-10">
            <Particles
                id="tsparticles-bg"
                className="absolute inset-0 h-full w-full"
                particlesLoaded={particlesLoaded}
                options={{
                    background: {
                        color: {
                            value: "transparent",
                        },
                    },
                    fpsLimit: 120,
                    interactivity: {
                        events: {
                            onClick: {
                                enable: true,
                                mode: "push",
                            },
                            onHover: {
                                enable: true,
                                mode: "grab", // Changed to grab for constellation effect
                                parallax: {
                                    enable: true,
                                    force: 60,
                                    smooth: 10,
                                },
                            },
                            resize: {
                                enable: true,
                            },
                        },
                        modes: {
                            push: {
                                quantity: 4,
                            },
                            grab: {
                                distance: 200,
                                links: {
                                    opacity: 1,
                                },
                            },
                        },
                    },
                    particles: {
                        color: {
                            value: "#ffffff",
                        },
                        links: {
                            color: "#ffffff",
                            distance: 150,
                            enable: true,
                            opacity: 0.4, // Increased opacity
                            width: 1,
                        },
                        move: {
                            direction: "none",
                            enable: true,
                            outModes: {
                                default: "bounce",
                            },
                            random: false,
                            speed: 1,
                            straight: false,
                        },
                        number: {
                            density: {
                                enable: true,
                                width: 800,
                                height: 800,
                            },
                            value: 120, // Increased density
                        },
                        opacity: {
                            value: { min: 0.3, max: 0.7 }, // Increased opacity range
                        },
                        shape: {
                            type: "circle",
                        },
                        size: {
                            value: { min: 2, max: 4 }, // Increased size
                        },
                    },
                    detectRetina: true,
                }}
            />
        </div>
    );
}
