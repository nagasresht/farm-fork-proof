import { Mic, MessageSquare, Shield, Camera, AlertTriangle, CheckCircle } from "lucide-react";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { StatCard } from "@/components/ui/StatCard";
import { TimelineStep } from "@/components/ui/TimelineStep";

export default function Farmer() {
  const stats = [
    { title: "Today's Harvest", value: "50kg", icon: CheckCircle },
    { title: "Current Price", value: "₹25/kg", change: "+5% vs yesterday", changeType: "positive" as const },
    { title: "Total Earnings", value: "₹1,250", change: "Today's sale", changeType: "neutral" as const },
  ];

  const features = [
    {
      icon: Mic,
      title: "Voice Confirmation in Local Language",
      description: "System reads out prices and details in Odia. Simple voice confirmation required - no complex technology needed."
    },
    {
      icon: MessageSquare,
      title: "SMS/WhatsApp Receipt with Transaction ID",
      description: "Instant receipt sent to your mobile with blockchain transaction ID. Keep as proof of sale."
    },
    {
      icon: Shield,
      title: "Blockchain Record (Immutable)",
      description: "Your transaction is permanently recorded on blockchain. Cannot be tampered with or deleted."
    },
    {
      icon: Camera,
      title: "Photo Documentation",
      description: "Pictures of weighing scale and produce quality are automatically captured for transparency."
    }
  ];

  const harvestFlow = [
    { icon: CheckCircle, title: "Harvest Complete", description: "50kg tomatoes harvested from field", status: "completed" as const },
    { icon: Camera, title: "Transport to Mandi", description: "GPS tracking activated for journey", status: "completed" as const },
    { icon: Shield, title: "Weighing & Pricing", description: "Official weighing at ₹25/kg", status: "current" as const },
    { icon: Mic, title: "Voice Confirmation", description: "System reads details in Odia", status: "pending" as const },
    { icon: MessageSquare, title: "SMS Receipt", description: "Transaction proof sent to mobile", status: "pending" as const }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="hero-section rounded-lg p-8">
        <h1 className="text-4xl font-bold text-card-foreground mb-4">
          Harvest with Confidence. Proof at Every Step.
        </h1>
        <p className="text-xl text-muted-foreground mb-6">
          Simple technology that works for you. No smartphones needed - just your voice and SMS.
        </p>
      </section>

      {/* Today's Stats */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Today's Activity</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>
      </section>

      {/* Harvest Flow */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Your Harvest Journey</h2>
        <div className="space-y-4">
          {harvestFlow.map((step, index) => (
            <TimelineStep key={index} {...step} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Simple Process, Maximum Protection</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </section>

      {/* Risk Protection */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <h3 className="text-lg font-semibold text-card-foreground">Risk: Staff Cheating</h3>
          </div>
          <p className="text-muted-foreground">
            Mandi staff might manipulate weights or prices, leaving farmers with no proof of the actual transaction.
          </p>
        </div>
        
        <div className="bg-success/5 border border-success/20 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="h-5 w-5 text-success" />
            <h3 className="text-lg font-semibold text-card-foreground">AgriTrace Solution</h3>
          </div>
          <p className="text-muted-foreground">
            Voice confirmation in your language + SMS receipt + photo of weighing scale provides undeniable proof.
          </p>
        </div>
      </section>
    </div>
  );
}