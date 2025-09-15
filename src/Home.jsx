import React from 'react'


const Home = () => {
  return (
    <div className='font-bold text-6xl text-red-500'>
        <Link to='/about'>About   </Link>
        <Link to='/contact'>Contact   </Link>
        This is my Home Page</div>
  )
}

export default Home