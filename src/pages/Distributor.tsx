import { useState } from "react";
import {
  Package, Truck, QrCode, BarChart, AlertTriangle, CheckCircle, Globe, Wallet, Store, User, Split, ArrowRight, MessageSquare, Plus,
  Search, BadgeCheck, Star, MapPin, TrendingUp, Leaf, IndianRupee, ListChecks, Calendar
} from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { TimelineStep } from "@/components/ui/TimelineStep";
import { QRCodeCanvas } from "qrcode.react";

// Language labels
const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "te", label: "తెలుగు" },
  { code: "hi", label: "हिन्दी" },
];

const TEXT = {
  en: {
    addPurchase: "Add New Purchase",
    farmerId: "Farmer ID",
    cropType: "Crop Type",
    quantity: "Quantity",
    pricePerKg: "Price per kg",
    submit: "Submit",
    pendingApprovals: "Pending Approvals",
    waitingFarmer: "Waiting for farmer",
    activeStock: "Active Stock",
    batchId: "Batch ID",
    farmer: "Farmer",
    crop: "Crop",
    qtyAvailable: "Quantity Available",
    purchasePrice: "Purchase Price",
    sellPrice: "Current Selling Price",
    splitBatch: "Split Batch",
    sellToRetailer: "Sell to Retailer",
    selectBatch: "Select Batch",
    enterQuantity: "Enter Quantity",
    enterSellPrice: "Enter Selling Price",
    selectRetailer: "Select Retailer",
    newRetailer: "New Retailer",
    retailerName: "Retailer Name",
    confirmSale: "Confirm Sale",
    earningsDashboard: "Earnings Dashboard",
    todaysProfit: "Today's Profit",
    weekVsLast: "This Week vs Last Week",
    topCrops: "Top Crops Sold",
    frequentRetailers: "Frequent Retailers",
    bestFarmer: "Best Farmer",
    retailerNetwork: "Retailer Network",
    cropsBought: "Crops Bought",
    lastTxn: "Last Transaction",
    riskAlerts: "Risk & Alerts",
    duplicateQR: "Duplicate QR Attempt",
    qtyMismatch: "Quantity Mismatch",
    belowMinPrice: "Price Below Govt. Minimum",
    language: "Language",
    searchFarmer: "Search Farmer by ID",
    transactions: "transactions",
    topCropsLabel: "Top crops",
    avgPrice: "Avg. price",
    recentSales: "Recent Sales",
    reviews: "Reviews",
    noSuchFarmer: "No such farmer exists",
    trustScore: "Trust Score",
  },
  te: {
    addPurchase: "కొత్త కొనుగోలు జోడించండి",
    farmerId: "రైతు ID",
    cropType: "పంట రకం",
    quantity: "పరిమాణం",
    pricePerKg: "ప్రతి కిలో ధర",
    submit: "సబ్మిట్ చేయండి",
    pendingApprovals: "పెండింగ్ ఆమోదాలు",
    waitingFarmer: "రైతు ఆమోదం కోసం వేచి ఉంది",
    activeStock: "యాక్టివ్ స్టాక్",
    batchId: "బ్యాచ్ ID",
    farmer: "రైతు",
    crop: "పంట",
    qtyAvailable: "లభ్యమైన పరిమాణం",
    purchasePrice: "కొనుగోలు ధర",
    sellPrice: "ప్రస్తుత అమ్మక ధర",
    splitBatch: "బ్యాచ్ విడగొట్టు",
    sellToRetailer: "రిటైలర్‌కు అమ్మండి",
    selectBatch: "బ్యాచ్ ఎంచుకోండి",
    enterQuantity: "పరిమాణం నమోదు చేయండి",
    enterSellPrice: "అమ్మక ధర నమోదు చేయండి",
    selectRetailer: "రిటైలర్ ఎంచుకోండి",
    newRetailer: "కొత్త రిటైలర్",
    retailerName: "రిటైలర్ పేరు",
    confirmSale: "అమ్మకాన్ని నిర్ధారించండి",
    earningsDashboard: "ఆదాయ డాష్‌బోర్డ్",
    todaysProfit: "ఈ రోజు లాభం",
    weekVsLast: "ఈ వారం vs గత వారం",
    topCrops: "అత్యధికంగా అమ్మిన పంటలు",
    frequentRetailers: "తరచుగా కొనుగోలు చేసే రిటైలర్లు",
    bestFarmer: "బెస్ట్ రైతు",
    retailerNetwork: "రిటైలర్ నెట్‌వర్క్",
    cropsBought: "కొనుగోలు చేసిన పంటలు",
    lastTxn: "చివరి లావాదేవీ",
    riskAlerts: "రిస్క్ & అలర్ట్స్",
    duplicateQR: "డూప్లికేట్ QR ప్రయత్నం",
    qtyMismatch: "పరిమాణం తేడా",
    belowMinPrice: "ప్రభుత్వ కనీస ధర కంటే తక్కువ",
    language: "భాష",
    searchFarmer: "రైతు ID ద్వారా వెతకండి",
    transactions: "లావాదేవీలు",
    topCropsLabel: "ప్రధాన పంటలు",
    avgPrice: "సగటు ధర",
    recentSales: "ఇటీవలి అమ్మకాలు",
    reviews: "సమీక్షలు",
    noSuchFarmer: "అలాంటి రైతు లేదు",
    trustScore: "నమ్మక స్కోర్",
  },
  hi: {
    addPurchase: "नई खरीद जोड़ें",
    farmerId: "किसान ID",
    cropType: "फसल प्रकार",
    quantity: "मात्रा",
    pricePerKg: "प्रति किलोग्राम मूल्य",
    submit: "सबमिट करें",
    pendingApprovals: "लंबित अनुमोदन",
    waitingFarmer: "किसान की प्रतीक्षा",
    activeStock: "सक्रिय स्टॉक",
    batchId: "बैच ID",
    farmer: "किसान",
    crop: "फसल",
    qtyAvailable: "उपलब्ध मात्रा",
    purchasePrice: "खरीद मूल्य",
    sellPrice: "वर्तमान बिक्री मूल्य",
    splitBatch: "बैच विभाजित करें",
    sellToRetailer: "रिटेलर को बेचें",
    selectBatch: "बैच चुनें",
    enterQuantity: "मात्रा दर्ज करें",
    enterSellPrice: "बिक्री मूल्य दर्ज करें",
    selectRetailer: "रिटेलर चुनें",
    newRetailer: "नया रिटेलर",
    retailerName: "रिटेलर नाम",
    confirmSale: "बिक्री की पुष्टि करें",
    earningsDashboard: "आय डैशबोर्ड",
    todaysProfit: "आज का लाभ",
    weekVsLast: "इस सप्ताह बनाम पिछला",
    topCrops: "शीर्ष 3 बेची गई फसलें",
    frequentRetailers: "अक्सर खरीदने वाले रिटेलर",
    bestFarmer: "सर्वश्रेष्ठ किसान",
    retailerNetwork: "रिटेलर नेटवर्क",
    cropsBought: "खरीदी गई फसलें",
    lastTxn: "अंतिम लेन-देन",
    riskAlerts: "जोखिम और अलर्ट",
    duplicateQR: "डुप्लिकेट QR प्रयास",
    qtyMismatch: "मात्रा असंगति",
    belowMinPrice: "सरकारी न्यूनतम से कम मूल्य",
    language: "भाषा",
    searchFarmer: "किसान ID से खोजें",
    transactions: "लेन-देन",
    topCropsLabel: "प्रमुख फसलें",
    avgPrice: "औसत मूल्य",
    recentSales: "हाल की बिक्री",
    reviews: "समीक्षा",
    noSuchFarmer: "ऐसा कोई किसान नहीं है",
    trustScore: "विश्वास स्कोर",
  },
};

