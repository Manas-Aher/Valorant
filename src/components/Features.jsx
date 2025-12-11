import React from 'react'
import { useRef } from "react";
import {TiLocationArrow} from "react-icons/ti";
import Button from './Button.jsx'

const BentoTilt = ( { children, className = '' } ) => {
    const [transformStyle, setTransformStyle] = React.useState('');

    const itemRef = useRef();

    const handleMouseMove = (e) => {
        if(!itemRef.current) return;

        const { left, top, width, height } = itemRef.current.getBoundingClientRect();

        const relativeX = (e.clientX - left) / width;
        const relativeY = (e.clientY - top) / height;

        const tiltX = (relativeY - 0.5) * 5;
        const tiltY = (relativeX - 0.5) * -5;

        const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(0.98, 0.98, 0.98)`;

        setTransformStyle(newTransform);
    }

    const handleMouseLeave = () => {
        setTransformStyle('');
    }

    return (
        <div
            className={className}
            ref={itemRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transform: transformStyle }}
        >
            {children}
        </div>
    )
}

const BentoCard = ({ src, title, description, href }) => {
    return (
        <div className="relative size-full">
            <video
                src={src}
                loop
                muted
                autoPlay
                className="absolute left-0 top-0 size-full object-cover object-center"
            />
            <a className="group relative z-10 flex size-full flex-col justify-between p-5 text-blue-50" href={href}>
                <div>
                    <a href={href}>
                        <h1 className="bento-title special-font group-hover:text-pink-300 cursor-pointer">{title}</h1>
                    </a>
                    {description && (
                        <p className="mt-3 max-w-64 text-xs md:text-base">{description}</p>
                    )}
                </div>
            </a>
        </div>
    )
}

const Features1 = () => {
    return (
        <section className="bg-black pb-52" id="agents">
            <div className="container mx-auto px-3 md:px-10">
                <div className="px-5 py-32 flex flex-col md:flex-row items-center justify-between">
                    {/* Left Side (Text) */}
                    <div className="max-w-md">
                        <p className="font-circular-web text-lg text-blue-50">Discover the Agents</p>
                        <p className="mt-3 font-circular-web text-lg text-blue-50 opacity-50">
                            Each <b>Valorant Agent</b> brings a unique set of abilities and a story that
                            shapes the battlefield. From fiery duelists like <b>Phoenix</b> to masters of
                            shadows like <b>Omen</b>, every agent adds a new layer of strategy, style,
                            and personality to the fight.
                        </p>
                    </div>

                    {/* Right Side (Button) */}
                    <div className="mt-6 md:mt-0">
                        <Button
                            title="Meet Agents"
                            href="https://playvalorant.com/en-us/agents/"
                            containerClass="mt-0"
                        />
                    </div>
                </div>



                <div className="grid h-[205vh] grid-cols-2 grid-rows-3 gap-7">
                    <BentoTilt className="bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2">
                        <BentoCard
                            src="videos/hero-2.mp4"
                            title={
                                <>
                                    P<b>h</b>oenix
                                </>
                            }
                            description="Hailing from the U.K., Phoenix's star power shines through in his fighting style, igniting the battlefield with flash and flare."
                            href="https://playvalorant.com/en-us/agents/phoenix/"
                        />
                    </BentoTilt>

                    <BentoTilt className="bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0">
                        <BentoCard
                            src="videos/hero-1.mp4"
                            title={
                                <>
                                    y<b>o</b>ru
                                </>
                            }
                            description="Japanese native, Yoru, rips holes straight through reality to infiltrate enemy lines unseen."
                            href="https://playvalorant.com/en-us/agents/yoru/"
                        />
                    </BentoTilt>

                    <BentoTilt className="bento-tilt_1 me-14 md:col-span-1 md:me-0">
                        <BentoCard
                            src="videos/cypher-1.mp4"
                            title={
                                <>
                                    c<b>y</b>pher
                                </>
                            }
                            description="The Moroccan information broker, Cypher is a one-man surveillance network who keeps tabs on the enemy's every move."
                            href="https://playvalorant.com/en-us/agents/cypher/"
                        />
                    </BentoTilt>

                    <BentoTilt className="bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0 ">
                        <BentoCard
                            src="videos/omen.mp4"
                            title={
                                <>
                                    o<b>m</b>en
                                </>
                            }
                            description="Japanese native, Yoru, rips holes straight through reality to infiltrate enemy lines unseen."
                            href="https://playvalorant.com/en-us/agents/omen"
                        />
                    </BentoTilt>

                    <BentoTilt className="bento-tilt_1 me-14 md:col-span-1 md:me-0">
                        <BentoCard
                            src="videos/fade.mp4"
                            title={
                                <>
                                    fa<b>d</b>e
                                </>
                            }
                            description="Turkish bounty hunter, Fade, unleashes the power of raw nightmares to seize enemy secrets."
                            href="https://playvalorant.com/en-us/agents/fade"
                        />
                    </BentoTilt>

                    <a href='https://playvalorant.com/en-us/agents/'>
                        <BentoTilt className="bento-tilt_2">
                            <div className="flex size-full flex-col justify-between bg-purple-300 p-5 hover:bg-[#FF4655] hover:text-white">
                                <h1 className="bento-title special-font max-w-64">M<b>o</b>re co<b>m</b>ing s<b>o</b>on!</h1>

                                <TiLocationArrow className="m-5 scale-[5] self-end" />
                            </div>
                        </BentoTilt>
                    </a>

                    <BentoTilt className="bento-tilt_2 relative overflow-hidden">
                        <video
                            src="videos/feature.mp4"
                            loop
                            muted
                            autoPlay
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </BentoTilt>
                </div>
            </div>
        </section>
    )
}
export default Features1
