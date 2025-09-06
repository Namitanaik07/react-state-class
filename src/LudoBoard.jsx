import { useState } from "react";

export default function LudoBoard() {
    let[moves,setMoves]=useState({blue:0,red:0,green:0,yellow:0});
    // let[yellowMoves,setYellowMoves]=useState(0);
    // let[greenMoves,setGreenMoves]=useState(0);
    // let[redMoves,setRedMoves]=useState(0);
    let updateBlue=(prevMoves)=>{
     
        setMoves((prevMoves)=>{ return{...prevMoves, blue: prevMoves.blue+ 1 }});
    };
     let updateGreen=(prevMoves)=>{
     
        setMoves((prevMoves)=>{ return{...prevMoves, green: prevMoves.green+ 1 }});
    };
  let updateYellow=(prevMoves)=>{
     
        setMoves((prevMoves)=>{ return{...prevMoves, yellow: prevMoves.yellow+ 1 }});
    };
 let updateRed=(prevMoves)=>{
     
        setMoves((prevMoves)=>{ return{...prevMoves, red: prevMoves.red+ 1 }});
    };

  return (
    <div>
      <h1>Ludo Board</h1>
      <p>Game begins</p>
      <div className="board">
        <p>Blue Moves = {moves.blue}</p>
        <button style={{backgroundColor:"blue",color:"white"}} onClick={updateBlue}>+1</button>
        <p>Yellow Moves={moves.yellow}</p>
        <button style={{backgroundColor:"yellow",color:"black"}}onClick={updateYellow}>+1</button>
        <p>Green Moves={moves.green}</p>
        <button style={{backgroundColor:"green",color:"white"}}onClick={updateGreen}>+1</button>
        <p>Red Moves={moves.red}</p>
        <button style={{backgroundColor:"red",color:"white"}}onClick={updateRed}>+1</button>
      </div>

    </div>
  );
}