import { Card } from "@/components/ui/card";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const AnalyticsChart = () => {
  const enrollmentData = [
    { month: "Jan", students: 11200 },
    { month: "Feb", students: 11450 },
    { month: "Mar", students: 11800 },
    { month: "Apr", students: 12100 },
    { month: "May", students: 12300 },
    { month: "Jun", students: 12458 },
  ];

  const departmentData = [
    { department: "Engineering", students: 3500 },
    { department: "Business", students: 2800 },
    { department: "Science", students: 2200 },
    { department: "Arts", students: 1800 },
    { department: "Medicine", students: 2158 },
  ];

  const performanceData = [
    { name: "Excellent", value: 35, color: "hsl(var(--primary))" },
    { name: "Good", value: 40, color: "hsl(var(--secondary))" },
    { name: "Average", value: 20, color: "hsl(var(--accent))" },
    { name: "Below Average", value: 5, color: "hsl(var(--muted-foreground))" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Enrollment Trend */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Student Enrollment Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={enrollmentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px"
              }}
            />
            <Line 
              type="monotone" 
              dataKey="students" 
              stroke="hsl(var(--primary))" 
              strokeWidth={2}
              dot={{ fill: "hsl(var(--primary))" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Department Distribution */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Students by Department</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={departmentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="department" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px"
              }}
            />
            <Bar dataKey="students" fill="hsl(var(--secondary))" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Performance Distribution */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Academic Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={performanceData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {performanceData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px"
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </Card>

      {/* Key Metrics */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Key Performance Indicators</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-muted-foreground">Graduation Rate</span>
            <span className="font-semibold text-green-600">92.5%</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-muted-foreground">Student Satisfaction</span>
            <span className="font-semibold text-green-600">4.6/5.0</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-muted-foreground">Faculty-Student Ratio</span>
            <span className="font-semibold">1:15</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-muted-foreground">Research Output</span>
            <span className="font-semibold text-green-600">+24%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Employment Rate</span>
            <span className="font-semibold text-green-600">88.3%</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AnalyticsChart;