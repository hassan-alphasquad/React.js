import React from "react"
import { useEffect } from "react"


import Page1 from "../components/Page1"
import Cards from "../components/cards"
const Home = () => {


  // useEffect(() => {
  // alert("Welcome to Home Page")

  // }, [])
  

  return (    
    <div>
  
  <Page1/>
  <Cards/>

</div>
  )
}

export default Home