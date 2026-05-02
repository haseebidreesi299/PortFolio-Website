import React from "react";

const Sidebar = ({ onComponentClick }) => {
  const components = [
    { id: "breakfast", name: "Breakfast" },
    { id: "dairy", name: "Dairy" },
    { id: "bakry", name: "Bakry" },
    { id: "cachapes", name: "Cachapes" },
    { id: "colddrinks", name: "Cold Drinks" },
    { id: "masalas", name: "Masalas" },
    { id: "meat", name: "Meat" },
    { id: "rashan", name: "Rashan" },
    { id: "vegetables", name: "Vegetables" },
    { id: "feature", name: "Features" },
    { id: "journey", name: "Journey" },
    { id: "reviewa", name: "Reviews" }
  ];

  return (
    <div className="fixed left- top-32 transform -translate-y-1/2 
     bg-linear-to-r from-zinc-900 via-emerald-900 to-teal-900
      shadow-xl 
       p-4   z-40
      max-h-[80vh] overflow-y-auto "
     >
    
      

      <div className="flex  gap-5 w-full">
        {components.map((comp) => (
          <button
            key={comp.id}
            onClick={() => onComponentClick(comp.id)}
            className="px-6 py-2 rounded-lg text-white text-left
              bg-zinc-800 hover:bg-emerald-700 hover:scale-105
              transition-all duration-300 text-sm font-medium
              border border-zinc-700 hover:border-emerald-500
              whitespace-nowrap cursor-pointer"
          >
            {comp.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;