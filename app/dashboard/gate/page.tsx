"use client"

import { useEffect, useState } from "react"
import { Html5QrcodeScanner } from "html5-qrcode"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function GateDashboard() {
    const [scanResult, setScanResult] = useState<any>(null)
    const [isScanning, setIsScanning] = useState(true)

    useEffect(() => {
        let scanner: Html5QrcodeScanner | null = null

        if (isScanning) {
            scanner = new Html5QrcodeScanner(
                "reader",
                { fps: 10, qrbox: { width: 250, height: 250 } },
            /* verbose= */ false
            )

            scanner.render(onScanSuccess, onScanFailure)
        }

        return () => {
            if (scanner) {
                scanner.clear().catch(error => console.error("Failed to clear scanner", error))
            }
        }
    }, [isScanning])

    async function onScanSuccess(decodedText: string, decodedResult: any) {
        // Handle scan
        setIsScanning(false) // Stop scanning to prevent multiple triggers
        try {
            // decodedText should be the qrToken
            const response = await fetch("/api/gate/scan", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ qrToken: decodedText })
            })

            const data = await response.json()

            if (!response.ok) {
                setScanResult({ success: false, message: data.error || "Scan Failed" })
                toast.error(data.error || "Scan Failed")
            } else {
                setScanResult({
                    success: true,
                    message: data.message,
                    student: data.student,
                    action: data.action
                })
                toast.success(data.message)
            }
        } catch (e) {
            setScanResult({ success: false, message: "Network Error" })
            toast.error("Network Error")
        }
    }

    function onScanFailure(error: any) {
        // console.warn(`Code scan error = ${error}`)
    }

    function resetScanner() {
        setScanResult(null)
        setIsScanning(true)
    }

    return (
        <div className="max-w-md mx-auto space-y-6">
            <h2 className="text-2xl font-bold text-center">Gate Security Scanner</h2>

            {!scanResult && (
                <div id="reader" className="w-full"></div>
            )}

            {scanResult && (
                <Card className={scanResult.success ? (scanResult.action === "CHECK_OUT" ? "bg-green-100 border-green-500" : "bg-blue-100 border-blue-500") : "bg-red-100 border-red-500"}>
                    <CardHeader>
                        <CardTitle className="text-center text-xl">
                            {scanResult.success ? scanResult.message : "ACCESS DENIED"}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                        {scanResult.success && scanResult.student && (
                            <div className="space-y-2">
                                <p className="text-lg font-bold">{scanResult.student.name}</p>
                                <p className="text-gray-600">{scanResult.student.rollNumber}</p>
                                <p className="text-gray-600">{scanResult.student.block} - {scanResult.student.room}</p>
                            </div>
                        )}
                        {!scanResult.success && (
                            <p className="text-red-600 font-medium">{scanResult.message}</p>
                        )}

                        <Button className="mt-6 w-full" onClick={resetScanner}>
                            Scan Next
                        </Button>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
