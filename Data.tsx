import Navigation from "@/components/Navigation";
import DataOverview from "@/components/DataOverview";

const Data = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Data Management</h1>
            <p className="text-muted-foreground">
              Manage data sources, imports, and integrations
            </p>
          </div>

          {/* Data Overview Component */}
          <DataOverview />
        </div>
      </main>
    </div>
  );
};

export default Data;