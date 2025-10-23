import React, { useContext, useState,useEffect,useRef } from 'react'
import assets from '../assets/assets'
import { ChatContext } from '../context/ChatContext'
import axios from 'axios'
import { da } from 'date-fns/locale'

const ChatContainer = ({selectedUser,setSelectedUser}) => {
const {userID,selectedUserId,setSelectedUserID,socket,getAllMessage,sendMessage,onleineUser,message} = useContext(ChatContext)
const [inputMess,setInputMess] = useState("")
const [messAll,setMessAll] = useState([])
  const scrollRef = useRef(null);

  useEffect(() => {
    getAllMessage(selectedUserId)
    console.log(message);
  }, [selectedUserId])
  
//   const groupMessagesByDate = (messages) => {
//   return messages.reduce((acc, msg) => {
//     const date = new Date(msg.createdAt).toDateString(); // "Thu Oct 23 2025"
//     if (!acc[date]) acc[date] = [];
//     acc[date].push(msg);
//     return acc;
//   }, {});
// };

//   const groupedMessages = groupMessagesByDate(message);



const handleSendMessage =()=>{
  const data = {receiverID:selectedUserId,text:inputMess}
   if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight + 40;
    }
  sendMessage(data)
  setInputMess('')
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
                        {
                         onleineUser.includes(selectedUser._id) ? <p className='text-sm cursor-pointer text-green-600 pl-3'>Online</p> : <p className='text-sm cursor-pointer text-amber-100 pl-3'>Offline</p>
                        }
                        <div className='bg-black h-0.5 '></div>
                        </div>
                        </div> 
      </div>
      <div ref={scrollRef} className='p-4 h-[300px]  overflow-y-auto'>
      {

       Object.keys(message).map((date) => (
      <div key={date} className="date-group mb-4 h-[100px]">
        <p className="text-center text-gray-500 font-bold mb-2">{date}</p>
      {

           

        (Array.isArray(message[date]) ? message[date] : [message[date]]).map((data,index)=>(
          <div key={data._id} className={`flex ${data.senderID === localStorage.getItem('userid') ? 'justify-end mr-4' :'justify-start ml-4'}   `}>

          {
            data.senderID === localStorage.getItem('userid') ? 
            
             <div key={data._id} className=' bg-white px-3 mt-2 py-2 rounded-2xl shadow-sm text-right rounded-br-none'>
            <p className=''>{data.text}</p>
            <small className="text-gray-500 text-xs text-right">{formatMessageTime(data.createdAt)}</small>
            </div>
             : 
                          <div key={data._id} className=' bg-blue-900 px-3 mt-2 py-2 rounded-2xl shadow-sm text-left rounded-bl-none'>

             <p className='text-left text-white'>{data.text}</p>
             <small className="text-amber-50 text-xs">{formatMessageTime(data.createdAt)}</small>
             </div>
             
          }
          </div>
        ))
      }
      </div>
       ))
      }
      </div>
       <div className='flex absolute bottom-1 left-6 right-6 rounded-2xl'>
        <input value={inputMess} onChange={(e)=>{
         setInputMess(e.target.value)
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