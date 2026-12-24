export default function Add({index, activecard , setactiveCard ,  count ,  setCount}){
   
    return(
   <>
    <div className='relative mr-auto ml-auto w-full'>             
       { !activecard.includes(index) ? (
        <button className='w-65 md:w-55 lg:w-45 bg-white text-black p-1 text-center 
                            mr-auto ml-auto 
                            translate-y-[-25px]                         
                            flex justify-center items-center
                            border-red-500 border-2 rounded-2xl cursor-pointer
                            hover:text-red-500' 
                            onClick ={ ()=>setactiveCard(prev=>[...prev,index]) } > 
                     <img src='./assets\images\icon-add-to-cart.svg' alt='add to card'></img> Add to Cart </button>
                 ) : (
               
                <div className='w-65 md:w-55 lg:w-45 bg-red-500 text-white p-0
           border-6 border-red-500 rounded-2xl cursor-pointer   translate-y-[-25px] 
            flex justify-between items-center mr-auto ml-auto'>
               
                 <button className='flex items-center h-5 rounded-2xl p-0.5  bg-white text-red-500 cursor-pointer'
                 onClick={() => setCount(prev => ({
                   ...prev,
                   [index]: Math.max(0, (prev[index] || 0) - 1)
                  }))}>-</button> 

                <span>{count[index] || 0 }</span>
                
                <button className='flex items-center h-5 rounded-2xl p-0.5  bg-white text-red-500 cursor-pointer'
               onClick={() => setCount(prev => ({
                ...prev,
               [index]: (prev[index] || 0) + 1
               }))}>+</button>
               
            </div> 
     
   )
   }
                          
    </div> 
    </>
)
}
