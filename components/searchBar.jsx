import { IoIosSearch } from "react-icons/io";

function SearchBar() {
  return (
    <search className="w-[85%] pt-4 pb-2 flex flex-col-reverse sm:flex-row items-center justify-between gap-2 bg-white">
          <div className="flex sm:flex-col gap-2 sm:gap-0 justify-between sm:justify-normal w-full sm:w-1/2 px-3 sm:px-0">
            <p className="text-[#252b29] text-sm font-semibold">
              search result for :
              <span id="search-term" className="text-[#c6a46a]">
                delux
              </span>
            </p>
            <p className="text-[#252b29] text-sm font-semibold">
              rooms :{" "}
              <span id="search-term" className="text-[#c6a46a]">
                5
              </span>
            </p>
          </div>
          <form className="w-full sm:w-1/2 h-full flex items-center justify-center border border-[#c6a46a] rounded-full overflow-hidden">
            <input
              className="flex-1 min-w-0 px-4 py-2 h-full w-full border-0 outline-none ring-0 shadow-none focus:border-0 focus:outline-none focus:ring-0 focus:shadow-none focus-visible:outline-none focus-visible:ring-0 appearance-none"
              type="search"
              placeholder="Search room by name, category..."
            />

            <button
              type="submit"
              className="cursor-pointer h-11 w-18 shrink-0 bg-[#f5f8ef] text-[#173D35] flex items-center justify-center rounded-r-full"
            >
              <IoIosSearch className="w-7 h-7 inline" />
            </button>
          </form>
        </search>
  )
}

export default SearchBar