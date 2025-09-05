import React from "react";
import { GiCoffeeBeans } from "react-icons/gi";
import { FaCookieBite } from "react-icons/fa";
import { RiSnowflakeLine } from "react-icons/ri";
import { LuCoffee } from "react-icons/lu";
import { FaBolt } from "react-icons/fa";
import chipsImage from "../assets/chips.png"

const Benefits = () => {
  const benefits = [
    {
      icon: <GiCoffeeBeans className="text-2xl flex-shrink-0" />,
      text: "Premium Beans, Ethically Sourced",
      para: "We carefully select only the finest Arabica beans from sustainable farms. Every sip supports farmers and guarantees rich, authentic flavor."
    },
    {
        icon: <RiSnowflakeLine className="text-2xl flex-shrink-0" />,
        text: "Served Iced & Refreshing",
        para: "Crafted to keep you cool and energized, BrewWave iced coffee is your perfect companion for warm days or post-workout refreshment."
    },
    {
        icon: <FaCookieBite className="text-2xl flex-shrink-0" />,
        text: "Creamy Chocolate & Hazelnut Blends",
        para: "Indulge in smooth creaminess with hints of chocolate and hazelnut. A dessert-like coffee that satisfies both energy and taste cravings."
    },
    {
        icon: <FaBolt className="text-2xl flex-shrink-0" />,
        text: "Energy Boost That Lasts",
        para: "Our brews are packed with natural caffeine that fuels your day without the crash. Stay focused, active, and ready to ride the wave."
    }
  ];

  return (
    
    <div id="benefits" className="max-w-7xl relative scroll-mt-20 mt-10  px-4 w-full  min-h-[100vh]">
        <img src={chipsImage} alt="chocolate-chips-image" className="hidden xl:block absolute z-0 right-30 w-[500px] top-20" />
        <h2 className="mt-24 text-center mb-8 font-semibold text-2xl md:text-6xl">Benefits</h2>
        <div className="flex  px-10 pb-8 items-center justify-center lg:justify-start ">
      <div className="space-y-2  mt-6 w-full max-w-xl">
        {benefits.map((benefit, index) => (
            <div className="bg-[#D7BFAE] text-[#2C1B12] px-4 py-3 rounded-lg shadow">
          <div
            key={index}
            className="flex items-center gap-3 "
          >
            {benefit.icon}
            <p className="font-medium">{benefit.text}</p>
          </div>
          <p>{benefit.para}</p>
          </div>
          
        ))}
      </div>
      </div>
    </div>
  );
};

export default Benefits;
