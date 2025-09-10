import { FileText, Download, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const ReportTemplates = () => {
  const templates = [
    {
      name: "Academic Performance Report",
      description: "Comprehensive analysis of student achievements, grades, and academic programs",
      lastUpdated: "2 days ago",
      downloads: "1,234",
      color: "from-blue-500 to-blue-600",
    },
    {
      name: "Financial Statement",
      description: "Detailed financial overview including budget, expenses, and revenue streams",
      lastUpdated: "1 week ago",
      downloads: "856",
      color: "from-green-500 to-green-600",
    },
    {
      name: "Research & Publications",
      description: "Summary of research activities, publications, and scholarly achievements",
      lastUpdated: "3 days ago",
      downloads: "642",
      color: "from-purple-500 to-purple-600",
    },
    {
      name: "Student Activities Report",
      description: "Overview of extracurricular activities, events, and student organizations",
      lastUpdated: "5 days ago",
      downloads: "423",
      color: "from-orange-500 to-orange-600",
    },
    {
      name: "Infrastructure Development",
      description: "Updates on campus facilities, construction projects, and improvements",
      lastUpdated: "1 week ago",
      downloads: "312",
      color: "from-red-500 to-red-600",
    },
    {
      name: "Alumni Engagement",
      description: "Alumni network activities, contributions, and success stories",
      lastUpdated: "4 days ago",
      downloads: "289",
      color: "from-teal-500 to-teal-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {templates.map((template, index) => (
        <div
          key={index}
          className="bg-card rounded-xl border shadow-sm hover:shadow-md transition-all group"
        >
          {/* Header with Gradient */}
          <div className={`h-2 rounded-t-xl bg-gradient-to-r ${template.color}`}></div>
          
          <div className="p-6">
            {/* Template Info */}
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {template.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                {template.description}
              </p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>Updated {template.lastUpdated}</span>
                <span>•</span>
                <span>{template.downloads} downloads</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                <Eye className="w-4 h-4 mr-1" />
                Preview
              </Button>
              <Button size="sm" className="flex-1 bg-gradient-primary border-0">
                <Download className="w-4 h-4 mr-1" />
                Use Template
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReportTemplates;