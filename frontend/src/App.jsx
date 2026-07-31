
import { useState,useEffect} from 'react'
import axios from 'axios';
import './App.css'



function App() {
 const [jokes,setJokes]= useState([])

  useEffect(() => {
        axios.get("http://localhost:4000/api/jokes")
        .then((response)=>{
          setJokes(response.data)
        })
        .catch((error) => {
          console.log(error);
          
        })

      })

  return (
   <>
   <div className='bg-black h-screen'>
   
     
     <h1 className=' text-5xl text-amber-300 text-center p-10 font-bold'>There are {jokes.length}  </h1>

    { 
      jokes.map((jokes)  => (
                 <div key={jokes.id}>
                  <h3 className=' text-3xl text-amber-100 text-center p-2 font-semibold' >{jokes.title}</h3>
                  <p className=' text-2xl text-amber-500 text-center p-2 font-normal'>{jokes.joke}</p>
                 </div>
      ))}   

      
     
   </div>
   </>
  )
}

export default App
