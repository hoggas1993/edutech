import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { School, Users, Activity, DollarSign } from "lucide-react";

export default function SuperAdminPage() {
  const stats = [
    { title: "Total Schools", value: "24", icon: School, color: "text-blue-600" },
    { title: "Total Students", value: "12,450", icon: Users, color: "text-green-600" },
    { title: "Active Users", value: "850", icon: Activity, color: "text-purple-600" },
    { title: "Global Revenue", value: "$45,200", icon: DollarSign, color: "text-orange-600" },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Super Admin Dashboard</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">+2.5% from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>
      {/* More global charts and tables would go here */}
    </div>
  );
}
