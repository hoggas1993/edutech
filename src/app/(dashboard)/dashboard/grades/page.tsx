import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { GradeForm } from "@/components/grades/GradeForm";
import { BulletinGenerator } from "@/components/grades/BulletinGenerator";

const grades = [
  { id: "1", subject: "Mathematics", student: "John Doe", score: 85, grade: "A" },
  { id: "2", subject: "Physics", student: "John Doe", score: 78, grade: "B" },
  { id: "3", subject: "History", student: "John Doe", score: 92, grade: "A" },
];

export default function GradesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Academic Grades</h2>
        <div className="flex gap-2">
          <BulletinGenerator />
          <Dialog>
            <DialogTrigger
              render={
                <Button>
                  <Plus className="mr-2 h-4 w-4" /> Enter Grades
                </Button>
              }
            />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Enter Grade</DialogTitle>
              </DialogHeader>
              <GradeForm />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Exam Results - Midterm 2024</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {grades.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.student}</TableCell>
                  <TableCell>{item.subject}</TableCell>
                  <TableCell>{item.score}/100</TableCell>
                  <TableCell>
                    <span className="font-bold">{item.grade}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">Edit</Button>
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
