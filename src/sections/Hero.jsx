import { Element, Link as LinkScroll } from "react-scroll"
import Button from "../components/Button"

const Hero = () => {
    return (
        <section className="relative pt-36 pb-40 max-lg:pt-52 max-lg:pb-36 max-md:pt-36 max-md:pb-32  ">
            <Element name="hero">
                <div className="container">
                    <div className="relative z-2 max-w-512 max-lg:max-w-388">
                        <div className="caption small-2 uppercase text-p3">
                            Video Editing
                        </div>
                        <h1 className="mb-6 h1 text-p4 uppercase max-lg:mb-7 max-lg:h2 max-md:mb-4 max-md:text-4xl max-md:leading-12">
                            amazingly simple
                        </h1>
                        <p className="max-w-440 mb-14 body-1 small-3 max-md:mb-10 max-md:text-sm">
                            We designed XORA AI video editing platform that is so simple, you can create stunning videos in minutes. No experience required.
                        </p>
                        <LinkScroll to='features' offset={-100} spy smooth>
                            <Button icon='images/zap.svg'>      {/* icon ia a prop here */}
                                Try it Now
                            </Button>
                        </LinkScroll>
                    </div>
                    <div className="absolute -top-36 left-[calc(55%-340px)] w-[1100px] pointer-events-none hero-img_res">
                        <img
                            src="/images/hero.png"
                            className="size-1200  max-lg:h-500"
                            alt="hero"
                        />
                    </div>
                </div>
            </Element>
        </section >
    )
}

export default Hero