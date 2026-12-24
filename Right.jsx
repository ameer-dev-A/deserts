import data from '../data.json'
import Add  from './Add'

export default function Right({count,setCount,activecard,setactiveCard,setIndex}){
     
    return(
    <> 
    <div className='w-full m-2 '>
        <h1 className=' text-black font-bold text-3xl font-serif'> Desserts </h1>
        <br></br>
        <div className='grid lg:grid-cols-3 gap-10
                        md:grid-cols-2
                        sm:grid-cols-1'>

        {data.map((inf,index)=>(
           
         <div key={index} className='relative border-2 border-red-500 rounded-4xl bg-red-200' onClick={() => setIndex(index)}>
            <picture>
                <source media='(max-width:645px)'
                        srcSet={inf.image.mobile} />
               <source media='(max-width:1024px)'
                        srcSet={inf.image.tablet} />

                <img src={inf.image.desktop} alt="Waffle" className='rounded-4xl mr-auto ml-auto transition-transform duration-800 hover:scale-110'/>
            </picture>
   
        <Add index={index} activecard={activecard} setactiveCard = {setactiveCard} count={count} setCount={setCount}/>

            <div className='w-full text-center'>          
            <p className='text-gray-400'>{inf.category}</p>
            <p>{inf.name}</p>
            <p className='text-blue-950'>${inf.price}</p>
            </div>
         </div>
        ))}

       </div>

    </div>
    </>
)
}
