// "use client";
// import useFullUrl from "@/src/hooks/useFullUrl";
// import { TChildrenProps } from "@/src/types";
// import Link from "next/link";
// import { usePathname } from "next/navigation";

// import { MouseEventHandler } from "react";

// type TProps = {
//   href: string;
//   onClick?: MouseEventHandler<HTMLAnchorElement> | undefined;
// } & TChildrenProps;

// const NavLink = ({ children, href, className, onClick }: TProps) => {
//   const pathname = usePathname();
//   const fullUrl = useFullUrl();

//   // const active = window.location.href.split("#")[1];
//   // const router = useRouter();
//   // console.log(active);
//   const isActive = href === "/" ? pathname === href : pathname.startsWith(href);

//   return (
//     <Link
//       className={`font-semibold ${
//         isActive
//           ? "active text-common-600 dark:text-common-500"
//           : "text-black dark:text-white"
//       } ${className}`}
//       href={href}
//       onClick={onClick}
//     >
//       {children}
//     </Link>
//   );
// };

// export default NavLink;

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MouseEventHandler } from "react";

type TProps = {
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement> | undefined;
  className?: string;
  children: React.ReactNode;
};

const NavLink = ({ children, href, className, onClick }: TProps) => {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;

    const handleScroll = () => {
      const sectionIds = [
        "home",
        "about-me",
        "education",
        "skills",
        "projects",
        "blogs",
        "contact-me",
      ];
      let current = "home";

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);

        if (section && window.scrollY >= section.offsetTop - 140) {
          current = id;
        }
      });

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  const targetSection = href.includes("#") ? href.split("#")[1] : null;
  const isActive =
    (pathname === "/" && targetSection === activeSection) ||
    (href === "/" && pathname === href);

  return (
    <Link
      className={`font-semibold transition-colors duration-200 ${
        isActive
          ? "active text-blue-700 dark:text-blue-200 "
          : "text-slate-700 dark:text-slate-200"
      } ${className}`}
      href={href}
      onClick={onClick}
    >
      {children}
    </Link>
  );
};

export default NavLink;
