import axios from 'axios'
import { da } from 'date-fns/locale'
import { useState ,useEffect} from 'react'
import {createContext} from 'react'
import toast from 'react-hot-toast'
import { io } from 'socket.io-client'

export const AuthContext = createContext()

 export const AuthProvider = ({children})=>{

    const [token , setToken] = useState(localStorage.getItem('token'))
    const [authUser,setAuthUser] = useState(null)
    const [onlineUser,setOnlineUser] = useState([{}])
    const [socket,setSocket] = useState(null)

    const checkAuth = async()=>{
        try{
         const {data} = await axios.get('/api/auth/check')
         if (data.success){
            setAuthUser(data.user)
            connectSocket(data.user)
         }
        }
        catch(err){
        toast.error(err.message)
        }
    }

      const register = async(body)=>{
    console.log(body);
       try {
      const res = await axios.post("http://localhost:5000/api/auth/register", body);
      console.log("✅ Success:", res.data);
            console.log("✅ Success:", res.data.token);
            localStorage.setItem('token',res.data.token)
             console.log("✅ res.data.data:", res.data.data);
            setAuthUser(res.data.data)
            setOnlineUser((prevUsers) => [...prevUsers, res.data.data])
            console.log("onlien users",onlineUser);
            localStorage.setItem('userid',res.data.data._id)
            axios.defaults.headers.common["token"] = token
            setToken(res.data.token)


      if (res.status == 200){
     toast.success(res.data.mess)
      }else{
      toast.error(res.data.mess)
      }
    } catch (err) {
      console.error("❌ Error:", err.response ? err.response.data : err.message);
      toast.error(err.response.data.mess)
    }
  }


    useEffect(() => {
     console.log(token);
        
      if (token){
      axios.defaults.headers.common["token"] = token
      }
      checkAuth()
    }, [token])

    const logout =async()=>{
        localStorage.removeItem("token")
        setToken(null)
        setAuthUser(null)
        setOnlineUser([])
        axios.defaults.headers.common["token"] = null
        toast.success("Logout successfully")
        socket.disconnect()
        console.log('logout');
        
    }

    // const updateProfile = async(body)=>{

    //     try{
    //       const {data} = axios.put('')
    //     }
    //     catch(err){
    //         console.log(err.message);
            
    //     }

    // }
    
    const connectSocket =(userData)=>{
        if (!userData || socket?.connected){
            return
        }
        const newSocket = io("http://localhost:500",{
            query:{
                userId:userData._id
            }
        })
        newSocket.connect()
        setSocket(newSocket)

        newSocket.on('getOnlineUsers',(userid)=>{
            setOnlineUser(userid)
        })
    }

    const value = {
        authUser,
        onlineUser,
        socket,
        token,
        register,
        logout
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
 }
export const useAuth = () => useContext(AuthContext);
