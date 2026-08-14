import React, { useEffect, useMemo, useRef, useState } from "react";
import jsQR from "jsqr";

export default function JsQrScanner({ scanResult, setScanResult, startScanning, setStartScanning }) {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [permissionDenied, setPermissionDenied] = useState(false);

    const handleStartScan = () => {
        setScanResult(null);
        setPermissionDenied(false);
        setStartScanning(true);
    };

    const handleStopScan = () => {
        setScanResult(null);
        setStartScanning(false);
    };


    const handleDisableStartScan = useMemo(() => {
        return permissionDenied
    }, [permissionDenied])

    const handleDisableStopScan = useMemo(() => {
        if(permissionDenied == true || startScanning == false) {
            return true
        } else { 
            return false
        }
    }, [permissionDenied, startScanning])

    useEffect(() => {
        if (!startScanning) return;

        let animationFrameId;
        let streamInstance;

        navigator.mediaDevices
            .getUserMedia({ video: { facingMode: "environment" } })
            .then((stream) => {
                streamInstance = stream;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.setAttribute("playsinline", true);
                    videoRef.current.play();
                    animationFrameId = requestAnimationFrame(tick);
                }
            })
            .catch((err) => {
                console.error("Camera access denied:", err);
                setStartScanning(false);
                setPermissionDenied(true);
            });

        function tick() {
            if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
                const canvas = canvasRef.current;
                const video = videoRef.current;
                const ctx = canvas.getContext("2d");

                canvas.height = video.videoHeight;
                canvas.width = video.videoWidth;
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const code = jsQR(imageData.data, imageData.width, imageData.height, {
                    inversionAttempts: "dontInvert",
                });

                if (code) {
                    setScanResult(code.data);
                    setStartScanning(false);
                    if (streamInstance) {
                        streamInstance.getTracks().forEach((track) => track.stop());
                    }
                    return;
                }
            }
            animationFrameId = requestAnimationFrame(tick);
        }

        return () => {
            cancelAnimationFrame(animationFrameId);
            if (streamInstance) {
                streamInstance.getTracks().forEach((track) => track.stop());
            }
        };
    }, [startScanning]);


    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            minHeight: "100dvh",
            textAlign: "center",
            padding: 0,
            margin: 0,
            backgroundColor: "#fff"
        }}>
            {/* Top Section: Fixed Camera Container (STRIPPED ALL CONDITIONAL STRUCTURAL SHIFTS) */}
            <div style={{
                width: "100%",
                aspectRatio: "16 / 16",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                position: "relative",
                padding: 0,
                margin: 0,
                zIndex: 1,
                overflow: "hidden" // Prevents un-rendered stream fragments from shifting outer containers
            }}>
                {startScanning ? (
                    /* Absolute positioning blocks this layout node from pushing other layout elements */
                    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
                        <video ref={videoRef} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        <canvas ref={canvasRef} style={{ display: "none" }} />
                    </div>
                ) : permissionDenied ? (
                    <div style={{ maxWidth: "300px", padding: "1rem", border: "1px solid #ffcccc", borderRadius: "8px", background: "#fff5f5" }}>
                        <p style={{ color: "#cc0000", fontWeight: "bold", margin: "0 0 0.5rem 0" }}>Camera Blocked</p>
                        <p style={{ color: "#555", fontSize: "0.9rem", margin: 0 }}>
                            To scan, please tap the **site settings/lock icon** in your browser's URL address bar above, change camera permissions to **"Allow"**, and refresh the page.
                        </p>
                    </div>
                ) : (
                    /* Pure string line node sitting in the exact calculated grid space center */
                    <p style={{ color: "#666", margin: 0, position: "relative", zIndex: 3 }}>
                        Tap "Start Scan" below to activate camera
                    </p>
                )}
            </div>

            {/* Bottom Section: Overlapping Result Tray (LOCKED DIMENSIONS) */}
            <div style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: 20,
                background: "#f4f4f4",
                borderTopLeftRadius: "35px",
                borderTopRightRadius: "35px",
                padding: "0 1.5rem 10rem 1.5rem",
                boxShadow: "0 -8px 20px rgba(0, 0, 0, 0.1)",
                marginTop: "-30px",
                position: "relative",
                zIndex: 2
            }}>
                {/* Visual Grab Handle Accent Bar */}
                <div>
                    <p style={{ color: "green", fontWeight: "bold", margin: 0, paddingTop: "1.5rem" }}>Result Found:</p>
                    {scanResult && (
                        <div style={{ marginTop: "1rem" }}>
                            <a href={scanResult} target="_blank" rel="noreferrer" style={{ wordBreak: "break-all", color: "#0066cc" }}>
                                {scanResult}
                            </a>
                        </div>
                    )}
                </div>

                <div style={{ display: "flex", flexDirection: "row", width: "100%", maxWidth: "400px", padding: 0 }}>
                    <button 
                        onClick={handleStartScan}
                        disabled={handleDisableStartScan}
                        style={{ 
                            width: "50%", 
                            padding: "12px 20px", 
                            marginRight: "0.5rem", 
                            borderRadius: "8px", 
                            border: "1px solid #ccc", 
                            cursor: "pointer", 
                            background: "#fff", 
                            color: (handleDisableStartScan == false) ? "#16171d" : "#9ca3af", 
                            fontWeight: "bold" 
                        }}>
                        Start Scan
                    </button>
                    <button 
                        onClick={handleStopScan} 
                        disabled={handleDisableStopScan} 
                        style={{ 
                            width: "50%", 
                            padding: "12px 20px", 
                            borderRadius: "8px", 
                            border: "1px solid #ccc", 
                            cursor: "pointer", 
                            background: "#fff", 
                            color: (handleDisableStopScan) ? "#9ca3af" : "#16171d", 
                            fontWeight: "bold", 
                            pointerEvents: handleDisableStopScan ? "none" : "", 
                        }}>
                        Stop Scan
                    </button>
                </div>
            </div>
        </div>
    );
}
