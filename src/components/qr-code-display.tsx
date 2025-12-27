"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Download, Printer, Loader2 } from "lucide-react";

interface QRCodeDisplayProps {
  audioUrl: string;
  projectName: string;
}

export function QRCodeDisplay({ audioUrl, projectName }: QRCodeDisplayProps) {
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function generateQRCode() {
      try {
        const response = await fetch("/api/qrcode", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: audioUrl }),
        });

        if (response.ok) {
          const data = await response.json();
          setQrCode(data.qrCode);
        }
      } catch (error) {
        console.error("Error generating QR code:", error);
      } finally {
        setIsLoading(false);
      }
    }

    generateQRCode();
  }, [audioUrl]);

  const handleDownload = () => {
    if (!qrCode) return;

    const link = document.createElement("a");
    link.download = `${projectName.replace(/\s+/g, "-")}-qrcode.png`;
    link.href = qrCode;
    link.click();
  };

  const handlePrint = () => {
    if (!qrCode) return;

    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Print QR Code - ${projectName}</title>
            <style>
              body {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                min-height: 100vh;
                margin: 0;
                font-family: system-ui, sans-serif;
              }
              .container {
                text-align: center;
                padding: 40px;
              }
              h1 {
                margin-bottom: 20px;
                font-size: 24px;
              }
              img {
                max-width: 300px;
                margin-bottom: 20px;
              }
              p {
                color: #666;
                font-size: 14px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>${projectName}</h1>
              <img src="${qrCode}" alt="QR Code" />
              <p>Scan to listen to the story</p>
            </div>
            <script>
              window.onload = function() {
                window.print();
                window.onafterprint = function() {
                  window.close();
                };
              };
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!qrCode) {
    return (
      <div className="text-center p-8 text-muted-foreground">
        Failed to generate QR code
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 p-6 border rounded-lg bg-card" ref={printRef}>
      <h3 className="font-semibold">Your Story QR Code</h3>
      
      <div className="bg-white p-4 rounded-lg">
        <img src={qrCode} alt="QR Code" className="w-48 h-48" />
      </div>
      
      <p className="text-sm text-muted-foreground text-center">
        Scan this code to listen to the story
      </p>

      <div className="flex gap-2">
        <Button onClick={handleDownload} variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Download
        </Button>
        <Button onClick={handlePrint} variant="outline" size="sm">
          <Printer className="h-4 w-4 mr-2" />
          Print
        </Button>
      </div>
    </div>
  );
}
