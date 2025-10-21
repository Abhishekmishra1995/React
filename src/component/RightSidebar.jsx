import React from 'react'
import assets from '../assets/assets'


const RightSidebar = ({selectedUser,setSelectedUser}) => {
  return selectedUser ?(
    <div>
        <div className='flex flex-col justify-center bg-amber-950 items-center'>
            <img className='w-[30px] h-[30px]  rounded-full' src={selectedUser.profilePic || assets.avatar_icon}/>
                        <div className='w-full flex flex-col items-center'>
                        <p className='text-sm cursor-pointer text-amber-50 pl-3'>{selectedUser.fullName}</p>
                        <p className='text-sm cursor-pointer text-green-600 pl-3'>Online</p>
                        <div className='bg-black h-0.5 '></div>
                        </div>
                       <p className='text-sm cursor-pointer text-amber-50 px-9 items-center flex justify-center'>{selectedUser.bio}</p>

        </div>
    </div>
  ) : (<></>)
}

export default RightSidebar