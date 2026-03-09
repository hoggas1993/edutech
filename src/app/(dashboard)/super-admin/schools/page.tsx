import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";

const schools = [
  { id: "1", name: "International Excellence School", students: 1200, status: "Active", location: "Paris" },
  { id: "2", name: "Saint-Joseph Academy", students: 850, status: "Active", location: "Lyon" },
  { id: "3", name: "Future Leaders High", students: 450, status: "Pending", location: "Marseille" },
];

export default function SchoolsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">School Management</h2>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add New School
        </Button>
      </div>

      <div className="rounded-md border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>School Name</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Students</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {schools.map((school) => (
              <TableRow key={school.id}>
                <TableCell className="font-medium">{school.name}</TableCell>
                <TableCell>{school.location}</TableCell>
                <TableCell>{school.students}</TableCell>
                <TableCell>
                  <Badge variant={school.status === "Active" ? "default" : "secondary"}>
                    {school.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">Edit</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
