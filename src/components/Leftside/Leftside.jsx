import React from 'react'
import classes from "./Leftside.module.css"
import Top from './Topsection/Top'
import Middle from './Middle/Middle'
import Bottom from './Bottomsection/Bottom'
export default function Leftside() {
  return (
    <div className={classes.bodyDiv}>
      <Top />
      <Middle />
      <Bottom />
    </div>
  )
}
