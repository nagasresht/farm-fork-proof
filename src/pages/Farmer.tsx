import { useState, useEffect } from "react";
import {
  CheckCircle,
  XCircle,
  Wallet,
  Store,
  Tag,
  BarChart,
  Mic,
  ArrowRight,
} from "lucide-react";

// Language options and translations
const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "te", label: "తెలుగు" },
  { code: "hi", label: "हिन्दी" },
];

const TEXT = {
  en: {
    welcome: "Welcome Farmer",
    pendingSales: "Pending Sale Approvals",
    accept: "Accept",
    reject: "Reject",
    distributor: "Distributor",
    crop: "Crop",
    qty: "Quantity",
    price: "Price",
    total: "Total Value",
    earnings: "Today's Earnings",
    weekEarnings: "This Week vs Last",
    mostSold: "Most Sold Crop",
    myDistributors: "My Distributors",
    name: "Name",
    amount: "Total Sold",
    lastTxn: "Last Transaction",
    txnHistory: "Transaction History",
    date: "Date",
    priceTrend: "Weekly Price Trends",
    selectLang: "Select Language",
    details: "Details",
    blockchain: "Blockchain Txn",
    noSales: "No pending sales",
    noTxns: "No transactions yet",
    readOut: "Read Out Sale",
    saleAccepted: "Sale accepted! Blockchain entry created. SMS sent.",
    saleRejected: "Sale rejected.",
    thisWeek: "This week",
    lastWeek: "Last week",
  },
  te: {
    welcome: "రైతు స్వాగతం",
    pendingSales: "పెండింగ్ అమ్మకాలు",
    accept: "ఆమోదించండి",
    reject: "తిరస్కరించండి",
    distributor: "డిస్ట్రిబ్యూటర్",
    crop: "పంట",
    qty: "పరిమాణం",
    price: "ధర",
    total: "మొత్తం విలువ",
    earnings: "ఈ రోజు ఆదాయం",
    weekEarnings: "ఈ వారం vs గత వారం",
    mostSold: "అత్యధికంగా అమ్మిన పంట",
    myDistributors: "నా డిస్ట్రిబ్యూటర్లు",
    name: "పేరు",
    amount: "మొత్తం అమ్మకం",
    lastTxn: "చివరి లావాదేవీ",
    txnHistory: "లావాదేవీ చరిత్ర",
    date: "తేదీ",
    priceTrend: "వారపు ధర ధోరణులు",
    selectLang: "భాష ఎంచుకోండి",
    details: "వివరాలు",
    blockchain: "బ్లాక్‌చైన్ Txn",
    noSales: "పెండింగ్ అమ్మకాలు లేవు",
    noTxns: "లావాదేవీలు లేవు",
    readOut: "అమ్మకాన్ని చదవండి",
    saleAccepted: "అమ్మకం ఆమోదించబడింది! బ్లాక్‌చైన్ ఎంట్రీ సృష్టించబడింది. SMS పంపబడింది.",
    saleRejected: "అమ్మకం తిరస్కరించబడింది.",
    thisWeek: "ఈ వారం",
    lastWeek: "గత వారం",
  },
  hi: {
    welcome: "किसान का स्वागत है",
    pendingSales: "लंबित बिक्री अनुमोदन",
    accept: "स्वीकार करें",
    reject: "अस्वीकार करें",
    distributor: "डिस्ट्रीब्यूटर",
    crop: "फसल",
    qty: "मात्रा",
    price: "मूल्य",
    total: "कुल राशि",
    earnings: "आज की आय",
    weekEarnings: "इस सप्ताह बनाम पिछला",
    mostSold: "सबसे अधिक बिकने वाली फसल",
    myDistributors: "मेरे डिस्ट्रीब्यूटर",
    name: "नाम",
    amount: "कुल बिक्री",
    lastTxn: "अंतिम लेन-देन",
    txnHistory: "लेन-देन इतिहास",
    date: "तारीख",
    priceTrend: "साप्ताहिक मूल्य प्रवृत्ति",
    selectLang: "भाषा चुनें",
    details: "विवरण",
    blockchain: "ब्लॉकचेन Txn",
    noSales: "कोई लंबित बिक्री नहीं",
    noTxns: "कोई लेन-देन नहीं",
    readOut: "बिक्री पढ़ें",
    saleAccepted: "बिक्री स्वीकार की गई! ब्लॉकचेन प्रविष्टि बनाई गई। SMS भेजा गया।",
    saleRejected: "बिक्री अस्वीकार की गई।",
    thisWeek: "इस सप्ताह",
    lastWeek: "पिछला सप्ताह",
  },
};

