import { ArrowRight, Shield, Smartphone, MapPin, Camera, Users, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/ui/StatCard";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { TimelineStep } from "@/components/ui/TimelineStep";
import heroImage from "@/assets/hero-agri-blockchain.jpg";

export default function Home() {
  const stats = [
    { title: "Real-time Mandi Prices", value: "₹25/kg", change: "+5% from yesterday", changeType: "positive" as const },
    { title: "Farmer Payments Logged", value: "2,847", change: "Updated 2 mins ago", changeType: "neutral" as const },
    { title: "Supply Chain Stages", value: "7", change: "All monitored", changeType: "neutral" as const },
    { title: "Consumer Scans Today", value: "1,234", change: "+12% vs last week", changeType: "positive" as const },
  ];

  const features = [
    {
      icon: Smartphone,
      title: "Batch-level Tracking",
      description: "Track entire harvests, not individual items. Practical for bulk agricultural products."
    },
    {
      icon: Shield,
      title: "Voice + SMS for Farmers",
      description: "No smartphone needed. System reads prices in local language, farmer confirms via voice."
    },
    {
      icon: MapPin,
      title: "GPS + Photo Proof",
      description: "Location verification and visual evidence at each transaction point."
    },
    {
      icon: Users,
      title: "Mixed Batch Handling",
      description: "Transparent tracking when distributors combine multiple farm batches."
    }
  ];

  const timelineSteps = [
    { icon: Users, title: "Farmer Harvest", description: "50kg tomatoes harvested, GPS location recorded", status: "completed" as const },
    { icon: MapPin, title: "Mandi Weighing", description: "Weighed at ₹25/kg, voice confirmation in Odia", status: "completed" as const },
    { icon: Shield, title: "Blockchain Record", description: "Immutable transaction logged with SMS receipt", status: "completed" as const },
    { icon: Smartphone, title: "Distributor Transfer", description: "QR scan confirms receipt, batch M001A created", status: "current" as const },
    { icon: Camera, title: "Retailer Repack", description: "1kg packets with auto-linked QR codes", status: "pending" as const },
    { icon: Eye, title: "Consumer Scan", description: "Full traceability from farm to fork", status: "pending" as const }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="hero-section rounded-lg p-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src={heroImage} 
            alt="Agricultural blockchain supply chain" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl">
          <h1 className="text-4xl font-bold text-card-foreground mb-4">
            🌾 Blockchain Supply Chain Transparency – Trust from Farm to Fork
          </h1>
          <p className="text-xl text-muted-foreground mb-6">
            AgriTrace ensures fair pricing, tamper-proof records, and consumer trust through every stage of the agricultural supply chain.
          </p>
          <div className="flex gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              See Demo <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Real-time Dashboard Stats */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Oversight & Governance Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>
      </section>

      {/* Supply Chain Flow Timeline */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Complete Supply Chain Flow</h2>
        <div className="space-y-4">
          {timelineSteps.map((step, index) => (
            <TimelineStep key={index} {...step} />
          ))}
        </div>
      </section>

      {/* Key Practical Features */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Key Practical Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-primary/5 border border-primary/20 rounded-lg p-8 text-center">
        <h3 className="text-2xl font-bold text-card-foreground mb-4">
          AgriTrace empowers farmers, reassures consumers, and strengthens governance.
        </h3>
        <p className="text-muted-foreground mb-6">
          Join the revolution in agricultural transparency and build trust across the entire supply chain.
        </p>
        <Button size="lg" className="bg-primary hover:bg-primary/90">
          Get Started Today
        </Button>
      </section>
    </div>
  );
}