import React, { useState, useEffect } from "react";
import classes from "./Middle.module.css";

export default function Middle() {

  const [confirmed, setConfirmed] = useState(6217);
  const [active, setActive] = useState(5464);
  const [recovered, setRecovered] = useState(569);
  const [deceased, setDeceased] = useState(184);

  const [incConfirmed, setIncConfirmed] = useState(287);
  const [incActive, setIncActive] = useState(50);
  const [incRecovered, setIncRecovered] = useState(4);
  const [incDeceased, setIncDeceased] = useState(4);

  useEffect(() => {
    const timer = setInterval(() => {

      setConfirmed(prev => prev + 1);
      setActive(prev => prev - 1); 
      setRecovered(prev => prev + 1);
      setDeceased(prev => prev + 1);

      setIncConfirmed(prev => prev + 1);
      setIncActive(prev => prev - 1); 
      setIncRecovered(prev => prev + 1);
      setIncDeceased(prev => prev + 1);

    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={classes.outerDiv}>
      
      <div className={classes.div1}>
        <p className={classes.confirmed}>CONFIRMED</p>
        <p className={classes.active}>ACTIVE</p>
        <p className={classes.recovered}>RECOVERED</p>
        <p className={classes.deceased}>DECEASED</p>
      </div>

      <div className={classes.div2}>
        <p className={classes.num1}>[+{incConfirmed}]</p>
        <p className={classes.num2}>[+{incActive}]</p>
        <p className={classes.num3}>[+{incRecovered}]</p>
        <p className={classes.num4}>[+{incDeceased}]</p>
      </div>

      <div className={classes.div3}>
        <p className={classes.count1}>{confirmed}</p>
        <p className={classes.count2}>{active}</p>
        <p className={classes.count3}>{recovered}</p>
        <p className={classes.count4}>{deceased}</p>
      </div>

    </div>
  );
}
