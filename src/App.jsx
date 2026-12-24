import { useState } from 'react'
import Right from './Right.jsx'
import Left from './Left.jsx'
 
function App() {
 const [index,setIndex] = useState()
 const [count ,  setCount ] = useState({})
 const[activecard , setactiveCard] = useState([])

  return (
    <>
    <div className='flex md:flex-row flex-col max-w-full w-full md:w-6xl mr-auto ml-auto m-5 '>
      <Right  count={count} setCount={setCount} index={index} activecard={activecard} setactiveCard={setactiveCard} setIndex={setIndex}/>
      <Left count={count} setCount={setCount} index={index} activecard={activecard} setactiveCard={setactiveCard} />
    </div>

   </>
  )
}

export default App
