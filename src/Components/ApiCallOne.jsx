import React, { useState } from 'react'

export default function ApiCallOne() {
    const [data,setdata] = useState([])
    const handlefetch = async() => {
        let res = await fetch ('https://fakestoreapi.com/products/')
        let data = await res.json()
        setdata(data)
        console.log(data)
    }


return (
    <div>
        <button onClick={handlefetch}>Call Api</button>

        {data.map((da,i) => (
            <div>

                <div className='guru'>
                <img src={da.image} height={200} width={200} />
                <h1>{da.title}</h1>
                <h4>{da.price}</h4>
                </div>
            </div>

       ))}
       </div>
    )
}
