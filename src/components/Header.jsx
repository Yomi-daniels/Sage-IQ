import { useLocation } from "react-router-dom";
import { disablePageScroll, enablePageScroll } from "scroll-lock";
import { sagelogo } from "../assets";

import { navigation } from "../constants";
import Button from "./Button";
import MenuSvg from "../assets/svg/MenuSvg";
import { HamburgerMenu } from "./design/Header";
import { useState, useEffect } from "react";

const Header = () => {
  const pathname = useLocation();
  const [openNavigation, setOpenNavigation] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Toggle Navigation
  const toggleNavigation = () => {
    if (openNavigation) {
      setOpenNavigation(false);
      enablePageScroll();
    } else {
      setOpenNavigation(true);
      disablePageScroll();
    }
  };

  const handleClick = () => {
    if (!openNavigation) return;
    enablePageScroll();
    setOpenNavigation(false);
  };

  // Handle scroll hide/reveal
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        // scrolling down → hide
        setShowNavbar(false);
      } else {
        // scrolling up → show
        setShowNavbar(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div
      className={`fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50 
      transition-transform duration-300 ease-in-out 
      ${showNavbar ? "translate-y-0" : "-translate-y-[150%]"}
      border border-n-6 rounded-2xl shadow-lg
      ${openNavigation ? "bg-n-8" : "bg-n-8/90 backdrop-blur-md"}`}
    >
      <div className="flex items-center px-5 lg:px-7.5 xl:px-10 py-3">
        {/* Logo */}
        <a className="block w-[10rem] xl:mr-8" href="#hero">
          <img src={sagelogo} width={160} height={40} alt="SageIQ" />
        </a>

        {/* Nav Links */}
        <nav
          className={`${
            openNavigation ? "flex" : "hidden"
          } fixed top-[5rem] left-0 right-0 bottom-0 bg-n-8 lg:static lg:flex lg:mx-auto lg:bg-transparent max-sm:h-[100vh] max-sm:mt-6`}
        >
          <div className="relative z-2 flex flex-col items-center justify-center m-auto lg:flex-row">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.url}
                onClick={handleClick}
                className={`block relative font-code text-lg uppercase text-n-1 transition-colors hover:text-color-1 
                  ${item.onlyMobile ? "lg:hidden" : ""}
                  px-6 py-6 md:py-4 lg:text-sm lg:font-semibold
                  ${
                    item.url === pathname.hash
                      ? "z-2 lg:text-n-1"
                      : "lg:text-n-1/50"
                  }
                  lg:leading-5 lg:hover:text-n-1 xl:px-8`}
              >
                {item.title}
              </a>
            ))}
          </div>

          <HamburgerMenu />
        </nav>

        {/* Right Side Buttons */}
        {/* <a
          href="#signup"
          className="button hidden mr-6 text-n-1/50 transition-colors hover:text-n-1 lg:block"
        >
          New account
        </a> */}
        <Button className="hidden lg:flex" href="#contact">
          Contact Us
        </Button>

        {/* Mobile Menu Toggle */}
        <Button
          className="ml-auto lg:hidden"
          px="px-3"
          onClick={toggleNavigation}
        >
          <MenuSvg openNavigation={openNavigation} />
        </Button>
      </div>
    </div>
  );
};

export default Header;
