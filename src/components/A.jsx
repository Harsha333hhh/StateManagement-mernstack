import React from 'react'
import {useContext} from 'react'
import CounterContext from '../context/CounterContext'
import UserContext from '../context/UserContext'
import {useStore} from '/store/store'
function A() {
  let [counter1,changeCounter1] = useContext(CounterContext);
  let [user1,changeUser1]=useContext(UserContext);
  const {x, incrementX, decrementX, y, incrementY, decrementY} = useStore();
  console.log("Component A rendered")
  return (
<div className='bg-blue-300'>
  <p>Component A</p>
  <p>Counter Value: {counter1}</p>
  <p>x: {x}</p>
    <button className='bg-red-300' onClick={incrementX}>Increment </button>
    <button className='bg-red-300' onClick={decrementX}>Decrement</button>
  <p>y: {y}</p>
    <button className='bg-red-300' onClick={incrementY}>Increment </button>
    <button className='bg-red-300' onClick={decrementY}>Decrement</button>
    <p>counter </p>
   <button className='bg-red-300' onClick={changeCounter1}>Increment </button>
  <p>User: {user1.name}</p>
  <p>User: {user1.age}</p>
  <p>User: {user1.email }</p>
    <button className='bg-red-300' onClick={changeUser1}>Change User</button>

</div>
  )
}

export default A