import { Package, Truck, QrCode, BarChart, AlertTriangle, CheckCircle } from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { TimelineStep } from "@/components/ui/TimelineStep";

export default function Distributor() {
  const stats = [
    { title: "Batches Received", value: "23", icon: Package },
    { title: "Batches Mixed", value: "5", icon: BarChart },
    { title: "Routes Active", value: "8", icon: Truck },
    { title: "QR Scans Today", value: "156", icon: QrCode },
  ];

  const features = [
    {
      icon: QrCode,
      title: "Bulk QR Scanning",
      description: "Scan multiple batches quickly with bulk scanning technology. Update custody in seconds."
    },
    {
      icon: Package,
      title: "Mixed Batch Transparency",
      description: "When combining batches, system creates new 'Mixed Batch M' with full traceability to source farms."
    },
    {
      icon: Truck,
      title: "Transport Manifest QR",
      description: "Single QR code for entire truck load. Retailers can verify all batches at once."
    },
    {
      icon: BarChart,
      title: "Route Optimization",
      description: "Plan efficient delivery routes while maintaining full chain of custody documentation."
    }
  ];

  const distributionFlow = [
    { icon: QrCode, title: "Scan QR at Receipt", description: "Confirm receipt from farmer/mandi", status: "completed" as const },
    { icon: Package, title: "Batch Processing", description: "Sort and prepare for distribution", status: "completed" as const },
    { icon: BarChart, title: "Create Mixed Batches", description: "System tracks M001A (Farm A + Farm B)", status: "current" as const },
    { icon: Truck, title: "Generate Manifest", description: "Transport QR for bulk verification", status: "pending" as const },
    { icon: CheckCircle, title: "Retailer Transfer", description: "Bulk scan at destination", status: "pending" as const }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="hero-section rounded-lg p-8">
        <h1 className="text-4xl font-bold text-card-foreground mb-4">
          Seamless Batch Transfers. Transparent Custody.
        </h1>
        <p className="text-xl text-muted-foreground mb-6">
          Efficient distribution with complete traceability. Mixed batches handled transparently.
        </p>
      </section>

      {/* Distribution Stats */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Distribution Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>
      </section>

      {/* Distribution Flow */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Distribution Process</h2>
        <div className="space-y-4">
          {distributionFlow.map((step, index) => (
            <TimelineStep key={index} {...step} />
          ))}
        </div>
      </section>

      {/* Key Features */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Distribution Management Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </section>

      {/* Mixed Batch Example */}
      <section className="bg-accent/5 border border-accent/20 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Mixed Batch Example</h3>
        <div className="space-y-3">
          <p className="text-muted-foreground">
            <strong>Batch 001A:</strong> 30kg tomatoes from Ramesh, Ganjam (₹25/kg)
          </p>
          <p className="text-muted-foreground">
            <strong>Batch 002B:</strong> 20kg tomatoes from Priya, Puri (₹26/kg)
          </p>
          <p className="text-card-foreground font-medium">
            → <strong>Mixed Batch M-001:</strong> 50kg tomatoes (blend of 001A + 002B)
          </p>
          <p className="text-xs text-muted-foreground">
            Consumers scanning M-001 will see both source farms and their original prices.
          </p>
        </div>
      </section>

      {/* Risk Mitigation */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <h3 className="text-lg font-semibold text-card-foreground">Risk: Missed Updates</h3>
          </div>
          <p className="text-muted-foreground">
            Forgetting to update blockchain when transferring batches breaks the chain of custody.
          </p>
        </div>
        
        <div className="bg-success/5 border border-success/20 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="h-5 w-5 text-success" />
            <h3 className="text-lg font-semibold text-card-foreground">AgriTrace Solution</h3>
          </div>
          <p className="text-muted-foreground">
            Bulk scanning + manifest QR ensures every batch transfer is automatically logged.
          </p>
        </div>
      </section>
    </div>
  );
}