const cropOptions = [
  "Tomato",
  "Potato",
  "Onion",
  "Carrot",
  "Cabbage",
];

// Example data
const initialPendingApprovals = [
  { farmerId: "F001", crop: "Tomato", quantity: "30kg", price: "₹25/kg", status: "Waiting for farmer" },
  { farmerId: "F002", crop: "Potato", quantity: "20kg", price: "₹18/kg", status: "Waiting for farmer" },
];

const initialActiveStock = [
  { batchId: "B001A", farmerId: "F001", crop: "Tomato", qty: "30kg", purchasePrice: "₹25/kg", sellPrice: "₹28/kg" },
  { batchId: "B002B", farmerId: "F002", crop: "Potato", qty: "20kg", purchasePrice: "₹18/kg", sellPrice: "₹20/kg" },
];

const retailerNetwork = [
  { retailer: "FreshMart", crops: "Tomato, Potato", lastTxn: "2025-09-10" },
  { retailer: "AgroStore", crops: "Tomato", lastTxn: "2025-09-09" },
  { retailer: "GreenBazaar", crops: "Potato", lastTxn: "2025-09-08" },
];

const riskAlerts = [
  { type: "duplicateQR", message: "Duplicate QR scan detected for batch B001A." },
  { type: "qtyMismatch", message: "Quantity mismatch in batch B002B." },
  { type: "belowMinPrice", message: "Selling price below govt. minimum for batch B002B." },
];

