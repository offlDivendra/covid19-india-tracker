import React, { useState, useRef } from "react";
import India from "@svg-maps/india";
import { SVGMap } from "react-svg-map";
import "react-svg-map/lib/index.css";
import classes from "./MiddleRight.module.css";

export default function MiddleRight() {
  const [stateName, setStateName] = useState("");

  const lastHovered = useRef(null);

  function onLocationMouseOver(event) {
    if (lastHovered.current) {
      lastHovered.current.style.fill = "";
    }
    event.target.style.fill = "#ddd2d2";
    lastHovered.current = event.target;
  }

  const [confirmed, setConfirmed] = useState(2090);
  const [active, setActive] = useState(1000);
  const [recovered, setRecovered] = useState(500);
  const [deceased, setDeceased] = useState(50);

  const OnchangeNum = [5003, 3004, 3444, 3563, 5192, 2930, 2435, 6334, 2453];
  const OnactiveChange = [1108, 1032, 5330, 2892, 1000, 2303, 2922, 3232];
  const Onrecovered = [123, 633, 622, 223, 917, 292, 111, 110];
  const Ondecered = [23, 243, 64, 73, 7, 35, 23, 21];

  function ChangeTheNum() {
    const i1 = Math.floor(Math.random() * OnchangeNum.length);
    const i2 = Math.floor(Math.random() * OnactiveChange.length);
    const i3 = Math.floor(Math.random() * Onrecovered.length);
    const i4 = Math.floor(Math.random() * Ondecered.length);

    setConfirmed(OnchangeNum[i1]);
    setActive(OnactiveChange[i2]);
    setRecovered(Onrecovered[i3]);
    setDeceased(Ondecered[i4]);
  }

  function onLocationClick(event) {
    setStateName(event.target.getAttribute("name"));
    ChangeTheNum();
  }

  const getLocationClassName = (location) => {
    const name = location.name;

    if (name === "Andhra Pradesh") return classes.andhraPradesh;
    if (name === "Tamil Nadu") return classes.tamilNadu;
    if (name === "Karnataka") return classes.karnataka;
    if (name === "Maharashtra") return classes.maharashtra;
    if (name === "Delhi") return classes.delhi;

    return classes.defaultState;
  };

  return (
    <>
      <div className={classes.div1}>
        <div className={classes.box1}>
          <div className={classes.divTITle}>CONFIRMED</div>
          <div className={classes.divNum}>{confirmed}</div>
        </div>

        <div className={classes.box2}>
          <div className={classes.divTITle2}>ACTIVE</div>
          <div className={classes.divNum2}>{active}</div>
        </div>

        <div className={classes.box3}>
          <div className={classes.divTITle3}>RECOVERED</div>
          <div className={classes.divNum3}>{recovered}</div>
        </div>

        <div className={classes.box4}>
          <div className={classes.divTITle4}>DECEASED</div>
          <div className={classes.divNum4}>{deceased}</div>
        </div>
      </div>

      <div className={classes.div2}>
        <p className={classes.nameOFStates}>{stateName}</p>
        <p className={classes.updatedStatesList}>
          LAST UPDATED <br />
          <span className={classes.span1}>ABOUT 1 HOUR AGO</span>
        </p>
      </div>

      <div className={classes.div3}>
        <SVGMap
          className={classes.Mapcotainer}
          map={India}
          onLocationClick={onLocationClick}
          onLocationMouseOver={onLocationMouseOver}
          locationClassName={getLocationClassName}
        />
        <div className={classes.legend}>
          <div className={classes.legendTitle}>CONFIRMED CASES</div>

          <div className={classes.legendItem}>
            <div className={classes.c1}></div>
            <span>1 - 259</span>
          </div>

          <div className={classes.legendItem}>
            <div className={classes.c2}></div>
            <span>260 - 518</span>
          </div>

          <div className={classes.legendItem}>
            <div className={classes.c3}></div>
            <span>519 - 777</span>
          </div>

          <div className={classes.legendItem}>
            <div className={classes.c4}></div>
            <span>778 - 1036</span>
          </div>

          <div className={classes.legendItem}>
            <div className={classes.c5}></div>
            <span>1037 - 1295</span>
          </div>

          <div className={classes.legendItem}>
            <div className={classes.c6}></div>
            <span>1295+</span>
          </div>
        </div>
      </div>
    </>
  );
}
