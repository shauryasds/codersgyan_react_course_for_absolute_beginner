import React from 'react'

function Child1(props){
    return (
        <div>
            {props.id}
        </div>
    )
}


function Child2(props){
       return (
        <div>
            {props.user}
        </div>
    )
}
 

export function State() {
    const data={
        user:"shaurya",
        id:5
    }
  return (
    <div>

    <Child1 id={data.id} />
    <Child2  user={data.user} />

    </div>

  )
}

