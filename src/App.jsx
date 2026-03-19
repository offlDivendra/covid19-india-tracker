import React from 'react'
import Map from './components/Map'
import Leftside from './components/Leftside/Leftside'
import classes from "./App.module.css";
import Rightside from './components/Rightside/Rightside'
export default function App() {
  return (
    <div className={classes.OverallDiv}>
      {/* <Map /> */}
      <Leftside />
      <Rightside />
    </div>
  )
}
