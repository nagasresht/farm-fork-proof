import { Store, Package2, QrCode, Printer, AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { TimelineStep } from "@/components/ui/TimelineStep";

export default function Retailer() {
  const stats = [
    { title: "Stock Received", value: "150kg", icon: Package2 },
    { title: "Packets Created", value: "150", change: "1kg each", changeType: "neutral" as const },
    { title: "QR Labels Printed", value: "150", icon: Printer },
    { title: "Customer Scans", value: "89", icon: QrCode },
  ];

  const features = [
    {
      icon: QrCode,
      title: "Instant Stock Verification",
      description: "Scan distributor QR to verify authenticity and transfer ownership before selling."
    },
    {
      icon: Package2,
      title: "Auto-linked Repackaging",
      description: "When creating 1kg packets, system generates child QRs automatically linked to source batch."
    },
    {
      icon: Printer,
      title: "Thermal Label Printing",
      description: "Print QR labels cheaply with thermal printers. Cost-effective for small packets."
    },
    {
      icon: TrendingUp,
      title: "Sales Insights",
      description: "Track which farms/regions customers prefer. Build trust through transparency data."
    }
  ];

  const retailFlow = [
    { icon: QrCode, title: "Scan Distributor QR", description: "Verify batch authenticity & transfer ownership", status: "completed" as const },
    { icon: Package2, title: "Repackage Products", description: "Create 1kg consumer packets", status: "completed" as const },
    { icon: Printer, title: "Generate Child QRs", description: "Auto-linked labels for each packet", status: "current" as const },
    { icon: Store, title: "Display with QRs", description: "Customer-facing QR codes on display", status: "pending" as const },
    { icon: CheckCircle, title: "Customer Purchase", description: "Scan QR for full traceability", status: "pending" as const }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="hero-section rounded-lg p-8">
        <h1 className="text-4xl font-bold text-card-foreground mb-4">
          Verify Before Sale. Build Consumer Trust.
        </h1>
        <p className="text-xl text-muted-foreground mb-6">
          Transform transparency into competitive advantage. Show customers exactly where their food comes from.
        </p>
      </section>

      {/* Retail Stats */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Store Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>
      </section>

      {/* Retail Process */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">From Bulk to Consumer Packets</h2>
        <div className="space-y-4">
          {retailFlow.map((step, index) => (
            <TimelineStep key={index} {...step} />
          ))}
        </div>
      </section>

      {/* Retail Features */}
      <section>
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Retail Management Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </section>

      {/* Repackaging Example */}
      <section className="bg-secondary/5 border border-secondary/20 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Repackaging Process</h3>
        <div className="space-y-4">
          <div className="border-l-4 border-primary pl-4">
            <p className="font-medium text-card-foreground">Source: Mixed Batch M-001 (50kg)</p>
            <p className="text-sm text-muted-foreground">From Ramesh (Ganjam) + Priya (Puri)</p>
          </div>
          <div className="text-center py-2">
            <Package2 className="h-6 w-6 text-muted-foreground mx-auto" />
            <p className="text-xs text-muted-foreground">Repackaging into 1kg units</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="bg-accent/10 border border-accent/20 rounded p-2 text-center">
                <QrCode className="h-4 w-4 mx-auto mb-1" />
                <p className="text-xs">Packet {i}</p>
                <p className="text-xs text-muted-foreground">1kg</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Each packet QR shows: Source farms, harvest dates, journey through supply chain
          </p>
        </div>
      </section>

      {/* Risk Management */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <h3 className="text-lg font-semibold text-card-foreground">Risk: Lost Traceability</h3>
          </div>
          <p className="text-muted-foreground">
            When repackaging into smaller units, the connection to original source farms can be lost.
          </p>
        </div>
        
        <div className="bg-success/5 border border-success/20 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="h-5 w-5 text-success" />
            <h3 className="text-lg font-semibold text-card-foreground">AgriTrace Solution</h3>
          </div>
          <p className="text-muted-foreground">
            Auto-linked QRs ensure every packet maintains connection to source. Multi-origin clearly marked.
          </p>
        </div>
      </section>
    </div>
  );
}