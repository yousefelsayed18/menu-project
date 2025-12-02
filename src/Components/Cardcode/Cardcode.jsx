import React, { useEffect } from "react";
import image1 from "../../Images/1.webp";
import AOS from "aos";
import "aos/dist/aos.css";
export default function Cardcode({ items }) {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <>
      <div data-aos="flip-left">
        {items.length >= 1 ? (
          items.map((item) => (
            <div
              key={item.id}
              className="w-full bg-white shadow-sm border flex flex-row items-center overflow-hidden h-40 mt-3"
            >
              <div className="w-50 h-40">
                <img
                  src={item.img}
                  alt="meal"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 px-4 text-right">
                <h2 className="text-gray-800 font-semibold text-lg">
                  {item.title}
                </h2>
                <p className="text-gray-500 text-sm mt-1">{item.description}</p>
              </div>

              <div className="text-orange-600 font-semibold text-md px-4 whitespace-nowrap">
                {item.price}
              </div>
            </div>
          ))
        ) : (
          <h1>لا يوجد اطباق اليوم</h1>
        )}
      </div>
    </>
  );
}
