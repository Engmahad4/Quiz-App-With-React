import React  from "react"
import { Route, Routes } from "react-router-dom"
import User from "./pages/User"
import Question from "./pages/Question"

function App() {

  <Routes>
    <Route path="/" element={<User />} />
    <Route path="/question" element={<Question />} />
  </Routes>
  

  return (
    <>
      <div className="bg-gradient-to-b from-[teal] to-[skyblue] h-screen w-screen">
      
      </div>
     
    </>
  )
}

export default App
