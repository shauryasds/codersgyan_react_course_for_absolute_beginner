import React from "react";

export default function FriendList() {
  const friends = ["shaurya", "rakesh sir ", "abhay"];
const isOnline=true;
  return (
    <>
      <div>FriendList</div>
      <div> 
        {isOnline && friends.map((names,index)=> <div key={index}>{names} </div>  )}
      </div>
      
    </>
  );
}
