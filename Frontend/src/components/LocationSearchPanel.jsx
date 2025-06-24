import React from "react";
const LocationSearchPanel = ({ setPanelOpen, setvehiclePanelOpen }) => {
  const locations = [
    "Malleshpalya 5th main 12th cross alagu nachi building",
    "Malleshpalya sree chaitanya techno school ",
    "kaggadaspura denstist 1stmain 6th cross",
    "sct college ground kaggadaspura",
  ];

  return (
    <div className="flex flex-col gap-2">
      {locations.map(function (item, idx) {
        return (
          <div
            className="flex gap-6 items-center justify-start  p-3 rounded-xl active:border-2 "
            onClick={() => {
              setvehiclePanelOpen(true);
              setPanelOpen(false);
            }}
            key={idx}
          >
            <h2 className="bg-zinc-200 rounded-full py-1 px-2 flex items-center justify-center">
              <i className="ri-map-pin-fill"></i>
            </h2>
            <h4 className="font-medium">{item}</h4>
          </div>
        );
      })}
    </div>
  );
};

export default LocationSearchPanel;
