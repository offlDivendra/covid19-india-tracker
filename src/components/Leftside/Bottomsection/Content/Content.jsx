import React from "react";
import classes from "./Content.module.css";

const data = [
  { state: "Maharashtra", confirmed: 1737, inc: 162, active: 1108, recovered: 117, deceased: 19 },
  { state: "Tamil Nadu", confirmed: 338, active: 709, recovered: 21, deceased: 8 },
  { state: "Delhi", confirmed: 629, active: 633, recovered: 21, deceased: 9 },
  { state: "Telangana", confirmed: 433, active: 397, recovered:95, deceased: 13 },
  { state: "Rajasthan", confirmed: 433, inc: 30, active: 265, recovered: 25, deceased: 3 },
  { state: "Uttar Pradesh", confirmed: 361, active: 526, recovered: 31, deceased: 2 },
  { state: "Andhra Pradesh", confirmed: 338, active: 249, recovered: 6, deceased: 1 },
  { state: "Madhya Pradesh", confirmed: 347, inc: 6, active: 298, recovered: 25, deceased: 54 },
  { state: "Kerala", confirmed: 345, active: 259, recovered: 84, deceased: 2 },
  { state: "Gujarat", confirmed: 241, inc: 55, active: 998, recovered: 26, deceased: 17 },
  { state: "Karnataka", confirmed: 191, inc: 10, active: 157, recovered: 28, deceased: 6 }
];

export default function Content() {
  return (
    <div className={classes.innerDiv}>

      <div className={classes.h1}>
        <p>COMPILED FROM STATE GOVT. NUMBERS KNOW MORE</p>
      </div>

      <div className={classes.tableDiv}>
        <div className={classes.headerCell}>STATE/UT</div>
        <div className={classes.headerCell}>CONFIRMED</div>
        <div className={classes.headerCell}>ACTIVE</div>
        <div className={classes.headerCell}>RECOVERED</div>
        <div className={classes.headerCell}>DECEASED</div>
      </div>

      <div className={classes.tableBody}>
        {data.map((item, index) => (
          <div className={classes.row} key={index}>

            <div className={classes.cell}>
              <span className={classes.arrow}>&gt;</span>
              {item.state}
            </div>

            <div className={classes.cell}>
              {item.inc && (
                <span className={classes.increase}>↑{item.inc}</span>
              )}
              {item.confirmed}
            </div>

            <div className={classes.cell}>{item.active}</div>

            <div className={classes.cell}>{item.recovered}</div>

            <div className={classes.cell}>{item.deceased}</div>

          </div>
        ))}
      </div>

    </div>
  );
}