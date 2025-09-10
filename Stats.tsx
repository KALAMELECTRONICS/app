const Stats = () => {
  const stats = [
    { value: "500+", label: "Educational Institutes" },
    { value: "10M+", label: "Data Points Processed" },
    { value: "50K+", label: "Reports Generated" },
    { value: "99.9%", label: "Uptime Guarantee" },
  ];

  return (
    <section className="py-16 bg-gradient-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
              <div className="text-sm md:text-base opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;