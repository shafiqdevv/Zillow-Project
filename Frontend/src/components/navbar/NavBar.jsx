
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronRight } from "lucide-react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

import {
  mobileNavigation,
  navigationItems,
} from "./NavbarData";

import NavbarItems from "./NabvarItem";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Buy");
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("customerAccess"))
  );

  const location = useLocation();
  const navigate = useNavigate();

  // Check login status whenever the route changes
  useEffect(() => {
    setIsLoggedIn(
      Boolean(localStorage.getItem("customerAccess"))
    );
  }, [location]);

  const activeContent = mobileNavigation[activeItem] ?? {
    link: "/",
    sections: [],
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Logout customer
  const handleLogout = () => {
    localStorage.removeItem("customerAccess");
    localStorage.removeItem("customerRefresh");

    setIsLoggedIn(false);
    closeMenu();

    navigate("/");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute top-0 left-0 w-full z-50 lg:relative"
    >
      {/* Main Navbar */}

      <div className="flex relative h-20 lg:h-23 px-4 md:px-8 xl:pl-23 xl:pr-5 lg:pl-20 lg:pr-2 justify-between items-center border-b-0 lg:border-b lg:border-gray-300 bg-transparent lg:bg-white">

        {/* Desktop Left Navigation */}

        <div className="hidden lg:flex gap-4 lg:gap-3 xl:gap-3 items-center">
          <NavbarItems title="Buy" />
          <NavbarItems title="Rent" />
          <NavbarItems title="Sell" />
          <NavbarItems title="Get a mortgage" />
          <NavbarItems title="Find an agent" />
        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden cursor-pointer text-white bg-black/40 backdrop-blur-md rounded-xl p-2"
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

        {/* Logo */}

        <NavLink
          to="/"
          className="bg-black/40 backdrop-blur-md rounded-xl p-2"
        >
          <img
            src="https://www.zillowstatic.com/s3/pfs/static/z-logo-default-visual-refresh.svg"
            alt="Zillow"
            className="w-24 md:w-30 brightness-0 invert lg:brightness-100 lg:invert-0 lg:w-25 xl:w-30"
          />
        </NavLink>

        {/* Desktop Right Navigation */}

        <div className="hidden lg:flex gap-4 lg:gap-3 xl:gap-3 items-center">
          <NavbarItems title="Manage rentals" />

          <NavLink
            to="/partnerWithZillow"
            className="hover:text-blue-700 cursor-pointer text-lg font-semibold bg-blue-100 p-1 rounded-lg lg:text-sm xl:text-lg"
          >
            Advertise
          </NavLink>

          <NavLink
            to="/helpCenter"
            className="hover:text-blue-700 cursor-pointer text-lg font-semibold bg-blue-100 p-1 rounded-lg lg:text-sm xl:text-lg"
          >
            Get help
          </NavLink>

          {isLoggedIn ? (
            <>
              <NavLink
                to="/favoritesPage"
                className="text-blue-700 font-bold text-sm hover:underline"
              >
                My Account
              </NavLink>

              <button
                onClick={handleLogout}
                className="bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-bold cursor-pointer hover:bg-blue-800"
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className="bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-bold cursor-pointer hover:bg-blue-800"
            >
              Sign in
            </NavLink>
          )}
        </div>

        {/* Mobile Sign In / Account */}

        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="lg:hidden bg-white text-blue-700 px-5 py-3 rounded-2xl text-sm font-bold"
          >
            Logout
          </button>
        ) : (
          <NavLink
            to="/login"
            onClick={closeMenu}
            className="lg:hidden bg-white text-blue-700 px-5 py-3 rounded-2xl text-sm font-bold"
          >
            Sign in
          </NavLink>
        )}
      </div>

      {/* Mobile Navigation */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: 1,
              height: "calc(100dvh - 5rem)",
            }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              duration: 0.3,
              ease: "easeInOut",
            }}
            className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-b border-gray-200 overflow-hidden"
          >
            <div className="flex h-full">

              {/* Left Navigation */}

              <div className="w-[40%] sm:w-[35%] shrink-0 border-r border-gray-300 bg-gray-50 overflow-y-auto py-5 px-2 sm:px-4">
                <div className="flex flex-col gap-2">
                  {navigationItems.map((item) => (
                    <button
                      key={item}
                      onClick={() => setActiveItem(item)}
                      className={`flex items-center justify-between gap-1 w-full text-left px-2 sm:px-3 py-3 rounded-lg text-sm sm:text-base font-semibold transition-colors ${
                        activeItem === item
                          ? "bg-blue-100 text-blue-700"
                          : "text-gray-800 hover:bg-gray-200"
                      }`}
                    >
                      <span>{item}</span>
                      <ChevronRight
                        size={17}
                        className="shrink-0"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Content */}

              <div className="flex-1 min-w-0 overflow-y-auto p-4 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-7"
                  >
                    <NavLink
                      to={activeContent.link}
                      onClick={closeMenu}
                      className="text-xl font-bold text-gray-900 cursor-pointer hover:text-blue-700"
                    >
                      {activeItem}
                    </NavLink>

                    {activeContent.sections.map(
                      (section, index) => (
                        <div
                          key={`${activeItem}-${section.title}`}
                          className={`flex flex-col gap-4 ${
                            index !== 0
                              ? "border-t border-gray-300 pt-5"
                              : ""
                          }`}
                        >
                          <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                            {section.title}
                          </h3>

                          {section.description && (
                            <p className="text-sm text-gray-600 leading-relaxed">
                              {section.description}
                            </p>
                          )}

                          <div className="flex flex-col gap-4">
                            {section.linksName.map(
                              (link, linkIndex) => (
                                <NavLink
                                  key={`${activeItem}-${section.title}-${linkIndex}`}
                                  to={link.path}
                                  onClick={closeMenu}
                                  className="text-blue-600 text-sm sm:text-base hover:text-gray-900 hover:underline decoration-1 underline-offset-4"
                                >
                                  {link.name}
                                </NavLink>
                              )
                            )}
                          </div>
                        </div>
                      )
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default NavBar;
