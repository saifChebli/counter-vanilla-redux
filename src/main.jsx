import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './redux/store.js'
import { Provider } from 'react-redux'

// console.log(store.getState()) // returns the current state tree
// store.dispatch({type : "Increment"}) // this sends an "instruction" describing what happened
// store.subscribe(() => {
//   console.log(store.getState())
// })
createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>,
)
