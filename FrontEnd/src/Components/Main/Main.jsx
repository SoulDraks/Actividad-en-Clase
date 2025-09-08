import { useState } from 'react'
import './Main.css'
import {db} from "../../static/Arrays"


function Main() {
  return (
    <>
      <div className="Contendor_api">
        {db}
      </div>
    </>
  )
}

export default Main