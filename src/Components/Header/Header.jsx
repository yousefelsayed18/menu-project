import React from "react";

export default function Header({ allCategorys , filterCategory }) {
  return (
    <>
      <div className="text-center text-3xl">
        <h1>قائمة الطعام</h1>
        <div className=" w-[250px] h-2 mt-2  m-auto bg-amber-400"></div>
      </div>
      <div data-aos="zoom-in">

      <div className=" flex flex-wrap justify-center gap-2 mt-5">
        {allCategorys.length >= 1
          ? allCategorys.map((cat) => (
              <button
              key={cat.id}
              onClick={()=>filterCategory(cat)}
                type="button"
                className="text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
              >
                {cat}
              </button>
            ))
          : null}
      </div>
      </div>
    </>
  );
}