// Example data
const pendingSalesData = [
  {
    id: "S001",
    distributor: "Distributor A",
    crop: "Tomato",
    qty: "50kg",
    price: "₹25/kg",
    total: "₹1250",
    blockchain: "0xabc123",
  },
  {
    id: "S002",
    distributor: "Distributor B",
    crop: "Potato",
    qty: "30kg",
    price: "₹18/kg",
    total: "₹540",
    blockchain: "0xdef456",
  },
];

const earningsStats = [
  { icon: Wallet, label: "earnings", value: "₹1,250", color: "bg-green-100 text-green-800" },
  { icon: BarChart, label: "weekEarnings", value: "+8%", color: "bg-yellow-100 text-yellow-800" },
  { icon: Tag, label: "mostSold", value: "Tomato", color: "bg-blue-100 text-blue-800" },
];

const distributorsData = [
  { name: "Distributor A", amount: "₹5,000", lastTxn: "2025-09-10" },
  { name: "Distributor B", amount: "₹2,500", lastTxn: "2025-09-08" },
];

const txnHistoryData = [
  { date: "2025-09-10", crop: "Tomato", qty: "50kg", price: "₹25/kg", distributor: "Distributor A", blockchain: "0xabc123" },
  { date: "2025-09-08", crop: "Potato", qty: "30kg", price: "₹18/kg", distributor: "Distributor B", blockchain: "0xdef456" },
];

const priceTrendData = [
  { crop: "Tomato", week: 25, lastWeek: 23 },
  { crop: "Potato", week: 18, lastWeek: 17 },
];

function playVoice(text: string, lang: string) {
  if ("speechSynthesis" in window) {
    const utter = new window.SpeechSynthesisUtterance(text);
    utter.lang = lang === "te" ? "te-IN" : lang === "hi" ? "hi-IN" : "en-IN";
    // Try to select a matching voice for the language
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find(v => v.lang === utter.lang);
    if (match) utter.voice = match;
    window.speechSynthesis.speak(utter);
  }
}

