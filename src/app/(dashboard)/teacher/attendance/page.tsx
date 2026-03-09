"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { QRAttendance } from "@/components/attendance/QRAttendance";

const students = [
  { id: "1", name: "John Doe", status: "present" },
  { id: "2", name: "Jane Smith", status: "present" },
  { id: "3", name: "Sam Wilson", status: "absent" },
  { id: "4", name: "Emily Brown", status: "present" },
];

export default function AttendancePage() {
  const [attendance, setAttendance] = useState(students);

  const toggleStatus = (id: string) => {
    setAttendance(prev => prev.map(s =>
      s.id === id ? { ...s, status: s.status === "present" ? "absent" : "present" } : s
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Daily Attendance</h2>
        <div className="flex gap-2">
          <QRAttendance />
          <Button>Save Attendance</Button>
        </div>
      </div>

      <div className="flex gap-4">
        <Select defaultValue="grade-10a">
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Select Class" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="grade-10a">Grade 10-A</SelectItem>
            <SelectItem value="grade-10b">Grade 10-B</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          Date: {new Date().toLocaleDateString()}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Student List - Grade 10-A</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">Present</TableHead>
                <TableHead>Student Name</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendance.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <Checkbox
                      checked={student.status === "present"}
                      onCheckedChange={() => toggleStatus(student.id)}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>
                    <span className={student.status === "present" ? "text-green-600" : "text-red-600 font-medium"}>
                      {student.status.toUpperCase()}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
