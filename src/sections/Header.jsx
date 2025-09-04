import { Link as LinkScroll } from 'react-scroll';
import { useState } from "react";
import clsx from "clsx";

const Navlink = (props) => (
    <LinkScroll className="base-bold text-p4 uppercase transition-colors duration-500 cursor-pointer hover:text-p1 max-lg:my-4 max-lg:h5">
        {props.title}
    </LinkScroll>
);

const Header = () => {
    const [isOpen, setIsOpen] = useState(false); // initial state is false

    return (
        <header className="fixed top-0 left-0 z-50 w-full py-10">
            <div className="container flex h-14 items-center max-lg:px-5">
                <a className="lg:hidden flex-1 cursor-pointer z-20">
                    <img src="/images/xora.svg" width={115} height={55} alt="logo" />
                </a>

                {/* Sidebar wrapper with animation */}
                <div
                    className={clsx(
                        "w-full max-lg:fixed max-lg:top-0 max-lg:right-0 max-lg:h-full max-lg:bg-s2 transform transition-transform duration-500",
                        isOpen ? "max-lg:translate-x-0" : "max-lg:translate-x-full"
                    )}
                >
                    <div className="max-lg:relative max-lg:flex max-lg:flex-col max-lg:min-h-screen max-lg:p-6 max-lg:overflow-hidden sidebar-before max-md:px-4">
                        <nav className="max-lg:relative max-lg:z-2 max-lg:my-auto ">
                            <ul className="flex max-lg:block max-lg:px-12">
                                <li className="nav-li">
                                    <Navlink title="Features" />
                                    <div className="dot" />
                                    <Navlink title="Pricing" />
                                </li>
                                <li className="nav-logo">
                                    <LinkScroll
                                        to="hero"
                                        offset={-100}
                                        spy
                                        smooth
                                        className={clsx(
                                            "max-lg:hidden transition-transform duration-500 cursor-pointer"
                                        )}
                                    >
                                        <img
                                            src="/images/xora.svg"
                                            width={160}
                                            height={55}
                                            alt="logo"
                                        />
                                    </LinkScroll>
                                </li>
                                <li className="nav-li">
                                    <Navlink title="FAQ" />
                                    <div className="dot" />
                                    <Navlink title="Download" />
                                </li>
                            </ul>
                        </nav>


                        <div className="lg:hidden absolute inset-0 w-full h-full overflow-hidden">
                            <img
                                src="/images/bg-outlines.svg"
                                alt="outline"
                                className="w-full h-full object-cover opacity-5"
                            />
                            <img
                                src="/images/bg-outlines-fill.png"
                                alt="outline fill"
                                className="w-full h-full object-cover mix-blend-soft-light opacity-5 absolute inset-0"
                            />
                        </div>

                    </div>
                </div>

                {/* Toggle button */}
                <button
                    className="lg:hidden z-30 size-10 border-2 border-s4/25 rounded-full flex justify-center items-center "
                    onClick={() => setIsOpen((prevState) => !prevState)}
                >
                    <img
                        src={`/images/${isOpen ? "close" : "magic"}.svg`}
                        alt="button"
                        className="size-1/2 object-contain"
                    />
                </button>
            </div>
        </header>
    );
};

export default Header;
