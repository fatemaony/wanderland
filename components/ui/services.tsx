import React from 'react';
import { FaCameraRetro, FaShoppingBasket } from "react-icons/fa";
import { GiAmpleDress } from "react-icons/gi";
import { MdJoinRight } from "react-icons/md";

const Services = () => {
  const servicesList = [
    {
      icon: <MdJoinRight className="w-12 h-12 stroke-1 text-gray-400" />,
      title: "Join in",
      description: "Nam liber tempor cum soluta nobis eleifend"
    },
    {
      icon: <GiAmpleDress className="w-12 h-12 stroke-1 text-gray-400" />,
      title: "New collection",
      description: "Seer tempor cum soluta nobis eleifend option"
    },
    {
      icon: <FaCameraRetro className="w-12 h-12 stroke-1 text-gray-400" />,
      title: "Fashion week gallery",
      description: "Ceweam liber tempor cum soluta nobis eleifend"
    },
    {
      icon: <FaShoppingBasket className="w-12 h-12 stroke-1 text-gray-400" />,
      title: "Our shop",
      description: "Cum soluta nobis eleifend option congue nihil imp"
    }
  ];

  return (
    <div className="w-full bg-white  px-10 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
          {servicesList.map((service, index) => (
            <div key={index} className="flex flex-col items-center justify-start space-y-4">
              <div className="flex items-center justify-center p-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800">{service.title}</h3>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-[250px]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;