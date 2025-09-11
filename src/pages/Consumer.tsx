import { QrCode, Users, Truck, Store, Shield, Gift, AlertTriangle, CheckCircle, Star } from "lucide-react";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { StatCard } from "@/components/ui/StatCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Consumer() {
  const stats = [
    { title: "Products Scanned", value: "1,234", icon: QrCode },
    { title: "Farmers Supported", value: "89", icon: Users },
    { title: "Loyalty Points", value: "456", icon: Gift },
    { title: "Trust Score", value: "98%", icon: Shield },
  ];

  const features = [
    {
      icon: QrCode,
      title: "Simple QR Scanning",
      description: "Just point your phone camera at the QR code. No special app needed - works with any QR scanner."
    },
    {
      icon: Shield,
      title: "Complete Traceability",
      description: "See the entire journey from farm to your plate. Know exactly where your food comes from."
    },
    {
      icon: Gift,
      title: "Loyalty Rewards",
      description: "Earn points for every scan. Support transparent farmers and get rewarded for conscious choices."
    },
    {
      icon: Star,
      title: "Quality Verification",
      description: "Fair-trade verification, freshness badges, and quality ratings from the supply chain."
    }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="hero-section rounded-lg p-8">
        <h1 className="text-4xl font-bold text-card-foreground mb-4">
          Scan. Verify. Eat with Confidence.
        </h1>
        <p className="text-xl text-muted-foreground mb-6">
          Know your food's story. Support honest farmers. Make informed choices.
        </p>
      </section>

      {/* Consumer Stats */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Your Impact</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>
      </section>

      {/* Mock QR Scan Result */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Sample QR Scan Result</h2>
        <Card className="p-6 max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <QrCode className="h-16 w-16 mx-auto mb-4 text-primary" />
            <p className="text-sm text-muted-foreground">Scanned: Tomatoes - 1kg packet</p>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-success/5 border border-success/20 rounded-lg">
              <Users className="h-8 w-8 text-success" />
              <div>
                <p className="font-semibold">👨‍🌾 Farmer Ramesh, Ganjam</p>
                <p className="text-sm text-muted-foreground">Harvested Aug 10 • Sold @ ₹25/kg</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-accent/5 border border-accent/20 rounded-lg">
              <Truck className="h-8 w-8 text-accent" />
              <div>
                <p className="font-semibold">🚚 Distributor: Odisha AgriLink</p>
                <p className="text-sm text-muted-foreground">Purchased Aug 12 @ ₹28/kg</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-secondary/5 border border-secondary/20 rounded-lg">
              <Store className="h-8 w-8 text-secondary" />
              <div>
                <p className="font-semibold">🛒 Retailer: Fresh Mart</p>
                <p className="text-sm text-muted-foreground">Purchased Aug 14 • Selling @ ₹32/kg</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="font-medium">✅ Fair-Trade Verified</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-warning" />
                <span className="font-medium">🌟 Freshness Badge</span>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Consumer Features */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Why Scan QR Codes?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </section>

      {/* Incentive Panel */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8">
        <div className="text-center max-w-2xl mx-auto">
          <Gift className="h-12 w-12 text-primary mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-card-foreground mb-4">
            Get Rewarded for Conscious Choices
          </h3>
          <p className="text-muted-foreground mb-6">
            Every QR scan earns you loyalty points. Support transparent farmers and build a better food system.
          </p>
          <div className="flex gap-4 justify-center">
            <Button className="bg-primary hover:bg-primary/90">
              Start Scanning
            </Button>
            <Button variant="outline">
              Learn About Rewards
            </Button>
          </div>
        </div>
      </section>

      {/* Consumer Adoption Strategy */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <h3 className="text-lg font-semibold text-card-foreground">Risk: Low Adoption</h3>
          </div>
          <p className="text-muted-foreground">
            Consumers might not see immediate value in scanning QR codes, leading to low engagement.
          </p>
        </div>
        
        <div className="bg-success/5 border border-success/20 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="h-5 w-5 text-success" />
            <h3 className="text-lg font-semibold text-card-foreground">AgriTrace Solution</h3>
          </div>
          <p className="text-muted-foreground">
            Simple, rewarding interface + loyalty points + quality verification creates value beyond just information.
          </p>
        </div>
      </section>
    </div>
  );
}