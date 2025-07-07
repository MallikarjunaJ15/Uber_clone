import React from "react";
const LocationSearchPanel = ({
  setPanelOpen,
  setvehiclePanelOpen,
  suggestions,
  setPickup,
  setDestination,
  activeField,
}) => {
  const handleSuggestionOnclick = (suggestion) => {
    if (activeField === "pickup") {
      setPickup(suggestion.label);
    } else if (activeField === "destination") {
      setDestination(suggestion.label);
    }
  };
  return (
    <div className="flex flex-col gap-2">
      {suggestions?.map(function (item, idx) {
        return (
          <div
            className="flex gap-6 items-center justify-start  p-3 rounded-xl active:border-2 "
            onClick={() => {
              handleSuggestionOnclick(item);
            }}
            key={idx}
          >
            <h2 className="bg-zinc-200 rounded-full py-1 px-2 flex items-center justify-center">
              <i className="ri-map-pin-fill"></i>
            </h2>
            <h4 className="font-medium">{item.label}</h4>
          </div>
        );
      })}
    </div>
  );
};

export default LocationSearchPanel;
