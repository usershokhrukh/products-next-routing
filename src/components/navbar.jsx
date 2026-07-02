"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import React from "react";

const Navbar = () => {
  const pathname = usePathname().split("/")[1];

  const lists = [
    {
      name: "/",
      title: "Home",
    },
    {
      name: "/products",
      title: "Products",
    },
    {
      name: "/about",
      title: "About",
    },
  ];
  return (
    <div className="navbar">
      <ul className="navbar__u-list">
        {lists?.map(({name, title}) => {
          const isActive = pathname == name.split("/")[1];
          return (
            <li className="navbar__list">
              <Link style={isActive ? {
                fontWeight: "600",
                color: "rgb(173, 173, 28)"
              } : null} className="navbar__link" href={name}>
                {title}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Navbar;
