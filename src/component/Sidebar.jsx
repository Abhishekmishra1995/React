import React, { useContext, useState,useEffect } from 'react'
import assets, { userDummyData } from '../assets/assets'
import { AuthContext } from '../context/AuthContext'
import { ChatContext } from '../context/ChatContext'
const Sidebar = ({selectedUser,setSelectedUser}) => {

    const {logout,onlineUser} = useContext(AuthContext)
    const {getAllUser,users,selectedUserId,
    setSelectedUserID} = useContext(ChatContext)

    useEffect(() => {
      getAllUser()
      console.log("online users",onlineUser);
    }, [onlineUser])
    


    return (
        <div className={`bg-black h-full  overflow-y-scroll ${selectedUser ? 'max-md:hidden' : ''}`}>
<div className='bg-black rounded-r-sm gap-3 px-3'>
            <div className='flex justify-between items-center'>
                <img src={assets.logo} className='max-w-40 ' />
                <div className='relative py-2 group'>
                    <img src={assets.menu_icon} className='max-h-7 cursor-pointer' />
                    <div className='absolute bg-amber-400 border-1  w-32 right-0  top-7 hidden group-hover:block'>
                        <p className='text-sm cursor-pointer'>Edit Profile</p>
                        <hr />
                        <p onClick={()=>{
                            logout()
                        }} className='text-sm cursor-pointer'>Logout</p>
                    </div>
                </div>
            </div>
            <div className='bg-blue-300 rounded-full flex items-center gap-2 my-2 py-1 px-3'>
                <img src={assets.search_icon} className='w-5 h-5' />
                <input className='w-full outline-none rounded-sm px-3 mr-2' type="text" placeholder='Search user' />
            </div>
            <div >
            {
                users.map((index,data)=>(
                    <div onClick={()=>{
                        setSelectedUser(index)
                        console.log("selected user id is",index._id);
                        setSelectedUserID(index._id)
                        console.log("userid is ",selectedUserId);
                        
                    }} key={data} className= {`gap-2 p-2 ${selectedUser?._id === index._id ? 'bg-amber-500' : ''}`}>
                        <div className='flex'>
                        <img className='w-[30px] h-[30px] rounded-full' src={index.profilePic || assets.avatar_icon}/>
                        <div>
                        <p className='text-sm cursor-pointer text-amber-50 pl-3'>{index.fullName}</p>
                        {
                            onlineUser.includes(index.email) ? <p className='text-sm cursor-pointer text-green-600 pl-3'>Online</p> : <p className='text-sm cursor-pointer text-amber-100 pl-3'>Offline</p>
                        }
                        </div>
                        </div>
                    </div>
                ))
            }

            </div>
        </div>
        </div>
        
    )
}

export default Sidebar