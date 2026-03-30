import React from 'react'
import Button from './Button'

const Counter = ({count,increment,decrement}) => {
  return (
    <div>
        <button onClick={increment} >+</button>
     
      <div>{count}</div>
      <button onClick={decrement}> -</button>
        
    </div>
  )
}

export default Counter
