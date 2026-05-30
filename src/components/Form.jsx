import React, { useEffect, useState } from 'react'
import axios from 'axios'
export const Form = ({editingdata,setMydatas}) => {

    const [myname,setMyname] = useState('');
    const [myage,setMyage] = useState('');
    const [myrole,setMyrole] = useState('');
    const [myemail,setMymyemail] = useState('')

    useEffect(()=>{
        if (editingdata) {
            setMyname(editingdata.myname)
            setMyage(editingdata.myage)
            setMyrole(editingdata.myrole)
            setMymyemail(editingdata.myemail)

        }
        else
            {
            setMyname('')
            setMyage('')
            setMyrole('')
            setMymyemail('')
        }
    },[editingdata])

    function readingfunction(params) {
        axios.get("https://haribackend-todp.onrender.com/reading").then((output)=>{
                setMydatas(output.data)
        })
    }


    async function storingdata (e) {
        e.preventDefault();

        if (editingdata) {
          await axios.put(`https://haribackend-todp.onrender.com/updatingdata/${editingdata._id}`,{myname,myage,myrole,myemail}).then((output)=>{
                alert(output.data)     
                readingfunction()          
            })
        } else {
          await axios.post("https://haribackend-todp.onrender.com/postingdata",{myname,myage,myrole,myemail}).then((output)=>{
                alert(output.data)
                readingfunction()  
            })
        }
        
       
    }
  return (
    <div>
        
        <form onSubmit={storingdata}>
            <input type="text" placeholder='enter your name' value={myname} onChange={(event)=>setMyname(event.target.value)}/>
            <input type="number" placeholder='enter your age' value={myage} onChange={(event)=>setMyage(event.target.value)}/>
            <input type="text" placeholder='enter your role' value={myrole} onChange={(event)=>setMyrole(event.target.value)}/>
            <input type="email" placeholder='enter your role' value={myemail} onChange={(event)=>setMymyemail(event.target.value)} required/>

            <button>Add</button>

        </form>
    </div>
  )
}
