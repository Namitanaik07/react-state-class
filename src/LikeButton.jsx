import { useState } from "react";
export default function LikeButton(){
    // let clicked = () => {
    //     alert("You liked this.");
    // }
    let [isliked, setIsliked] = useState(false);
    let clicked = () => {
        setIsliked(!isliked);
    }
    let styles = {
        color: isliked ? "red" : "black"
    }
return(
<div>
    <p onClick={clicked} style={{cursor:"pointer"}}>
        {isliked.toString()}
        {isliked ? <i className="fa-solid fa-heart" style={styles}></i>: <i className="fa-regular fa-heart"></i>}
        
    </p>
    <h2>Like Button</h2>
</div>
);
}