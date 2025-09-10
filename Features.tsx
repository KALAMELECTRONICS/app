import { 
  Database, 
  FileSpreadsheet, 
  BarChart3, 
  FileText, 
  Users, 
  Shield,
  Laptop,
  Globe
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Database,
      title: "Data Integration",
      description: "Import data from multiple sources including spreadsheets, databases, and APIs with seamless integration.",
      gradient: "from-blue-500 to-blue-600",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Visualize complex data with interactive dashboards, charts, and KPIs for better decision-making.",
      gradient: "from-purple-500 to-purple-600",
    },
    {
      icon: FileText,
      title: "Auto Report Generation",
      description: "Generate professional reports in PDF and HTML formats with customizable templates.",
      gradient: "from-green-500 to-green-600",
    },
    {
      icon: Users,
      title: "Collaboration Tools",
      description: "Enable multiple users to edit, review, and provide feedback with version control.",
      gradient: "from-orange-500 to-orange-600",
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "GDPR and FERPA compliant with enterprise-grade security and data privacy.",
      gradient: "from-red-500 to-red-600",
    },
    {
      icon: Globe,
      title: "Multilingual Support",
      description: "Support for multiple languages to serve diverse educational communities globally.",
      gradient: "from-teal-500 to-teal-600",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Powerful Features for <span className="gradient-text">Modern Education</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to create comprehensive annual reports that showcase your institute's achievements
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-card rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border hover:border-primary/20"
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity`}></div>
                
                {/* Icon */}
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;