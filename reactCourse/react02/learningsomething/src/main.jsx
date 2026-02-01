import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import Button from './Button.jsx'
// import Likes from './Likes.jsx'
import FriendList from './FriendList'

createRoot(document.getElementById('root')).render(
  <StrictMode>
{/* 
    <Button message="order now"/>
    <Button message="know more"/>
    <Button message="hii"/>
    <Button message="hii"/>
    <Button message="hii"/> */}

    {/* <Likes/> */}

<FriendList/>


  </StrictMode>
)