export default function Farmer() {
  const [lang, setLang] = useState("en");
  const [pendingSales, setPendingSales] = useState(pendingSalesData);

  useEffect(() => {
    if (pendingSales.length > 0) {
      const sale = pendingSales[0];
      const t = TEXT[lang];
      const voiceText = `${t.distributor}: ${sale.distributor}, ${t.crop}: ${sale.crop}, ${t.qty}: ${sale.qty}, ${t.price}: ${sale.price}, ${t.total}: ${sale.total}`;
      playVoice(voiceText, lang);
    }
  }, [pendingSales, lang]);

  const handleAccept = (id: string) => {
    setPendingSales((sales) => sales.filter((s) => s.id !== id));
    alert(TEXT[lang].saleAccepted);
  };
  const handleReject = (id: string) => {
    setPendingSales((sales) => sales.filter((s) => s.id !== id));
    alert(TEXT[lang].saleRejected);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-yellow-50 px-2 py-4 space-y-6">
      {/* Language Toggle */}
      <div className="flex justify-between items-center mb-2">
        <h1 className="text-2xl font-bold text-green-900">{TEXT[lang].welcome}</h1>
        <div className="relative">
          <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow">
            <Mic className="w-5 h-5 text-green-600" />
            <span className="font-medium">{LANGUAGES.find((l) => l.code === lang)?.label}</span>
          </button>
          <select
            className="absolute inset-0 opacity-0 cursor-pointer"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            aria-label={TEXT[lang].selectLang}
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Pending Sale Approvals */}
      <section>
        <h2 className="text-xl font-bold text-green-700 mb-2">{TEXT[lang].pendingSales}</h2>
        <div className="space-y-4">
          {pendingSales.length === 0 && (
            <div className="bg-white rounded-xl shadow p-6 text-center text-gray-500">{TEXT[lang].noSales}</div>
          )}
          {pendingSales.map((sale) => (
            <div key={sale.id} className="bg-white rounded-xl shadow p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="text-lg font-bold text-green-900">{sale.distributor}</div>
                <div className="flex gap-4 mt-1 text-green-700 font-medium">
                  <span>
                    <Tag className="inline w-4 h-4 mr-1" />
                    {sale.crop}
                  </span>
                  <span>
                    <BarChart className="inline w-4 h-4 mr-1" />
                    {sale.qty}
                  </span>
                  <span>
                    <Wallet className="inline w-4 h-4 mr-1" />
                    {sale.price}
                  </span>
                  <span>
                    <ArrowRight className="inline w-4 h-4 mr-1" />
                    {sale.total}
                  </span>
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  {TEXT[lang].blockchain}: <span className="font-mono">{sale.blockchain}</span>
                </div>
              </div>
              <div className="flex gap-4 mt-2 md:mt-0">
                <button
                  onClick={() => handleAccept(sale.id)}
                  className="flex items-center gap-2 px-8 py-3 rounded-full bg-green-500 hover:bg-green-600 text-white text-lg font-bold shadow"
                >
                  <CheckCircle className="w-6 h-6" /> {TEXT[lang].accept}
                </button>
                <button
                  onClick={() => handleReject(sale.id)}
                  className="flex items-center gap-2 px-8 py-3 rounded-full bg-red-500 hover:bg-red-600 text-white text-lg font-bold shadow"
                >
                  <XCircle className="w-6 h-6" /> {TEXT[lang].reject}
                </button>
                <button
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg shadow"
                  onClick={() => {
                    const t = TEXT[lang];
                    const voiceText = `${t.distributor}: ${sale.distributor}, ${t.crop}: ${sale.crop}, ${t.qty}: ${sale.qty}, ${t.price}: ${sale.price}, ${t.total}: ${sale.total}, ${t.blockchain}: ${sale.blockchain}`;
                    playVoice(voiceText, lang);
                  }}
                >
                  <Mic className="w-5 h-5" /> {TEXT[lang].readOut}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Earnings Summary */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {earningsStats.map((stat, idx) => (
            <div key={idx} className={`rounded-xl shadow p-6 flex flex-col items-center ${stat.color}`}>
              <stat.icon className="w-8 h-8 mb-2" />
              <div className="text-lg font-bold">{stat.value}</div>
              <div className="text-sm">{TEXT[lang][stat.label]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* My Distributors */}
      <section>
        <h2 className="text-xl font-bold text-green-700 mb-2">{TEXT[lang].myDistributors}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {distributorsData.map((d) => (
            <div key={d.name} className="bg-white rounded-xl shadow p-4 flex flex-col gap-1">
              <div className="flex items-center gap-2 text-lg font-bold text-green-900">
                <Store className="w-6 h-6" /> {d.name}
              </div>
              <div className="text-green-700">{TEXT[lang].amount}: {d.amount}</div>
              <div className="text-sm text-gray-500">{TEXT[lang].lastTxn}: {d.lastTxn}</div>
              <button className="mt-2 px-4 py-2 rounded bg-green-100 text-green-800 font-bold">
                {TEXT[lang].details}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Transaction History */}
      <section>
        <h2 className="text-xl font-bold text-green-700 mb-2">{TEXT[lang].txnHistory}</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow">
            <thead>
              <tr className="bg-green-100 text-green-900">
                <th className="p-2 text-left">{TEXT[lang].date}</th>
                <th className="p-2 text-left">{TEXT[lang].crop}</th>
                <th className="p-2 text-left">{TEXT[lang].qty}</th>
                <th className="p-2 text-left">{TEXT[lang].price}</th>
                <th className="p-2 text-left">{TEXT[lang].distributor}</th>
                <th className="p-2 text-left">{TEXT[lang].blockchain}</th>
              </tr>
            </thead>
            <tbody>
              {txnHistoryData.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-4 text-center text-gray-500">{TEXT[lang].noTxns}</td>
                </tr>
              )}
              {txnHistoryData.map((txn, idx) => (
                <tr key={idx} className="border-b">
                  <td className="p-2">{txn.date}</td>
                  <td className="p-2">{txn.crop}</td>
                  <td className="p-2">{txn.qty}</td>
                  <td className="p-2">{txn.price}</td>
                  <td className="p-2">{txn.distributor}</td>
                  <td className="p-2 font-mono text-xs text-blue-700 underline cursor-pointer">
                    <a href={`https://blockchain.example.com/tx/${txn.blockchain}`} target="_blank" rel="noopener noreferrer">
                      {txn.blockchain}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Weekly Price Trends */}
      <section>
        <h2 className="text-xl font-bold text-green-700 mb-2">{TEXT[lang].priceTrend}</h2>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex flex-col gap-2">
            {priceTrendData.map((trend) => (
              <div key={trend.crop} className="flex items-center gap-4">
                <Tag className="w-5 h-5 text-green-600" />
                <span className="font-bold">{trend.crop}</span>
                <span className="text-green-700">{TEXT[lang].thisWeek}: ₹{trend.week}/kg</span>
                <span className="text-gray-500">{TEXT[lang].lastWeek}: ₹{trend.lastWeek}/kg</span>
                <div className="flex items-end h-6">
                  <div
                    className="bg-green-400 rounded"
                    style={{ width: `${trend.week * 4}px`, height: "12px" }}
                  />
                  <div
                    className="bg-gray-300 rounded ml-1"
                    style={{ width: `${trend.lastWeek * 4}px`, height: "8px" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}