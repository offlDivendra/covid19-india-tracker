import React from 'react'
import classes from "./Rightside.module.css"
import Toppage from './TopSection/Toppage'
import MiddleRight from './MiddleRight/MiddleRight'
export default function Rightside() {
  return (
    <div className={classes.bodyRDiv}>
      <Toppage />
      <MiddleRight />
    </div>
  )
}
