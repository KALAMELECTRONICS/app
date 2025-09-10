import Navigation from "@/components/Navigation";
import AnalyticsChart from "@/components/AnalyticsChart";
import { Button } from "@/components/ui/button";
import { Download, Calendar } from "lucide-react";

const Analytics = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Analytics & Insights</h1>
              <p className="text-muted-foreground">
                Comprehensive data visualization and performance metrics
              </p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <Button variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                Date Range
              </Button>
              <Button className="bg-gradient-primary border-0">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          {/* Analytics Content */}
          <AnalyticsChart />
        </div>
      </main>
    </div>
  );
};

export default Analytics;