const earningsStats = [
  { title: "Today's Profit", value: "₹1,200", icon: Wallet },
  { title: "This Week vs Last Week", value: "+8%", icon: BarChart },
  { title: "Top Crops Sold", value: "Tomato, Potato, Onion", icon: Package },
  { title: "Frequent Retailers", value: "FreshMart, AgroStore", icon: Store },
  { title: "Best Farmer", value: "Ramesh (F001)", icon: User },
];

const retailersList = [
  "FreshMart",
  "AgroStore",
  "GreenBazaar",
];

// Mock farmer data
const FARMERS = [
  {
    id: "F001",
    name: "Ramesh",
    district: "Guntur",
    trustScore: 92,
    transactions: 48,
    topCrops: ["Tomato", "Onion"],
    avgPrice: "₹27/kg",
    verified: true,
    salesHistory: [
      { date: "2025-09-10", crop: "Tomato", qty: "30kg", price: "₹25/kg" },
      { date: "2025-09-05", crop: "Onion", qty: "15kg", price: "₹22/kg" },
    ],
    reviews: [
      { by: "FreshMart", text: "Always delivers quality crops!", rating: 5 },
      { by: "AgroStore", text: "Reliable and honest.", rating: 4 },
    ],
  },
  {
    id: "F002",
    name: "Suresh",
    district: "Krishna",
    trustScore: 78,
    transactions: 32,
    topCrops: ["Potato"],
    avgPrice: "₹19/kg",
    verified: false,
    salesHistory: [
      { date: "2025-09-09", crop: "Potato", qty: "20kg", price: "₹18/kg" },
    ],
    reviews: [
      { by: "GreenBazaar", text: "Good produce, but delivery can be late.", rating: 3 },
    ],
  },
];

