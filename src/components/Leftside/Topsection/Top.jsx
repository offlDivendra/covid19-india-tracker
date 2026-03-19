import React from 'react'
import classes from "./Top.module.css";
import Left from './Left';
import Right from './Right';
export default function Top() {
  return (
    <div className={classes.divContainer}>
        <Left />
        <Right />
    </div>
  )
}
