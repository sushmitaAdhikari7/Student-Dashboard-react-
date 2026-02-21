import React,{ useState, useEffect } from 'react'

const UseEffect = () => {
    
  
  
  const [room, setRoom] = useState('general');
    const [message, setMessage] = useState('');

// Run ONCE (On Mount)

  // useEffect(() => {
  //   console.log("✅ Connected to Server.");
  //   }, []); // <--- Empty Array


// Run on CHANGE (On Update)

    useEffect(() => {
    console.log(`🔄 Switched to room: ${room}`);
    }, [room]); // <--- Depends on 'room'


// Run EVERY Render (No Array)

    // useEffect(() => {
    // console.log("🎨 The component just re-painted!");
    // }); // <--- NO Array

    
// Cleanup Function (On Unmount / Before Update)

  //   useEffect(() => {
  // // 1. The Setup (Runs when entering the room)
  //   console.log(`🔌 Connecting to ${room}...`);

  //   // 2. The Cleanup (Runs when LEAVING the room)
  //   return () => {
  //       console.log(`❌ Disconnected from ${room}`);
  //   };

  //   }, [room]);

  return (
    <div>
      
 <h1>Current Room: {room}</h1>
      <button onClick={() => setRoom('general')}>General</button>
      <button onClick={() => setRoom('sports')}>Sports</button>
      
      <input 
        value={message} 
        onChange={(e) => setMessage(e.target.value)} 
        placeholder="Type message..." 
      /> 
    </div>
  )
}

export default UseEffect







