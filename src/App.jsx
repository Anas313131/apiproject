import React, { useEffect, useState } from 'react'
import axios from 'axios';
import Card from './component/Card';

const App = () => {

const [userdata, setUserdata] = useState([])  

const [index, setIndex] = useState(1)

const getdata = async()=>{
  const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=18`)
  setUserdata(response.data)
}

useEffect(function(){
   getdata()
},[index])

let printuser = <h3 className='text-gray-500 text-4xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
Loading...</h3>

if (userdata.length>0){
  printuser = userdata.map(function(elem,idx){

   return <div key={idx}>
   <Card elem= {elem}/>
   </div>

  })
}


  return (
    <div className='bg-black overflow-auto text-white h-screen'>
      
       <div className='flex h-screen flex-wrap gap-4 p-2'>
        {printuser}
      </div>


      <div className='flex justify-center gap-6 items-center p-4'>
        <button 
        style={{opacity:index ==1? 0.5 : 1 }}
        className='bg-amber-400 text-black text-sm cursor-pointer active:scale:95 rounded px-4 py-2 font-semibold'
        onClick={()=>{
          if(index>1){
           setIndex(index-1)
           setUserdata([])
          }
        }}>
          Prev</button>
          <h1>Page{index}</h1>
        <button 
        className='bg-amber-400 text-black text-sm cursor-pointer active:scale:95 rounded px-4 py-2 font-semibold'
        onClick={()=>{
          setUserdata([])
          setIndex(index+1)
        }}>
          Next</button>
      </div>
    </div>

   
  )
}

export default App
