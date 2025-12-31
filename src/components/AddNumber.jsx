import { useState } from "react";
import { useSelector, useDispatch } from 'react-redux'
import { incrementByAmount, increment } from '../counterSlice'

function AddNumber() {
  // const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  const [num,setNum] = useState(1);
  return (
    <div>
      <h3>Add Number</h3>
      <button onClick={()=>{
        dispatch(increment())
      }}>+</button>
      <input type="text" value={num} onChange={(e)=>{
        setNum(Number(e.target.value));
      }} />
      {/* <input type="text" value={count}/>       */}
      <button onClick={()=>{
        dispatch(incrementByAmount(num))
      }}>입력</button>
    </div>
  )
}
export default AddNumber;