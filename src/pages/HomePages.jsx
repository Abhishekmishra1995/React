
import React, { useState } from 'react'
import Sidebar from '../component/Sidebar'
import ChatContainer from '../component/ChatContainer'
import RightSidebar from '../component/RightSidebar'
import Header from '../component/Header'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


const HomePages = () => {

  const [selectedUser,setSelectedUser] = useState(false)
   const [selectedValue, setSelectedValue] = useState(""); // state to store selection
const [pickupDate, setPickupDate] = useState(null);
  const [returnDate, setReturnDate] = useState(null);

  const today = new Date(); 

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };

  return (
    <div className='border h-screen w-full  sm:px-[15%] sm:py-[5%]'>
       <div className= {`backdrop-blur-xl border-2 rounded-2xl overflow-hidden h-[100%] grid grid-cols-1 relative ${selectedUser ? 'md:grid-cols-[1fr_1.5fr]' : 'md:grid-cols-2'}`}>
        <Sidebar selectedUser={selectedUser} setSelectedUser={setSelectedUser}/>
        <ChatContainer selectedUser={selectedUser} setSelectedUser={setSelectedUser}/>
        {/* <RightSidebar selectedUser={selectedUser} setSelectedUser={setSelectedUser}/> */}
       </div>
    </div>
//     <>
//     <Header/>
//     <p className='text-3xl flex font-semibold items-center justify-center my-5'>Luxury cars on Rent</p>
//     <div className= ' flex align-middle justify-center items-center w-full'>
//       <div className='bg-white shadow-lg rounded-lg flex w-3/5  items-center justify-around p-3'>
//         <div>
//           <select 
//         value={selectedValue}
//         onChange={handleChange}>
//       <option  value="">Select an option</option>
//       <option value="India">India</option>
//       <option value="USA">USA</option>
//       <option value="UK">UK</option>
//     </select>
//           <p className='mt-3'>{selectedValue === '' ? 'Please select your location' : selectedValue}</p>
//         </div>
//          <div className='items-center justify-center'>
//           <p>Pick-up Date</p>
//           <DatePicker
//           selected={pickupDate}
//           onChange={(date) => setPickupDate(date)}
//           minDate={today} // ✅ Disable dates before today
//           className="border-none outline-none rounded-md p-2"
//           placeholderText="Select pick-up date"
//         />
//         </div>
//          <div>
//           <p>Return Date</p>
//            <DatePicker
//           selected={returnDate}
//           onChange={(date) => setReturnDate(date)}
//           minDate={today} // ✅ Disable dates before today
//           className="border-none outline-none rounded-md p-2"
//           placeholderText="Select Return date"
//         />

//         </div>
//          <div onClick={()=>{
//           if (selectedValue != "" & returnDate != null && pickupDate != null){
// alert('hii')
//           }else{
//             alert('please select pickup date / return date / location')
//           }
//          }} className='bg-blue-500  p-2 items-center align-middle justify-center rounded-md cursor-pointer text-white'>
//           <p>Search</p>
//         </div>
//       </div>
//     </div>
//     </>
  )
}

export default HomePages