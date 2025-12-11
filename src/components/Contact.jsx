import React, {useRef} from 'react'
import Button from "./Button.jsx";
import gsap from "gsap";

const ImageClipBox = ({ src, clipClass, ref, onMouseLeave, onMouseUp, onMouseEnter, onMouseMove, imgClass }) => (
    <div className={clipClass}>
        <img
            ref={ref}
            src={src}
            className={imgClass}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            onMouseUp={onMouseUp}
            onMouseEnter={onMouseEnter}
        />
    </div>
)

const Contact = () => {

    const frameRef = useRef('null');

    const handleMouseLeave = () => {
        const element = frameRef.current;

        gsap.to(element, {
            duration: 0.3,
            rotateX: 0,
            rotateY: 0,
            ease: 'power1.inOut'
        })
    }

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const element = frameRef.current;

        if (!element) return;

        const rect = element.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        gsap.to(element, {
            duration: 0.3,
            rotateX,
            rotateY,
            transformPerspective: 500,
            ease: 'power1.inOut'
        })
    }

    return (
        <div id="contact" className="my-20 min-h-96 w-screen px-10 scroll-mt-12">
            <div className="bg-black relative rounded-lg py-24 text-blue-50 sm:overflow-hidden">
                <div className="absolute -left-20 top-0 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
                    <ImageClipBox
                        clipClass="contact-clip-path-1"
                        src="/img/contact-1.webp"
                    />
                    <ImageClipBox
                        clipClass="contact-clip-path-2 lg:translate-y-40 translate-y-60"
                        src="/img/contact-2.webp"
                    />
                </div>
                <div className="absolute -top-40 left-20 w-60 sm:top-1/2 md:left-auto md:right-10 lg:top-20 lg:w-80">
                    <ImageClipBox
                        clipClass="sword-man-clip-path md:scale-125"
                        imgClass="object-contain"
                        src="/img/phoenix-1.jpg"
                        ref={frameRef}
                        onMouseLeave={handleMouseLeave}
                        onMouseUp={handleMouseLeave}
                        onMouseEnter={handleMouseLeave}
                        onMouseMove={handleMouseMove}
                    />
                </div>

                <div className="flex flex-col items-center text-center">
                    <p className="font-general tex-[10px] uppercase">Join the Fight</p>

                    <p className="special-font mt-10 w-full font-zentry text-5xl leading-[0.9] md:text-[6rem]">Let's b<b>u</b>ild the <br /> new era of <br /> g<b>a</b>ming t<b>o</b>gether</p>

                    <Button
                        title="contact us"
                        containerClass="mt-10 cursor-pointer"
                        href="https://playvalorant.com/en-gb/"
                    />
                </div>
            </div>
        </div>
    )
}
export default Contact
