import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { checkIsMobileDevice } from "../utils/deviceDetector";
import { apiEndPoint } from "../utils/commonFunction";

import Layout from "./Layout";
import JsQrScanner from "../components/JsQrScanner"
import Gallery from "./Gallery";


export default function Home() {

    const isMobile = checkIsMobileDevice();
    const [scanResult, setScanResult] = useState(null);
    const [startScanning, setStartScanning] = useState(false);

    const sendAPICall = async () => {
        try {
            const res = await axios.post(`${apiEndPoint}/send`, {
                data: scanResult
            });

            if (res?.success) {
                setScanResult(null)
            }
        } catch (error) {
            console.log(error)
        }
    }


    useEffect(() => {
        if (scanResult) {
            sendAPICall()
        }
    }, [scanResult])

    return (
        <>
            {
                (isMobile) ? (
                    <Layout>
                        <JsQrScanner
                            scanResult={scanResult}
                            setScanResult={setScanResult}
                            startScanning={startScanning}
                            setStartScanning={setStartScanning}
                        />
                    </Layout>
                ) : (
                   <Gallery />
                )
            }
        </>
    );
}
