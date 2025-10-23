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
  const [status, setStatus] = useState("Connecting...");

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

    const login = async(body)=>{
        console.log(body);
         try {
      const res = await axios.post("http://localhost:5000/api/auth/login", body);
      console.log("✅ Success:", res.data);
            console.log("✅ Success:", res.data.token);
            localStorage.removeItem("token")
            localStorage.setItem('token',res.data.token)
             console.log("✅ res.data.data:", res.data.data);
            setAuthUser(res.data.data)
            connectSocket(res.data.data)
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

    const register = async(body)=>{
    console.log(body);
       try {
      const res = await axios.post("http://localhost:5000/api/auth/register", body);
      console.log("✅ Success:", res.data);
            console.log("✅ Success:", res.data.token);
            localStorage.removeItem("token")
            localStorage.setItem('token',res.data.token)
             console.log("✅ res.data.data:", res.data.data);
            setAuthUser(res.data.data)
            connectSocket(res.data.data)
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
     console.log(authUser);
      if (token){
      axios.defaults.headers.common["token"] = token
      }
      connectSocket(authUser)
    }, [authUser])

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
        // if (!userData || socket?.connected){
        //     return
        // }

const socket = io("http://localhost:5000", {
  query: { userId: localStorage.getItem("userid") },
  transports: ["websocket"], // optional: ensure websocket usage
});
        socket.connect()
       

        

   socket.on("connect", () => {
      console.log("✅ Connected to socket server:", socket.id);
     console.log("✅ Connected to socket server:", localStorage.getItem("userid"));

      setStatus("Connected ✅");
      setSocket(socket)
    });
         socket.on("connect_error", (err) => {
      console.error("❌ Connection Error:", err.message);
      setStatus("Connection failed ❌");
    });
    // ⚠️ When socket disconnects
    socket.on("disconnect", (reason) => {
      console.warn("⚠️ Disconnected:", reason);
      setStatus(`Disconnected (${reason})`);
    });
    // ♻️ Trying to reconnect
    socket.io.on("reconnect_attempt", (attempt) => {
      console.log(`🔄 Reconnecting attempt #${attempt}`);
      setStatus(`Reconnecting (${attempt})...`);
    });

    // Generic error handler
    socket.on("error", (err) => {
      console.error("⚠️ Socket Error:", err);
    });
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
