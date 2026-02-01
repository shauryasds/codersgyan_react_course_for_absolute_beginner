
import './App.css'
import Cart from './Cart'
import Orders from './Orders'
import Products from './Products'
import { UserContext } from './UserContext';

function App() {
 const user={name:"shaurya "};

 

  return (
   <>
   <UserContext.Provider value={user} >
   <div>
    context api
   </div>
   <Cart/>
   </UserContext.Provider>
   
   </>
  )
}

export default App
