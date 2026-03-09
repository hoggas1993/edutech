"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { QrCode, CheckCircle2 } from "lucide-react";

export function QRAttendance() {
  const [scanned, setScanned] = useState(false);

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="outline">
            <QrCode className="mr-2 h-4 w-4" /> QR Attendance
          </Button>
        }
      />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Scan QR for Attendance</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center justify-center space-y-4 py-8">
          {!scanned ? (
            <>
              <div className="h-64 w-64 bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center rounded-lg">
                <QrCode className="h-32 w-32 text-slate-400" />
              </div>
              <p className="text-sm text-slate-500 text-center">
                Point your camera at the student's ID card QR code.
              </p>
              <Button onClick={() => setScanned(true)}>Simulate Scan</Button>
            </>
          ) : (
            <>
              <div className="h-64 w-64 bg-green-50 border-2 border-green-200 flex flex-col items-center justify-center rounded-lg">
                <CheckCircle2 className="h-24 w-24 text-green-500 mb-4" />
                <span className="text-green-700 font-bold">Attendance Recorded</span>
                <span className="text-green-600 text-sm">John Doe - Grade 10A</span>
              </div>
              <Button variant="outline" onClick={() => setScanned(false)}>Scan Next</Button>
            </>
          )}
        </div>
        <DialogFooter className="sm:justify-start">
          <Button type="button" variant="secondary" className="w-full">
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
