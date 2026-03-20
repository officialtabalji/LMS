"use client"

import { QRCodeSVG } from "qrcode.react"

export function QRCodeDisplay({ token }: { token: string }) {
    return (
        <div className="flex flex-col items-center gap-2">
            <QRCodeSVG value={token} size={150} />
            <p className="text-xs text-muted-foreground break-all max-w-[200px] text-center">{token}</p>
        </div>
    )
}
