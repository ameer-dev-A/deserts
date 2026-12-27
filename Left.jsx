import data from '../data.json'
import { useState } from 'react'

export default function Left({  count ,setCount}){

const[conf,setconf] = useState(false)    

const totalacount = Object.values(count).reduce(
    (total, num) => total + num,
    0
);
 const totalprice = data.reduce(
  (total, item, index) => total + item.price * (count[index] || 0), 
  0
);
function showcart(){
   setconf(prev => !prev)
}
    return(
    <>
    {totalacount > 0 ? (
    <div className='w-full md:w-100 h-fit m-2 bg-white text-center p-2 animate-[fadeIn_0.2s_ease-in-out]'>
        <h1 className=' text-red-500 text-left m-3 text-xl' >   Your Cart({totalacount})  </h1>

 {data.map((item, index) => (

  count[index] > 0 && (
    <div key={index} >
      <h2 className='text-left'>{item.name}</h2>
      <div className='flex justify-between mb-6'>
      <div className='flex'>
      <p className='text-red-500 text-sm'>{count[index]}x</p>
      <p className='text-gray-500 text-sm ml-4'>Price:${item.price}</p>
      <p className='text-gray-500 text-sm ml-4'>Total:${ item.price * count[index]}</p>
      </div>
      <button onClick={ ()=> setCount( prev => ({...prev, [index]:0}) )
                      }><img src='assets/images/icon-remove-item.svg' className=' hover:bg-black rounded-4xl cursor-pointer'></img>
      </button>
     </div>
      <hr/>
    </div>
   
  )
))}
        <div>
            <div className="flex items-center justify-between">
                <p className="text-gray-500 text-sm">Order Total</p>
                <p className="text-2xl">{totalprice.toFixed(2)}$</p>
            </div>
        </div>
        <p className="text-amber-800 m-4 text-sm bg-amber-50 flex items-center">  
           <img src="assets/images/icon-carbon-neutral.svg" className=""></img>
            This is carbon neutral delivery</p>
            <button onClick={showcart} className="bg-amber-800 text-white rounded-3xl p-2 w-full cursor-pointer hover:bg-amber-500">Confirm Order</button>
    </div>

   ) : (
    <div className='w-full md:w-80 h-fit m-2 bg-white text-center animate-[fadeInn_0.2s_ease-in-out]'>
        <h1 className=' text-red-500 text-left m-3 text-xl' >   Your Cart({totalacount})  </h1>
        <img src="assets/images/illustration-empty-cart.svg" className="mr-auto ml-auto"></img>
        <p className="text-amber-800 m-4 text-sm">  Your added items will appear here </p>
    </div>

 )

    } 

{conf && (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-xl w-80">
            <img src='assets/images/icon-order-confirmed.svg'></img>
            <h2 className="text-xl font-bold mb-4">
                Order Confirmed!
            </h2>

            <p className="text-gray-500 text-sm mb-4">
                We hope you enjoy your food.
            </p>
             
            {data.map((item, index) => (

  count[index] > 0 && (
  <div
  key={index}
  className="flex items-center justify-between gap-2 bg-amber-100 mb-2 w-full p-2"
>
  {/* Product information */}
  <div className="flex items-center gap-3">
    <img
      src={item.image.mobile}
      alt="Waffle"
      className="rounded-2xl w-20"
    />

    <div>
      <h2 className="text-left text-sm">{item.name}</h2>

      <div className="flex">
        <p className="text-red-500 text-sm">{count[index]}x</p>
        <p className="text-gray-500 text-sm ml-4">
          Price: ${item.price}
        </p>
      </div>
    </div>
  </div>

  {/* Total price */}
  <div>
    <p className="text-gray-500 text-sm whitespace-nowrap">
      Total: ${item.price * count[index]}
    </p>
  </div>
      <hr/>
</div>
      
    </div>
   
  )
))}  <hr/>
           <div className='flex justify-between'><h3 className='text-sm'>Order Total:</h3> <h3 >${totalprice.toFixed(2)}</h3></div> 

            <button
                onClick={() => setconf(false)}
                className="bg-amber-800 text-white p-2 rounded-3xl w-full mt-4 cursor-pointer"
            >
                Close
            </button>
        </div>
    </div>
)}

    </>
 
)
}
