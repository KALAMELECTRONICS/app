import Navigation from "@/components/Navigation";
import DashboardStats from "@/components/DashboardStats";
import AnalyticsChart from "@/components/AnalyticsChart";
import { Button } from "@/components/ui/button";
import { Download, Plus } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
              <p className="text-muted-foreground">
                Academic Year 2023-2024 Overview
              </p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button className="bg-gradient-primary border-0">
                <Plus className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="mb-8">
            <DashboardStats />
          </div>

          {/* Analytics Charts */}
          <AnalyticsChart />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;