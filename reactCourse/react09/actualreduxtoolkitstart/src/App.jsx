import { store } from '../Store/Store'
import { Provider } from 'react-redux'
import './App.css'
import { Counter } from './Counter'
import Test from './Test'

function App() {
  

  return (
  <>
  <Provider store={store} >
  <div>Learning with ease </div>
  <Counter/>
  <Test/>
  </Provider>
  </>
  )
}

export default App
