import React, { useState } from "react";
export default function Navbar({ filterBySearch }) {
  const [SearchItem, setSearchItem] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  function onSearch() {
    filterBySearch(SearchItem);
  }

  return (
    <>
      <nav className="bg-dark fixed w-full z-20 top-0 start-0 border-b border-default">
        <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-3">
          <span className="text-red-500 text-xl">مطعم جديد</span>

          <div className="flex items-center md:order-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="md:hidden flex items-center justify-center text-body hover:text-heading
                         bg-transparent rounded-base w-10 h-10 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2"
                  d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                />
              </svg>
            </button>

            <div className="relative hidden md:block">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg
                  className="w-4 h-4 text-body"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                    d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                  />
                </svg>
              </div>

              <div className="flex flex-wrap gap-2">
                <input
                  onChange={(e) => setSearchItem(e.target.value)}
                  value={SearchItem}
                  className="block ps-9 pe-3 bg-neutral-secondary-medium border border-default-medium
                             text-heading text-sm rounded-base px-2.5 py-2 shadow-xs"
                  placeholder="ابحث..."
                />
                <button
                  onClick={onSearch}
                  className="text-white bg-danger hover:bg-danger-strong px-4 py-2.5 rounded-base text-sm"
                >
                  ابحث
                </button>
              </div>
            </div>
          </div>

          <div
            className={`${isOpen ? "block" : "hidden"} w-full md:hidden mt-3`}
          >
            <div className="relative w-full">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg
                  className="w-4 h-4 text-body"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                    d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                  />
                </svg>
              </div>

              <input
                onChange={(e) => setSearchItem(e.target.value)}
                value={SearchItem}
                className="block w-full ps-9 pe-3 bg-neutral-secondary-medium border border-default-medium
                           text-heading text-sm rounded-base px-2.5 py-2 shadow-xs"
                placeholder="ابحث..."
              />

              <button
                onClick={onSearch}
                className="mt-2 w-full text-white bg-danger hover:bg-danger-strong px-4 py-2.5 rounded-base text-sm"
              >
                ابحث
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
