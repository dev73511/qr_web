import React, {useState} from "react";

const GalleryImage = ({ src, isLast, lastRef }) => {
    const [imageLoading, setImageLoading] = useState(true);

    return (
        <div
            className="image-page"
            ref={isLast ? lastRef : null}
            style={{ position: "relative", minHeight: "200px", display: "flex", justifyContent: "center", alignItems: "center" }}
        >
            {/* 2. RENDER LOADER: Displayed centered on top of the black card if state is true */}
            {imageLoading && (
                <div style={{
                    position: "absolute",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "10px",
                    zIndex: 2
                }}>
                    {/* CSS Animated Spinning Ring Custom Accent Frame */}
                    <div style={{
                        width: "30px",
                        height: "30px",
                        border: "3px solid #2e303a",
                        borderTop: "3px solid var(--accent, #c084fc)",
                        borderRadius: "50%",
                        animation: "spin 1s linear infinite"
                    }} />
                    <span style={{ fontSize: "0.8rem", color: "var(--text, #9ca3af)" }}>Loading...</span>
                </div>
            )}

            {/* 3. CORE IMAGE ELEMENT */}
            <img
                src={src}
                className="img"
                alt="Scanned item asset"
                loading="lazy"
                /* Native browser event triggers the state change once the network bytes land */
                onLoad={() => setImageLoading(false)}
                onError={() => setImageLoading(false)} // Fail gracefully if url link breaks
                style={{
                    /* Hide image text layouts until fully downloaded to prevent layout flashes */
                    opacity: imageLoading ? 0 : 1,
                    transition: "opacity 0.3s ease-in-out"
                }}
            />
        </div>
    );
};

export default GalleryImage