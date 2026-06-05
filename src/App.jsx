import React, { useState } from "react";
import TicketBook  from "./Components/TicketBook";
import ApiCallOne  from "./Components/ApiCallOne";
import "./App.css"
import ApicallTwo from "./Components/ApiCallTwo";
import NetFlix_Home_Page from "./Components/NetFlix_Home_Page";

function App () {

  const[islog,setislog] = useState(true)

  const handlelog = () => {
      setislog(false)
  }


  return (
    <div>
    <NetFlix_Home_Page/>

    </div>
  )

  }

export default App