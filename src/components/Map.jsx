import React, { useState, useRef } from "react";
import India from "@svg-maps/india";
import { SVGMap } from "react-svg-map";
import "react-svg-map/lib/index.css";

export default function Map() {

      const [stateCode, setStateCode] = useState("");
      const [stateName, setStateName] = useState("");
      const lastHovered = useRef(null);
    
      function onLocationMouseOver(event) {
        if (lastHovered.current) {
          lastHovered.current.style.fill = "";
        }
        event.target.style.fill = "#ef4444";
        lastHovered.current = event.target;
      }
    
      function onLocationClick(event) {
        setStateCode(event.target.id);
        setStateName(event.target.getAttribute("name"));
      }

  return (
  <>
      <p>{stateName}</p>
      <p>{stateCode}</p>
      <SVGMap
        map={India}
        onLocationClick={onLocationClick}
        onLocationMouseOver={onLocationMouseOver}
      />
    </>  )
}
