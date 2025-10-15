import { useState } from 'react'
import './App.css'

export const App = () => {
  const [isActive, setActive] = useState(true)
  const [isDarkMode] = useState(window.matchMedia('(prefers-color-scheme: dark)').matches);
  const backgroundColor = !isDarkMode ? 'white' : 'black';
  const color = isDarkMode ? 'green' : 'red';

  return (
    <>
      <div className="border" style={{backgroundColor, color}}>
        App
        <BoxComponent IsActive={isActive}></BoxComponent>
        <ButtonComponent isActive={isActive} setActive={setActive}></ButtonComponent>
        App szintu state: {isActive ? "Aktiv" : "Inaktiv"}
        <h2 style={{color}}>{!isDarkMode == true? "Light mode" : "Dark mode"}</h2>

      </div>
      
    </>
  )
}

function ButtonComponent({isActive, setActive}){
  return(
    <div style ={{
      width: "200px",
      height: "200px"}}
      className="p-2 m-5 rounded border">
        <button className="btn btn-success m-2 bi bi-android" disabled={isActive}
          onClick = {() => setActive(true)}>Aktivalas </button>
          <button className="btn btn-danger m-2 bi bi-android" disabled={!isActive}
          onClick = {() => setActive(false)}>Inaktivalas </button>
       
      </div>
  )
}

function BoxComponent(props){
  return(
    <div className="p-2 m-5 rounded text-light" 
    style={{
      width: "200px", 
      height: "200px", 
      backgroundColor: props.IsActive ? "green" : "firebrick"}}>
      {props.IsActive ? "Aktiv" : "Inaktiv"}
    </div>
  )
}
export default App