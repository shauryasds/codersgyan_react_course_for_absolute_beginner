import React, { useContext } from 'react'
import { UserContext } from './UserContext'

export default function Orders() {
    const user=useContext(UserContext);
    console.log(user)
  return (
    <div>Orders for user {user.name}</div>
  )
}
