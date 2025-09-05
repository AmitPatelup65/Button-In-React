import React, { useState } from 'react'

function App() {
 const [info, setinfo] = useState([{
    img:"https://imgs.search.brave.com/gWkYyf13dix3bZIgapLlBFOJC1PhY2_VjXCTZP2hL0I/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jaGlk/aXlhYS5jb20vY2Ru/L3Nob3AvcHJvZHVj/dHMvSU1HXzk3OTlf/ZjdmM2NjYjYtODMz/OS00NWE3LWFmNDgt/NDAxOTU2NDk0N2E4/LmpwZz92PTE3NDYw/MTYyODEmd2lkdGg9/OTYw",
    name:"Amit Patel",
    Profession:'BCA',
    age:21,
    id:1,
    change:true
  },
  {
    img:"https://imgs.search.brave.com/XT0BZrTAMCc4htO5BdSkKQra0UYflMxTHSF4WPmodBk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2IxL2Nk/LzlmL2IxY2Q5ZjFm/ZjY4ZDI2N2RhNjgy/YjE2ODMwZjM1OWFj/LmpwZw",
    name:"Pratik",
    Profession:'BCA 1st',
    age:20,
    id:2,
    change:true
  }
])
// const [data, setdata] = useState([])
// setdata(info)
const handle=(Id)=>{
  let x=info.map((item)=>item.id===Id? {...item,change:!item.change}:item)
  setinfo(x)
}
  return (
  <>
 <div className='flex flex-wrap gap-3 mt-4 justify-center '>
   {info.map((item,idx)=>{
    return (
      <div key={idx} className='flex flex-col  items-center bg-gray-200 py-2'>
        <img className='h-60 w-60' src={item.img} alt="" />
        <h1>{item.name}</h1>
        <h1>{item.Profession}</h1>
        <h1>{item.age}</h1>
        <button onClick={()=>handle(item.id)} className={`bg-blue-500 border-1 active:scale-90 rounded-md font-semibold px-2 h-8 w-35 ${item.change? 'bg-blue':'bg-green-500'}`}>{item.change ? "Add To Friend " : "Friend"}</button>
      </div>
    ) 
   })}
 </div>
  </>
  )
}

export default App