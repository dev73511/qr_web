import { useState, useEffect } from 'react'
import './App.css'

function App() {
 
  const [data, setData] = useState([
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bmF0dXJlfGVufDB8fDB8fHww"
  ])
  // useEffect(() => {
  //   const eventSource = new EventSource("http://localhost:8000/api/events");

  //   eventSource.onmessage = (event) => {
  //     const data = JSON.parse(event.data);
  //     setData((prev) => [...prev, data?.data]);
  //   };

  //   return () => {
  //     eventSource.close();
  //   };
  // }, []);


  return (
    <>
      <section id="">
        <div className="">
          {
            (data && data?.length > 0) ? (
              <>
                {
                  data?.map((item, index) => (
                    <img src={item} className="img" style={{objectFit: 'contain'}} width="100%" height="100%" alt="" />
                  ))
                }
              </>

            ) : null
          }
        </div>
      </section>
    </>
  )
}

export default App
