import { useEffect, useState } from "react";
import "../css/historycss.css"
import NoteShow from "./NoteShow";
const Styleyy = () => {
// const color = ["#ff6b6b","#4dabf7","#51cf66","#fcc419","#cc5de8","#20c997"]
const color = ["white","white"]
const [currentColor,setcurrentColor] = useState("white")
const [showTheNote1,setShowTheNote1] = useState(true)

useEffect(() => {
  let i = 0;

  const interval = setInterval(() => {
    setcurrentColor(color[i])

    // console.log(currentColor);

    i++;

    if (i >= color.length) {
      i = 0;
    }
  }, 900);

  return () => clearInterval(interval);
}, []);

  return (
    
      <div className="mainmainmanijkj">
        {showTheNote1 && <NoteShow handleClicktocloseNote={()=> setShowTheNote1(false) }/>}
      <div className="mainSquare">
        
        {Array.from({ length: 400 }).map((_, index) => (<div className="squareOfHover " key={index}><div className="squareOfSlide" style={{ backgroundColor: currentColor }}></div></div>  ))}
    
      </div>
      <div className="showchoose">Add And Choose The Project To Start</div>
      </div>
    
  )
}

export default Styleyy