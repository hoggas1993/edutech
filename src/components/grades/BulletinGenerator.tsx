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
import { FileText, Loader2, Download } from "lucide-react";

export function BulletinGenerator() {
  const [generating, setGenerating] = useState(false);
  const [complete, setComplete] = useState(false);

  const startGeneration = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setComplete(true);
    }, 2000);
  };

  return (
    <Dialog onOpenChange={(open) => { if(!open) setComplete(false); }}>
      <DialogTrigger
        render={
          <Button variant="outline">
            <FileText className="mr-2 h-4 w-4" /> Export Bulletins
          </Button>
        }
      />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Bulletin Generation</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center justify-center space-y-4 py-8">
          {!generating && !complete ? (
            <>
              <FileText className="h-16 w-16 text-blue-500" />
              <p className="text-center text-slate-600">
                You are about to generate report cards for all students in Grade 10-A.
              </p>
              <Button onClick={startGeneration}>Start Generation</Button>
            </>
          ) : generating ? (
            <>
              <Loader2 className="h-16 w-16 text-blue-500 animate-spin" />
              <p className="text-center text-slate-600">Generating PDFs... please wait.</p>
            </>
          ) : (
            <>
              <div className="bg-green-50 p-6 rounded-full">
                <Download className="h-12 w-12 text-green-500" />
              </div>
              <p className="text-center text-green-700 font-medium">32 Bulletins generated successfully!</p>
              <Button onClick={() => window.open('/bulletins.pdf', '_blank')}>
                Download ZIP Archive
              </Button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
