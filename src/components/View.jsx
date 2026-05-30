import React, { useEffect, useState } from 'react'
import { Form } from './Form'
import axios from 'axios'

export const View = () => {

    const [mydatas,setMydatas] = useState([]);
    const [editingdata,setEditingdata] = useState(null);
    console.log(mydatas);
    
    useEffect(()=>{
        axios.get("https://haribackend-todp.onrender.com/reading").then((output)=>{
            setMydatas(output.data)
        })
    },[])

    function readingfunction(params) {
        axios.get("https://haribackend-todp.onrender.com/reading").then((output)=>{
                setMydatas(output.data)
        })
    }

    const deletingfunction = (params) =>{
        axios.delete(`https://haribackend-todp.onrender.com/deletingdata/${params._id}`).then((output)=>{
            alert(output.data)
            readingfunction()
            
        })
    }
    


   
  return (
    <div>
        <Form editingdata={editingdata} setMydatas={setMydatas}></Form>

        {
            mydatas.map((data,index)=>
            <div key={index}>
                <h3>{data.myname}</h3>
                <p>{data.myage}</p>
                <p>{data.myrole}</p>
                <p>{data.myemail}</p>

                <button onClick={()=>setEditingdata(data)}>Edit</button>
                <button onClick={()=>deletingfunction(data)}>Delete</button>
            </div>
            )
        }
    </div>
  )
}
