import { TrendingUp, TrendingDown, Users, BookOpen, Award, DollarSign } from "lucide-react";

const DashboardStats = () => {
  const stats = [
    {
      title: "Total Students",
      value: "12,458",
      change: "+12%",
      trend: "up",
      icon: Users,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Courses Offered",
      value: "486",
      change: "+8%",
      trend: "up",
      icon: BookOpen,
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "Research Papers",
      value: "1,234",
      change: "+24%",
      trend: "up",
      icon: Award,
      color: "from-green-500 to-green-600",
    },
    {
      title: "Annual Budget",
      value: "$45.2M",
      change: "-3%",
      trend: "down",
      icon: DollarSign,
      color: "from-orange-500 to-orange-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown;
        
        return (
          <div key={index} className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className={`flex items-center gap-1 text-sm ${
                stat.trend === "up" ? "text-green-600" : "text-red-600"
              }`}>
                <TrendIcon className="w-4 h-4" />
                <span>{stat.change}</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
            <p className="text-muted-foreground text-sm">{stat.title}</p>
          </div>
        );
      })}
    </div>
  );
};

export default DashboardStats;