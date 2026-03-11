import React from 'react'
import {useContext} from 'react'
import CounterContext from '../context/CounterContext'
import UserContext from '../context/UserContext'
function B() {
    let [counter1,changeCounter1] = useContext(CounterContext);
     let [user1,changeUser1]=useContext(UserContext);
      console.log("Component B rendered")
  return (
<div className='bg-yellow-300'>
  <p>Component A</p>
  <p>Counter Value: {counter1}</p>
    <p>User: {user1.name}</p>
  <p>User: {user1.age}</p>
  <p>User: {user1.email }</p>
  <button onClick={changeCounter1} className='bg-red-200'>Increment</button>
</div>
  )
}

export default B