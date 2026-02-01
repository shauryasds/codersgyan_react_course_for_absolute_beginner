import React, { useState } from "react";

function Likes() {
  const [likes, setLikes] = useState(5);
  function increse() {
    //   console.log(likes,"likes")
    // setLikes(likes+1);
    // console.log(likes,"likes after ")

    
    setLikes((prev) => {
      return prev + 1;
    });
  }

  return <div onClick={increse}>My Likes = {likes}</div>;
}

export default Likes;
