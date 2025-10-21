import { useContext, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import HomePages from './pages/HomePages'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'
import { Toaster } from 'react-hot-toast'
import { AuthContext } from './context/AuthContext'

function App() {

  const {token} = useContext(AuthContext)
  console.log(token);
  

  return (
    <div  className="bg-blue-50"
  style={{
   // backgroundImage: "url('https://www.shutterstock.com/image-vector/social-media-sketch-vector-seamless-600nw-1660950727.jpg')",
  }}>
    <Toaster/>
      <Routes>
        <Route path='/' element={token === null ? <Navigate to='/login'/> : <HomePages/>}/>
        <Route path='/login' element={token === null ? <LoginPage/> : <Navigate to='/'/>}/>
        <Route path='/profile' element={token === null ? <Navigate to='/login'/> :<ProfilePage/>}/>
      </Routes>
    </div>
  )
}

export default App
