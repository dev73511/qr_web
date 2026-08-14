import React, { useState, useEffect, useRef } from 'react';
import Layout from './Layout';
import GalleryImage from "../components/GalleryImage"
import { apiEndPoint } from "../utils/commonFunction";

// 1. Create a dedicated child image component to manage its own isolated loading state


const Gallery = () => {
    const lastImageRef = useRef(null);
    const [data, setData] = useState([]);

    useEffect(() => {
        const eventSource = new EventSource(`${apiEndPoint}/events`);

        eventSource.onmessage = (event) => {
            const parsedData = JSON.parse(event.data);
            setData((prev) => [...prev, parsedData?.data]);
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
        <Layout>
            <section id="gallery-container">
                <div className="image-container">
                    {/* Inject global keyframes directly in layout shell to make spin animation work */}
                    <style>{`
                        @keyframes spin {
                            0% { transform: rotate(0deg); }
                            100% { transform: rotate(360deg); }
                        }
                    `}</style>

                    {data.map((item, index) => (
                        <GalleryImage
                            key={index}
                            src={item}
                            isLast={index === data.length - 1}
                            lastRef={lastImageRef}
                        />
                    ))}
                </div>
            </section>
        </Layout>
    );
}

export default Gallery;
