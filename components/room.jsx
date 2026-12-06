import Image from "next/image";
import roomImage from "@/assets/room-image.png";
import { LuLandPlot } from "react-icons/lu";
import { IoPeopleSharp } from "react-icons/io5";
import { GoHeart } from "react-icons/go";
import { IoLocationOutline } from "react-icons/io5";
import { IoMdTime } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa";

function Room({ room }) {
    console.log(room)
  return (
        <div
          className="bg-[#f8f5ef] border border-[#c6a46a] rounded-lg p-4 flex flex-col sm:flex-row justify-center gap-4 items-start"
        >
          <div
            className="relative w-full h-55 max-w-[320px] sm:w-45 sm:h-45 xl:w-55 xl:h-55"
          >
            <Image
              src={roomImage}
              alt="room-image"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
              className="w-full h-full object-cover rounded"
            />
          </div>
          <div className="flex-1 flex flex-col items-start gap-3">
            <div
              className="w-full flex items-center justify-between sm:gap-4 gap-0"
            >
              <div className="flex flex-col gap-1 w-full">
                <h2 className="text-[#252b29] font-bold sm:text-2xl text-lg">
                  {room.name}
                </h2>
                <div className="flex items-start justify-between gap-4">
                  <div
                    className="flex flex-row sm:items-center items-start sm:gap-4 gap-3"
                  >
                    <div className="flex items-center gap-1">
                      <LuLandPlot className="inline text-[#c6a46a]" />
                      <p className="text-[#252b29] text-xs">{room.sqft} <span className="ml-1">sqft</span> </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <IoPeopleSharp className="inline text-[#c6a46a]" />
                      <p className="text-[#252b29] text-xs">{room.capacity}</p>
                    </div>
                  </div>
                  <div className="sm:hidden block">
                    <GoHeart className="w-6 h-6 inline text-[#c6a46a]" />
                  </div>
                </div>
              </div>
              <div className="sm:block hidden min-w-5 min-h-5">
                <GoHeart className="w-6 h-6 inline text-[#c6a46a]" />
              </div>
            </div>
            <h5 className="text-[#252b29] text-xs font-medium opacity-85">
                {room.description}
            </h5>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1">
                <div>
                  <IoLocationOutline className="w-4 h-4 inline text-[#c6a46a]" />
                </div>
                <p className="text-[#252b29] text-xs">
                  {room.address}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <div>
                  <IoMdTime className="w-4 h-4 inline text-[#c6a46a]" />
                </div>
                <p className="text-[#252b29] text-xs">
                  Availability : <span>{room.availability}</span>
                </p>
              </div>
            </div>
            <div
              className="w-full flex flex-col sm:flex-row sm:items-center items-start justify-between xl:gap-2 sm:gap-1 gap-2"
            >
              <p className="text-[#252b29] text-sm lg:text-base">
                Price:
                <span className="xl:text-lg text-sm xl:font-bold font-semibold"
                  >$ {room.price}</span>
                <sub className="xl:inline lg:hidden inline">/hour</sub>
                <sub className="xl:hidden lg:inline hidden">/h</sub>
              </p>
              <button
                className="flex items-center gap-1 bg-[#173D35] text-white py-2 px-3 rounded hover:bg-[#c6a46a] transition-colors cursor-pointer font-bold text-sm"
              >
                <span className="inline lg:hidden xl:inline">View Details</span>
                <span className="hidden lg:inline xl:hidden">Details</span>
                <FaArrowRight className="w-4 h-4 inline" />
              </button>
            </div>
          </div>
        </div>
  )
}

export default Room