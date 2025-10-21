import React, { useContext, useState } from 'react'
import assets, { userDummyData } from '../assets/assets'
import toast from 'react-hot-toast'
import axios from 'axios'
import { data } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const LoginPage = () => {

  const [isLogin, setIsLogin] = useState(false)
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [bio,setBio] = useState('')
  const {register} = useContext(AuthContext)

  return (
    <div className='h-screen w-full flex items-center justify-center bg-white'>
        <div  className="flex bg-blue-100 items-center justify-center rounded-2xl"
  >
    <div className='block  justify-between items-center w-full rounded-2xl  shadow-2xl p-10 gap-6 md:flex'>
<img className='w-[100px] h-[100px]' src={assets.logo_big}/>
    <div className='border-1 border-black p-3 my-4 flex flex-col gap-3'>
    {
      isLogin ?  <p className='text-sm cursor-pointer text-black'>Login</p>
 :    <p className='text-sm cursor-pointer text-black'>Sign Up</p>
    }
    {
      isLogin ? null : <input value={name} onChange={(e)=>{
        console.log(e);
        
        setName(e.target.value)
      }} type='text' placeholder='Enter your Name' className='outline-none border-none bg-white p-2 rounded-lg text-black' required/>
    }
    <input type='text' value={email} onChange={(e)=>{
        console.log(e);
        setEmail(e.target.value)
      }} placeholder='Enter your email' className='outline-none border-none bg-white p-2 rounded-lg text-black'/>
    <input type='text' value={password} onChange={(e)=>{
        console.log(e);
        setPassword(e.target.value)
      }} placeholder='Enter your password' className='outline-none border-none bg-white p-2 rounded-lg text-black'/>
    {
      isLogin ? null :  <input type='text' value={bio} onChange={(e)=>{
        console.log(e);
        setBio(e.target.value)
      }} maxLength={4} placeholder='Enter your bio' className='outline-none border-none bg-white p-2 rounded-lg text-black'/>
    }
       {
        isLogin ? <p onClick={()=>{
        setIsLogin(false)
       }} className='text-sm cursor-pointer text-black'>Don't have an account? Register</p> : <p onClick={()=>{
        setIsLogin(true)
       }} className='text-sm cursor-pointer text-black'>Already have an account? Login</p>
       }
    <div onClick={()=>{
     if (name === ""){
     toast.error('Please enter your name')
     }
     else if (email === ""){
     toast.error('Please enter your email')
     }
     else if (password === ""){
     toast.error('Please enter your password')
     }else if (bio === ""){
     toast.error('Please enter your bio')
     }else{
      const body = {fullName:name,email,password,bio}
      register(body)
     }
    }} className=' bg-amber-700  justify-center items-center flex rounded-md h-10 cursor-pointer'>
      {
        isLogin ? <p className='text-sm  text-white '>Login</p> : <p className='text-sm cursor-pointer text-white  flex'>Register</p>
      }
    
    </div>
    </div>
    </div>
     </div>
    </div>
  )
}

export default LoginPage