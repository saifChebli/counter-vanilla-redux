import React from 'react'
import { useDispatch , useSelector } from "react-redux"
import { decrement, increment, reset } from '../redux/actions'

const Counter = () => {

  // Read the state from store

   const count = useSelector((state) => state.counter) // a function (hook) that we use to access to the current state value
 
   const dispatch = useDispatch()

  return (
    <div style={{textAlign : "center"}}>
      <h1>Counter Application with Redux (Vanilla)</h1>
      <h2>
        {count}
      </h2>

      <div>
        <button onClick={() => dispatch(increment())} >+</button>
        <button onClick={() => dispatch(decrement())}>-</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
        {/* <button onClick={() => dispatch({type : "INCREMENT"})} >+</button>
        <button onClick={() => dispatch({type : "DECREMENT"})}>-</button>
        <button onClick={() => dispatch({type : "RESET"})}>Reset</button> */}
      </div>
    </div>
  )
}

export default Counter