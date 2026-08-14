import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {

  const lastImageRef = useRef(null);

  const [data, setData] = useState([])
  useEffect(() => {
    const eventSource = new EventSource("http://localhost:8000/api/events");

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setData((prev) => [...prev, data?.data]);
    };

    return () => {
      eventSource.close();
    };
  }, []);

  useEffect(() => {
    lastImageRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [data.length]);


  return (
    <>
      <section id="">
        <div className="image-container">
          {data.map((item, index) => (
            <div className="image-page" key={index} ref={index === data.length - 1 ? lastImageRef : null}>
              <img src={item} className="img" alt="" loading='lazy' />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default App
