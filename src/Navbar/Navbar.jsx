import React, { useState } from "react";
import Link from "./Link";
import { Menu } from "lucide-react";
import { X } from 'lucide-react';

const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];

const Navbar = () => {
  const [open, setOpen] =useState(false)
  const Links= navLinks.map((route) => (
          <Link key={route.id} route={route}></Link>
        ))

  return (
    <nav className="flex justify-between">
      {/* ----------------rasponsibe navbar------------------ */}
      <span
      onClick={()=> setOpen(!open)}
      className=" flex">
        {open? <X className=" md:hidden"></X>: <Menu className=" md:hidden"></Menu>}

        <ul className={`md:hidden z-10 bg-black text-white p-10 absolute duration-500 ml-4 ${open ? "top-8" : "-top-50"}`}>
          {Links}
        </ul>
        
      <h3>My Navbar</h3>
      </span>
      {/* --------------------End--------------------- */}
      
      <ul className=" md:flex hidden gap-10">
        {
          Links
        }
      </ul>
      <button>Sing in</button>



    </nav>
  );
};

export default Navbar;
