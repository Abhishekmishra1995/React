import { createContext, useContext, useState,useEffect } from "react";
import { AuthContext } from "./AuthContext";
import axios from "axios";
import toast from "react-hot-toast";
import { da } from "date-fns/locale";

export const ChatContext = createContext()


export const ChatProvider = ({children})=>{

   const [message, setMessage] = useState([])
   const [users, setUsers] = useState([])
   const [selectedUserId, setSelectedUserID] = useState('')
   const [onleineUser, setOnlineUser] = useState([])
   const [unseenMessage, setUnSeenMessage] = useState([])

   const {socket} = useContext(AuthContext);

   const getAllUser = async()=>{
      console.log(localStorage.getItem('token'));
      
    try{
    await axios.get('http://localhost:5000/api/message/user/getUserForSideBar', {
    headers: {
      token: localStorage.getItem('token'), // ✅ sending token in header
    },
  })
     .then((data)=>{
        console.log(data.data.users);
       
        setUsers(data.data.users)
       
        toast.success(data.data.mess)
     })
     .catch((erro)=>{
     console.log(erro);
     toast.error(erro.mess)
     })
    }
    catch(error){
     console.log(error);
    }
   }

   useEffect(() => {
       console.log("user socket ",);
      if (!socket) return;
      // Listen for messages from server
                  console.log("user socket ",);
        socket.on('getOnlineUser',(userid)=>{
            // setOnlineUser(userid)
            console.log("user id ",userid);
            setOnlineUser(userid)
        })
 
    socket.on("newMessage", (data) => {
      console.log("new mess",data);
       const groupedMessages = groupMessagesByDate(data);
         // setMessage(data)
    });
   
     return () => {
       socket.off("newMessage");
     }
   }, [socket])
   

   const getAllMessage= async(usedID)=>{
      console.log("userid for getAll",usedID);
      await axios.get(`http://localhost:5000/api/message/${usedID}/getAllMessageForSelectedUser`)
      .then((data)=>{
      console.log(data.data.message);
         setMessage(data.data.message)
         console.log("messages for all",message);
      })
      .catch((error)=>{
         console.log(error);
      })
   }


const groupMessagesByDate = (messages) => {
  return messages.reduce((acc, msg) => {
    const date = new Date(msg.createdAt).toDateString(); // "Thu Oct 23 2025"
    if (!acc[date]) acc[date] = [];
    acc[date].push(msg);
    return acc;
  }, {});
};


   const sendMessage = async(data)=>{
      console.log(data);
      
      
      await axios.post(`http://localhost:5000/api/message/sendMessage`,data)
      .then((data)=>{
         console.log(data.data.message);
         console.log("message sent");

            // setMessage((prevUsers) => [...prevUsers, data.data.message])
setMessage((prev) => {
  const safePrev = Array.isArray(prev) ? prev : [prev];
  const newMsg = data?.data?.message;
  return [...safePrev, newMsg];
});

         console.log("message send",message);
         
      })
      .catch((error)=>{
       console.log(error);
      })
   }

   const value = {
    getAllUser,
    users,
    getAllMessage,
    selectedUserId,
    setSelectedUserID,
    socket,
    sendMessage,
    onleineUser,
    message
   }

   return(
      <ChatContext.Provider value={value}>
        {children}
      </ChatContext.Provider>  
    )
}