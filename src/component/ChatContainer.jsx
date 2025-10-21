import React, { useContext, useState,useEffect,useRef } from 'react'
import assets from '../assets/assets'
import { ChatContext } from '../context/ChatContext'
import axios from 'axios'
import { da } from 'date-fns/locale'

const ChatContainer = ({selectedUser,setSelectedUser}) => {
const {userID,selectedUserId,setSelectedUserID} = useContext(ChatContext)
const [message,setMessage] = useState("")
const [messAll,setMessAll] = useState([])
  const scrollRef = useRef(null);



const handleSendMessage =()=>{
  const data = {receiverID:selectedUserId,text:message}
  sendMessage(data)
  setMessage('')
}

useEffect(() => {
  getAllMessage(selectedUserId)                    
}, [selectedUserId])

  const getAllMessage= async(usedID)=>{
      console.log("userid for getAll",usedID);
      await axios.get(`http://localhost:5000/api/message/${usedID}/getAllMessageForSelectedUser`)
      .then((data)=>{
      setMessAll(data.data.message)
      console.log("current user id is ",localStorage.getItem('userid'));
      if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight + 40;
    }
      
      })
      .catch((error)=>{
         console.log(error);
      })
   }

      const sendMessage = async(data)=>{
      console.log(data);
      
      await axios.post(`http://localhost:5000/api/message/sendMessage`,data)
      .then((data)=>{
         console.log(data.data);
         getAllMessage(selectedUserId)
      })
      .catch((error)=>{
       console.log(error);
      })
   }

const formatMessageTime = (timestamp) => {
  const date = new Date(timestamp);
  const now = new Date();

  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const isYesterday =
    date.getDate() === now.getDate() - 1 &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const time = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  if (isToday) return `Today, ${time}`;
  if (isYesterday) return `Yesterday, ${time}`;
  return date.toLocaleDateString() + ", " + time;
};

return selectedUser ?(
    <div className='bg-amber-800 relative'>
      <div>
       <div className='flex p-3'>
                        <img className='w-[30px] h-[30px] rounded-full' src={selectedUser.profilePic || assets.avatar_icon}/>
                        <div className='w-full'>
                        <p className='text-sm cursor-pointer text-amber-50 pl-3'>{selectedUser.fullName}</p>
                        <p className='text-sm cursor-pointer text-green-600 pl-3'>Online</p>
                        <div className='bg-black h-0.5 '></div>
                        </div>
                        </div> 
      </div>
      <div ref={scrollRef} className='h-[450px] overflow-y-auto'>
      {
        messAll.map((data,index)=>(
          <div key={data._id} className='flex justify-end mr-4'>

          {
            data.senderID === localStorage.getItem('userid') ? 
            
             <div key={data._id} className=' bg-white px-3 mt-2 py-2 rounded-2xl shadow-sm text-right rounded-br-none'>
            <p className=''>{data.text}</p>
            <small className="text-gray-500 text-xs text-right">{formatMessageTime(data.createdAt)}</small>
            </div>
             : 
             <>
             <p className='text-left'>{data.text}</p>
             <small className="text-gray-500 text-xs">{formatMessageTime(data.createdAt)}</small>
             </>
             
          }
          </div>
        ))
      }
      </div>
       <div className='flex absolute bottom-1 left-6 right-6 rounded-2xl'>
        <input value={message} onChange={(e)=>{
         setMessage(e.target.value)
        }}  placeholder='Enter your message' className='outline-none border-none bg-white flex rounded-2xl p-2 w-full mr-2'/>
        <img onClick={()=>{
          console.log('hii');
          
          handleSendMessage()
        }} src={assets.send_button}/>
       </div>
    </div>
  ) : (
    <div className='items-center justify-center flex flex-col bg-amber-950 text-white'>
      <img className='w-[100px] mb-3 ' src={assets.logo_big}/>
     <p>Chat anytime,anywhere</p>
    </div>
  )
}

export default ChatContainer