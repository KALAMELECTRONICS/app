import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Database, FileSpreadsheet, Cloud, HardDrive } from "lucide-react";

const DataOverview = () => {
  const dataSources = [
    {
      name: "Student Management System",
      icon: Database,
      status: "Connected",
      records: "12,458",
      lastSync: "2 hours ago",
      progress: 100,
      color: "text-green-600",
    },
    {
      name: "Financial Database",
      icon: HardDrive,
      status: "Syncing",
      records: "45,234",
      lastSync: "In progress",
      progress: 67,
      color: "text-blue-600",
    },
    {
      name: "Excel Imports",
      icon: FileSpreadsheet,
      status: "Connected",
      records: "8,923",
      lastSync: "1 day ago",
      progress: 100,
      color: "text-green-600",
    },
    {
      name: "Cloud Storage",
      icon: Cloud,
      status: "Pending",
      records: "0",
      lastSync: "Not synced",
      progress: 0,
      color: "text-gray-400",
    },
  ];

  const dataMetrics = [
    { label: "Total Records", value: "66,615" },
    { label: "Data Sources", value: "12" },
    { label: "Last Update", value: "2 hours ago" },
    { label: "Data Quality", value: "98.5%" },
  ];

  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {dataMetrics.map((metric, index) => (
          <Card key={index} className="p-4">
            <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
            <p className="text-2xl font-bold">{metric.value}</p>
          </Card>
        ))}
      </div>

      {/* Data Sources */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Data Sources</h3>
        <div className="space-y-4">
          {dataSources.map((source, index) => {
            const Icon = source.icon;
            
            return (
              <div key={index} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                      <Icon className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <h4 className="font-medium">{source.name}</h4>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                        <span className={`font-medium ${source.color}`}>
                          {source.status}
                        </span>
                        <span>•</span>
                        <span>{source.records} records</span>
                        <span>•</span>
                        <span>{source.lastSync}</span>
                      </div>
                    </div>
                  </div>
                </div>
                {source.progress > 0 && (
                  <Progress value={source.progress} className="h-2" />
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border rounded-lg hover:bg-muted/50 transition-colors text-left">
            <h4 className="font-medium mb-1">Import Data</h4>
            <p className="text-sm text-muted-foreground">Upload CSV, Excel or connect database</p>
          </button>
          <button className="p-4 border rounded-lg hover:bg-muted/50 transition-colors text-left">
            <h4 className="font-medium mb-1">Manual Entry</h4>
            <p className="text-sm text-muted-foreground">Add data manually via forms</p>
          </button>
          <button className="p-4 border rounded-lg hover:bg-muted/50 transition-colors text-left">
            <h4 className="font-medium mb-1">API Integration</h4>
            <p className="text-sm text-muted-foreground">Connect external systems via API</p>
          </button>
        </div>
      </Card>
    </div>
  );
};

export default DataOverview;