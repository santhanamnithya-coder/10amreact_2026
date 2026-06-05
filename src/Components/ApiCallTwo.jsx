import React , {useEffect, useState} from 'react';


export default function ApicallTwo(){
    const [data,setdata] = useState([]) /* s"data" stores the  current state value 
                                        "setdata function used to update a state 
                                        useState is a React Hook
                                        [] means initial value is empty array] */

    const [ count,setcount] = useState(0)
    const handlefetch = async() => { /* calling the handlefetch in async mode */
    let data = await fetch ('https://fakestoreapi.com/products/') /* calling the api  */
    let res = await data.json() /* translating the api data to json format */
    /*console.log(res)*/ /* writing the result to console log */
    setdata(res) /* writing the result directly to the UI */
    console.log("Nithya");
    }
[]
    useEffect(() => {
        handlefetch()
        console.log('HEY LUFFY')
    

    return () => {
        console.log('HEY ARUN');
    }
},[count])

const handleadd = () =>{
    setcount(count+1)
}

return ( 
    <div>


        <button onClick = {handleadd}>Add</button>

        <h1>{count}</h1>

        {data.map((da,i) => (

           <div> 
            <div className='h1cls'>

            <img src = {da.image} height ={200} width = {200} />
            <h3>{da.title}</h3>
            <h3>{da.price}</h3>

            </div>
        </div>
        ))}
    </div>
)
}