export default function Distributor() {
  const [lang, setLang] = useState("en");

  // Add Purchase Modal State
  const [showAddPurchase, setShowAddPurchase] = useState(false);
  const [newPurchase, setNewPurchase] = useState({
    farmerId: "",
    crop: "",
    quantity: "",
    price: "",
  });

  // Pending Approvals State
  const [pendingApprovals, setPendingApprovals] = useState(initialPendingApprovals);

  // Active Stock State
  const [activeStock, setActiveStock] = useState(initialActiveStock);

  // Sell to Retailer State
  const [showSellForm, setShowSellForm] = useState(false);
  const [sellForm, setSellForm] = useState({
    batchId: initialActiveStock[0]?.batchId || "",
    quantity: "",
    price: "",
    retailer: retailersList[0] || "",
    newRetailer: "",
  });

  // Farmer Search State
  const [farmerSearch, setFarmerSearch] = useState("");
  const [searchedFarmer, setSearchedFarmer] = useState<null | typeof FARMERS[0]>(null);
  const [searchError, setSearchError] = useState("");

  // For editable sell price in inventory
  const handleSellPriceChange = (batchId: string, value: string) => {
    setActiveStock(stock =>
      stock.map(b =>
        b.batchId === batchId ? { ...b, sellPrice: value } : b
      )
    );
  };

  // Add Purchase Handler
  const handleAddPurchase = () => {
    setPendingApprovals([
      ...pendingApprovals,
      {
        farmerId: newPurchase.farmerId,
        crop: newPurchase.crop,
        quantity: newPurchase.quantity,
        price: newPurchase.price,
        status: TEXT[lang].waitingFarmer,
      },
    ]);
    setShowAddPurchase(false);
    setNewPurchase({ farmerId: "", crop: "", quantity: "", price: "" });
  };

  // Sell to Retailer Handler
  const handleSellToRetailer = () => {
    setShowSellForm(false);
    setSellForm({
      batchId: activeStock[0]?.batchId || "",
      quantity: "",
      price: "",
      retailer: retailersList[0] || "",
      newRetailer: "",
    });
    // In real app, would update blockchain, send SMS, etc.
  };

  // Farmer Search Handler
  const handleFarmerSearch = () => {
    const farmer = FARMERS.find(f => f.id.toLowerCase() === farmerSearch.trim().toLowerCase());
    if (farmer) {
      setSearchedFarmer(farmer);
      setSearchError("");
    } else {
      setSearchedFarmer(null);
      setSearchError(TEXT[lang].noSuchFarmer);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-yellow-50 px-2 md:px-8 py-4 space-y-8">
      {/* Top Bar: Language Dropdown */}
      <div className="flex justify-end mb-4">
        <div className="relative">
          <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow hover:bg-yellow-100 transition">
            <Globe className="w-5 h-5 text-green-600" />
            <span className="font-medium">{LANGUAGES.find(l => l.code === lang)?.label}</span>
          </button>
          <select
            className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
            value={lang}
            onChange={e => setLang(e.target.value)}
            aria-label={TEXT[lang].language}
          >
            {LANGUAGES.map(l => (
              <option key={l.code} value={l.code}>{l.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Farmer ID Search */}
      <section className="mb-8">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="flex items-center gap-2 w-full md:w-96">
            <Search className="w-5 h-5 text-green-600" />
            <input
              className="w-full px-4 py-2 rounded-full border border-green-200"
              placeholder={TEXT[lang].searchFarmer}
              value={farmerSearch}
              onChange={e => setFarmerSearch(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") handleFarmerSearch(); }}
            />
            <button
              className="px-4 py-2 rounded-full bg-green-500 text-white font-bold"
              onClick={handleFarmerSearch}
            >
              {TEXT[lang].submit}
            </button>
          </div>
        </div>
        {/* Results */}
        <div className="mt-6">
          {searchedFarmer ? (
            <div className="bg-white rounded-xl shadow p-6 flex flex-col gap-4 max-w-2xl mx-auto">
              {/* Profile */}
              <div className="flex items-center gap-4">
                <User className="w-10 h-10 text-green-700" />
                <div>
                  <div className="flex items-center gap-2 text-xl font-bold text-green-900">
                    {searchedFarmer.name}
                    <MapPin className="w-5 h-5 text-green-500" />
                    <span className="text-green-700">{searchedFarmer.district}</span>
                    {searchedFarmer.verified && (
                         <BadgeCheck className="w-5 h-5 text-blue-500" />                        )}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <TrendingUp className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium text-yellow-700">
                      {TEXT[lang].trustScore}: {searchedFarmer.trustScore}%
                      {" "}
                      {Array.from({ length: Math.round(searchedFarmer.trustScore / 20) }).map((_, i) => (
                        <Star key={i} className="inline w-4 h-4 text-yellow-400" />
                      ))}
                    </span>
                  </div>
                </div>
              </div>
              {/* Stats */}
              <div className="flex gap-8 mt-2">
                <div className="flex items-center gap-2">
                  <ListChecks className="w-5 h-5 text-green-600" />
                  <span className="font-medium">{searchedFarmer.transactions} {TEXT[lang].transactions}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-green-600" />
                  <span className="font-medium">{TEXT[lang].topCropsLabel}: {searchedFarmer.topCrops.join(", ")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <IndianRupee className="w-5 h-5 text-green-600" />
                  <span className="font-medium">{TEXT[lang].avgPrice}: {searchedFarmer.avgPrice}</span>
                </div>
              </div>
              {/* Sales History */}
              <div>
                <h4 className="font-bold text-green-800 mb-2">{TEXT[lang].recentSales}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {searchedFarmer.salesHistory.map((sale, idx) => (
                    <div key={idx} className="bg-green-50 rounded p-3 flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-green-500" />
                      <span className="font-medium">{sale.date}</span>
                      <span>{sale.crop}</span>
                      <span>{sale.qty}</span>
                      <span>{sale.price}</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Reviews */}
              <div>
                <h4 className="font-bold text-green-800 mb-2">{TEXT[lang].reviews}</h4>
                <div className="space-y-2">
                  {searchedFarmer.reviews.map((rev, idx) => (
                    <div key={idx} className="bg-yellow-50 rounded p-3 flex items-center gap-3">
                      <MessageSquare className="w-4 h-4 text-yellow-600" />
                      <span className="font-semibold">{rev.by}:</span>
                      <span>{rev.text}</span>
                      <span>
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="inline w-4 h-4 text-yellow-400" />
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : searchError ? (
            <div className="bg-red-50 rounded-xl shadow p-6 text-red-700 font-bold max-w-md mx-auto flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-red-500" />
              {searchError}
            </div>
          ) : null}
        </div>
      </section>

      {/* Add Purchase Button & Modal */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-green-700">{TEXT[lang].addPurchase}</h2>
          <button
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-green-500 hover:bg-green-600 text-white font-bold text-lg shadow"
            onClick={() => setShowAddPurchase(true)}
          >
            <Plus className="w-5 h-5" /> {TEXT[lang].addPurchase}
          </button>
        </div>
        {showAddPurchase && (
          <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
              <h3 className="text-xl font-bold text-green-700 mb-4">{TEXT[lang].addPurchase}</h3>
              <div className="space-y-4">
                <input
                  className="w-full px-4 py-2 rounded border border-green-200"
                  placeholder={TEXT[lang].farmerId}
                  value={newPurchase.farmerId}
                  onChange={e => setNewPurchase({ ...newPurchase, farmerId: e.target.value })}
                />
                <select
                  className="w-full px-4 py-2 rounded border border-green-200"
                  value={newPurchase.crop}
                  onChange={e => setNewPurchase({ ...newPurchase, crop: e.target.value })}
                >
                  <option value="" disabled>
                    {TEXT[lang].cropType}
                  </option>
                  {cropOptions.map(crop => (
                    <option key={crop} value={crop}>{crop}</option>
                  ))}
                </select>
                <input
                  className="w-full px-4 py-2 rounded border border-green-200"
                  placeholder={`${TEXT[lang].quantity} (in kgs)`}
                  value={newPurchase.quantity}
                  onChange={e => setNewPurchase({ ...newPurchase, quantity: e.target.value })}
                />
                <input
                  className="w-full px-4 py-2 rounded border border-green-200"
                  placeholder={`${TEXT[lang].pricePerKg} (₹/kg)`}
                  value={newPurchase.price}
                  onChange={e => setNewPurchase({ ...newPurchase, price: e.target.value })}
                />
                <div className="flex gap-4 mt-4">
                  <button
                    className="px-6 py-2 rounded-full bg-green-500 hover:bg-green-600 text-white font-bold"
                    onClick={handleAddPurchase}
                  >
                    {TEXT[lang].submit}
                  </button>
                  <button
                    className="px-6 py-2 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold"
                    onClick={() => setShowAddPurchase(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Pending Approvals */}
      <section>
        <h2 className="text-2xl font-bold text-green-700 mb-4">{TEXT[lang].pendingApprovals}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pendingApprovals.map((p, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow p-6 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-lg font-bold text-green-900">
                <User className="w-5 h-5" /> {TEXT[lang].farmerId}: {p.farmerId}
              </div>
              <div className="flex gap-2 text-green-700">
                <span>{TEXT[lang].cropType}: {p.crop}</span>
                <span>• {p.quantity}</span>
                <span>• {p.price}</span>
              </div>
              <div className="text-sm text-yellow-700 font-semibold">{TEXT[lang].waitingFarmer}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Active Stock (Inventory) */}
      <section>
        <h2 className="text-2xl font-bold text-green-700 mb-4">{TEXT[lang].activeStock}</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow">
            <thead>
              <tr className="bg-green-100 text-green-900">
                <th className="p-3 text-left">{TEXT[lang].batchId}</th>
                <th className="p-3 text-left">{TEXT[lang].farmerId}</th>
                <th className="p-3 text-left">{TEXT[lang].cropType}</th>
                <th className="p-3 text-left">{TEXT[lang].qtyAvailable}</th>
                <th className="p-3 text-left">{TEXT[lang].purchasePrice}</th>
                <th className="p-3 text-left">{TEXT[lang].sellPrice}</th>
                <th className="p-3 text-left">QR</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {activeStock.map((b, idx) => (
                <tr key={b.batchId} className="border-b">
                  <td className="p-3 font-bold">{b.batchId}</td>
                  <td className="p-3">{b.farmerId}</td>
                  <td className="p-3">{b.crop}</td>
                  <td className="p-3">{b.qty}</td>
                  <td className="p-3">{b.purchasePrice}</td>
                  <td className="p-3">
                    <input
                      className="w-24 px-2 py-1 rounded border border-green-200"
                      value={b.sellPrice}
                      onChange={e => handleSellPriceChange(b.batchId, e.target.value)}
                    />
                  </td>
                  <td className="p-3">
                    <QRCodeCanvas value={b.batchId} size={48} />
                  </td>
                  <td className="p-3 flex gap-2">
                    <button className="px-3 py-1 rounded bg-green-100 text-green-800 flex items-center gap-1">
                      <Split className="w-4 h-4" /> {TEXT[lang].splitBatch}
                    </button>
                    <button
                      className="px-3 py-1 rounded bg-yellow-100 text-yellow-800 flex items-center gap-1"
                      onClick={() => {
                        setShowSellForm(true);
                        setSellForm(form => ({ ...form, batchId: b.batchId }));
                      }}
                    >
                      <ArrowRight className="w-4 h-4" /> {TEXT[lang].sellToRetailer}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Sell to Retailer Modal */}
      {showSellForm && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
            <h3 className="text-xl font-bold text-green-700 mb-4">{TEXT[lang].sellToRetailer}</h3>
            <div className="space-y-4">
              <label className="font-bold text-green-900">{TEXT[lang].selectBatch}</label>
              <select
                className="w-full px-3 py-2 rounded border border-green-200"
                value={sellForm.batchId}
                onChange={e => setSellForm(form => ({ ...form, batchId: e.target.value }))}
              >
                {activeStock.map(b => (
                  <option key={b.batchId} value={b.batchId}>{b.batchId} ({b.crop})</option>
                ))}
              </select>
              <label className="font-bold text-green-900">{TEXT[lang].enterQuantity}</label>
              <input
                className="w-full px-3 py-2 rounded border border-green-200"
                type="text"
                value={sellForm.quantity}
                onChange={e => setSellForm(form => ({ ...form, quantity: e.target.value }))}
                placeholder="e.g. 10kg"
              />
              <label className="font-bold text-green-900">{TEXT[lang].enterSellPrice}</label>
              <input
                className="w-full px-3 py-2 rounded border border-green-200"
                type="text"
                value={sellForm.price}
                onChange={e => setSellForm(form => ({ ...form, price: e.target.value }))}
                placeholder="e.g. ₹30/kg"
              />
              <label className="font-bold text-green-900">{TEXT[lang].selectRetailer}</label>
              <select
                className="w-full px-3 py-2 rounded border border-green-200"
                value={sellForm.retailer}
                onChange={e => setSellForm(form => ({ ...form, retailer: e.target.value }))}
              >
                {retailersList.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
                <option value="new">{TEXT[lang].newRetailer}</option>
              </select>
              {sellForm.retailer === "new" && (
                <input
                  className="w-full px-3 py-2 rounded border border-green-200 mt-2"
                  type="text"
                  value={sellForm.newRetailer}
                  onChange={e => setSellForm(form => ({ ...form, newRetailer: e.target.value }))}
                  placeholder={TEXT[lang].retailerName}
                />
              )}
              <div className="flex gap-4 mt-4">
                <button
                  className="px-6 py-2 rounded-full bg-green-500 hover:bg-green-600 text-white font-bold"
                  onClick={handleSellToRetailer}
                >
                  {TEXT[lang].confirmSale}
                </button>
                <button
                  className="px-6 py-2 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold"
                  onClick={() => setShowSellForm(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
            <div className="mt-2 text-sm text-green-700 flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Blockchain logs transfer. SMS/WhatsApp receipts sent to distributor & retailer.
            </div>
          </div>
        </div>
      )}

      {/* Earnings Dashboard */}
      <section>
        <h2 className="text-2xl font-bold text-green-700 mb-4">{TEXT[lang].earningsDashboard}</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {earningsStats.map((stat, idx) => (
            <StatCard key={idx} {...stat} />
          ))}
        </div>
      </section>

      {/* Retailer Network */}
      <section>
        <h2 className="text-2xl font-bold text-green-700 mb-4">{TEXT[lang].retailerNetwork}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {retailerNetwork.map((r, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow p-6 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-lg font-bold text-green-900">
                <Store className="w-5 h-5" /> {r.retailer}
              </div>
              <div className="text-green-700">{TEXT[lang].cropsBought}: {r.crops}</div>
              <div className="text-sm text-gray-500">{TEXT[lang].lastTxn}: {r.lastTxn}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Risk & Alerts */}
      <section>
        <h2 className="text-2xl font-bold text-red-700 mb-4">{TEXT[lang].riskAlerts}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {riskAlerts.map((alert, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow p-4 flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-red-500" />
              <span className="text-red-700 font-semibold">
                {TEXT[lang][alert.type] || alert.type}: {alert.message}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}