"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.svg";
import profileImage from "@/assets/profile.png";
import { FaRegBuilding } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { GiArchiveRegister } from "react-icons/gi";
import { useState } from "react";
import { usePathname } from "next/navigation";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  console.log(pathname);
  return (
    <nav className="flex  justify-between items-center p-2 w-[85%] h-12 sm:h-14.5 bg-[#173D35] rounded">
      <div className="relative w-25.5 sm:w-33.5 h-9.5 sm:h-12">
        <Image
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
          src={logo}
          alt="logo"
          className="h-full w-full object-cover"
        />
      </div>
      <ul className="hidden lg:flex items-center justify-center gap-6 bg-[#f8f5ef] rounded-full h-11.5">
        <li
          className={`rounded-full h-full px-4 flex items-center justify-center ${pathname === "/" ? "bg-[#c6a46a]" : "hover:bg-[#c6a46a]/20"}`}
        >
          <Link
            href="/"
            className="font-semibold text-lg text-[#252b29] hover:text-[#173D35]"
          >
            All Rooms
          </Link>
        </li>
        <li
          className={`rounded-full h-full px-4 flex items-center justify-center ${pathname === "/booking" ? "bg-[#c6a46a]" : "hover:bg-[#c6a46a]/20"}`}
        >
          <Link
            href="/booking"
            className="font-semibold text-lg text-[#173D35] hover:text-[#173D35]"
          >
            Booking
          </Link>
        </li>
        <li
          className={`rounded-full h-full px-4 flex items-center justify-center ${pathname === "/add-room" ? "bg-[#c6a46a]" : "hover:bg-[#c6a46a]/20"}`}
        >
          <Link
            href="/add-room"
            className="font-semibold text-lg text-[#252b29] hover:text-[#173D35]"
          >
            Add Room
          </Link>
        </li>
        <li
          className={`rounded-full h-full px-4 flex items-center justify-center ${pathname === "/my-rooms" ? "bg-[#c6a46a]" : "hover:bg-[#c6a46a]/20"}`}
        >
          <Link
            href="/my-rooms"
            className="font-semibold text-lg text-[#252b29] hover:text-[#173D35]"
          >
            My Rooms
          </Link>
        </li>
        <li
          className={`rounded-full h-full px-4 flex items-center justify-center ${pathname === "/rented" ? "bg-[#c6a46a]" : "hover:bg-[#c6a46a]/20"}`}
        >
          <Link
            href="/rented"
            className="font-semibold text-lg text-[#252b29] hover:text-[#173D35]"
          >
            Rented
          </Link>
        </li>
        <li
          className={`rounded-full w-11 h-11 ${pathname === "/profile" ? "bg-[#c6a46a]" : "hover:bg-[#c6a46a]/20"} flex items-center justify-center hover:text-[#173D35]`}
        >
          <Link
            href="/profile"
            className="relative w-9 h-9 flex items-center justify-center"
          >
            <GiArchiveRegister className=" w-7 h-7 text-[#252b29]" />
            <Image
              fill
              loading="eager"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
              src={profileImage}
              alt="profile-image"
              className="rounded-full object-cover hidden"
            />
          </Link>
        </li>
      </ul>
      <div className="flex lg:hidden items-center gap-3 relative">
        <div
          className="relative cursor-pointer"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <IoClose className="w-8 h-8 inline text-[#f5f8ef]" />
          ) : (
            <FaRegBuilding className="w-6 h-6 inline text-[#f5f8ef]" />
          )}
        </div>
        {isMobileMenuOpen ? (
          <ul className="flex items-center gap-2 bg-[#F8F5EF] w-50 sm:w-100 rounded-md absolute right-[50%] top-[110%] z-50 flex-col py-6 px-4">
            <li
              className={`${pathname === "/" ? "bg-[#c6a46a]/20" : "bg-white/80"}  hover:bg-[#c6a46a]/20 rounded-full w-full p-2 flex items-center justify-center`}
            >
              <Link
                href="/"
                className="font-semibold text-lg text-[#252b29] hover:text-[#173D35] w-full text-center"
              >
                All Rooms
              </Link>
            </li>
            <li
              className={`${pathname === "/booking" ? "bg-[#c6a46a]/20" : "bg-white/80"}  hover:bg-[#c6a46a]/20 rounded-full w-full p-2 flex items-center justify-center`}
            >
              <Link
                href="/booking"
                className="font-semibold text-lg text-[#173D35] hover:text-[#173D35] w-full text-center"
              >
                Booking
              </Link>
            </li>
            <li
              className={`${pathname === "/add-room" ? "bg-[#c6a46a]/20" : "bg-white/80"}  hover:bg-[#c6a46a]/20 rounded-full w-full p-2 flex items-center justify-center`}
            >
              <Link
                href="/add-room"
                className="font-semibold text-lg text-[#252b29] hover:text-[#173D35] w-full text-center"
              >
                Add Room
              </Link>
            </li>
            <li
              className={`${pathname === "/my-rooms" ? "bg-[#c6a46a]/20" : "bg-white/80"}  hover:bg-[#c6a46a]/20 rounded-full w-full p-2 flex items-center justify-center`}
            >
              <Link
                href="/my-rooms"
                className="font-semibold text-lg text-[#252b29] hover:text-[#173D35] w-full text-center"
              >
                My Rooms
              </Link>
            </li>
            <li
              className={`${pathname === "/rented" ? "bg-[#c6a46a]/20" : "bg-white/80"}  hover:bg-[#c6a46a]/20 rounded-full w-full p-2 flex items-center justify-center`}
            >
              <Link
                href="/rented"
                className="font-semibold text-lg text-[#252b29] hover:text-[#173D35] w-full text-center"
              >
                Rented
              </Link>
            </li>
          </ul>
        ) : null}

        <div className="rounded-full w-9 h-9 sm:w-11 sm:h-11 bg-[#c6a46a] flex items-center justify-center hover:text-[#173D35]">
          <Link
            href="/profile"
            className="relative w-7 h-7 sm:w-9 sm:h-9 flex items-center justify-center"
          >
            <GiArchiveRegister className="hidden w-7 h-7 text-[#252b29]" />
            <Image
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
              src={profileImage}
              alt="profile-image"
              className="h-7 w-7 sm:w-9 sm:h-9 rounded-full object-cover"
            />
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
