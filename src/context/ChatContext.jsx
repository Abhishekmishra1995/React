import { createContext, useContext, useState } from "react";
import { AuthContext } from "./AuthContext";
import axios from "axios";
import toast from "react-hot-toast";
import { da } from "date-fns/locale";

export const ChatContext = createContext()


export const ChatProvider = ({children})=>{

   const [message, setMessage] = useState([])
   const [users, setUsers] = useState([])
   const [selectedUserId, setSelectedUserID] = useState('')
   const [selectUser, setSelectUser] = useState([])
   const [unseenMessage, setUnSeenMessage] = useState([])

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

   const getAllMessage= async(usedID)=>{
      console.log("userid for getAll",usedID);
      await axios.get(`http://localhost:5000/api/message/${usedID}getAllMessageForSelectedUser`)
      .then((data)=>{
      console.log(data.data);
      })
      .catch((error)=>{
         console.log(error);
      })
   }

   const sendMessage = async(data)=>{
      
      await axios.post(`http://localhost:5000/api/message/user/sendMessage`,data)
      .then((data)=>{
         console.log(data.data);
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
   }

   return(
      <ChatContext.Provider value={value}>
        {children}
      </ChatContext.Provider>  
    )
}