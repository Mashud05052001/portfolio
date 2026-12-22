"use client";

import { siteConfig } from "@/src/config/site";
import {
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuToggle,
  Navbar as NextUINavbar,
} from "@nextui-org/navbar";
import { useState } from "react";
import MotionDiv from "../motionDiv/MotionDiv";
import { ThemeSwitch } from "../theme-switch";
import NavbarLogo from "./NavbarLogo";
import NavLink from "./NavLink";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = siteConfig?.navItems;

  return (
    <NextUINavbar
      maxWidth="xl"
      shouldHideOnScroll={false}
      isBordered
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80"
    >
      <div className="flex items-center w-full justify-between">
        <MotionDiv
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <NavbarLogo />
          {/* <NavbarBrand as="li" className="gap-3 max-w-fit">
            <NavLink className="flex justify-start items-center" href="/">
              <p className="font-bold">
                <span className="text-3xl text-common-500 dark:text-common-200">
                  <Image
                    src={websiteLogo}
                    alt="Logo"
                    width={100}
                    height={100}
                    className="w-14 h-14 rounded-full "
                  />
                </span>
              </p>
            </NavLink>
          </NavbarBrand> */}
        </MotionDiv>
        <div>
          <ul className="hidden md:flex gap-2 sm:gap-4 justify-start">
            {navItems.map((item, index) => (
              <MotionDiv
                key={item?.href}
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
              >
                <NavbarItem>
                  <NavLink
                    href={item.href}
                    className="rounded-md px-3 py-2 text-sm hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-400/10 dark:hover:text-blue-200"
                  >
                    {item.label}
                  </NavLink>
                </NavbarItem>
              </MotionDiv>
            ))}
            <MotionDiv
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <ThemeSwitch />
            </MotionDiv>
          </ul>
        </div>
      </div>

      <NavbarContent className="md:hidden basis-1 pl-4 space-x-2" justify="end">
        <MotionDiv
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ThemeSwitch />
          <NavbarMenuToggle />
        </MotionDiv>
      </NavbarContent>

      {/* Toggle bar for small screen */}
      <NavbarMenu>
        <div className="flex flex-col space-y-2 mt-3">
          {navItems?.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              className="w-full rounded-md px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-200 dark:hover:bg-blue-400/10 dark:hover:text-blue-200"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </NavbarMenu>
    </NextUINavbar>
  );
};
