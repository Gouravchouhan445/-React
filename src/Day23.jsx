// import React, { useRef } from 'react'

// function Day23() {
//     const ref=useRef(0)
     
//     const handleClick=()=>{
//         ref.current=ref.current+1
//         alert("button clicked " + ref.current + " times")
//     }

//   return (
//     <button onClick={handleClick} className='text-5xl'>click me</button>
//   )
// }

// export default Day23


import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'

const Day23 = () => {
  return (
    <BrowserRouter>
    <div>
        <Link to='/'>Home</Link>
        <Link to='/about'>About   </Link>
        <Link to='/contact'>Contact   </Link>
        <Routes>
            <Route path='/' element={<Home/>}>Home</Route>
            <Route path='/about' element={<About/>}>About</Route>
            <Route path='/contact' element={<Contact/>}>Contact</Route>
        </Routes>
    </div>
    </BrowserRouter>
  )
}

export default Day23

































































