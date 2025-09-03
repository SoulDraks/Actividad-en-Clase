import { useState } from 'react'
import './Main.css'


function Main() {
  const [Nombre, setNombre] = useState("");
  const HandleInput = (e) => {
    console.log(e);
    setNombre(e.target.value);
  }
  return (
    <>
      <label htmlFor="">
      </label><input type="text" value={Nombre} onChange={HandleInput}/>
      <button>Verificar</button>
      <Arrays />
    </>
  )
}

export default Main