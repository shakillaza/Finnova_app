import React, { useState, useMemo } from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart as PieChartIcon,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  Zap,
  Activity,
  Calendar,
  Layers,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Plus,
  FileText,
  ScanLine,
  Download,
  Search,
  Filter,
  Building2,
  CreditCard,
  Receipt,
  ExternalLink,
  ChevronRight,
  Info,
  RefreshCw,
  Eye,
  X,
  FileSpreadsheet,
  Check,
} from "lucide-react";
import { CompanyMetrics, CashFlowDataPoint, Transaction, AIFinancialHealth, Invoice, APIIntegration } from "../types";
import { formatCompactIDR, formatIDR, formatDateIndo, getStatusBadgeClass, getTypeBadgeClass } from "../utils/formatters";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
  LineChart,
  Line,
} from "recharts";

interface DashboardViewProps {
  metrics: CompanyMetrics;
  cashFlowData: CashFlowDataPoint[];
  transactions: Transaction[];
  invoices?: Invoice[];
  integrations?: APIIntegration[];
  aiHealth: AIFinancialHealth;
  onNavigateTab: (tab: any) => void;
  onOpenAIChat: () => void;
  onOpenNewTx: () => void;
  onOpenNewInvoice: () => void;
  onOpenScanReceipt: () => void;
}

const EXPENSE_CATEGORIES_DATA = [
  { name: "Payroll & SDM", value: 1850000000, budget: 2500000000, color: "#3b82f6" },
  { name: "Infrastruktur & Cloud", value: 385000000, budget: 600000000, color: "#06b6d4" },
  { name: "Kewajiban Pajak", value: 420000000, budget: 500000000, color: "#eab308" },
  { name: "Pemasaran & Sales", value: 250000000, budget: 500000000, color: "#a855f7" },
  { name: "Operasional Kantor", value: 215000000, budget: 500000000, color: "#64748b" },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  metrics,
  cashFlowData,
  transactions,
  invoices = [],
  integrations = [],
  aiHealth,
  onNavigateTab,
  onOpenAIChat,
  onOpenNewTx,
  onOpenNewInvoice,
  onOpenScanReceipt,
}) => {
  // Chart & View State
  const [chartMode, setChartMode] = useState<"cashflow" | "comparison" | "net">("cashflow");
  const [timePeriod, setTimePeriod] = useState<"YTD" | "Q2" | "MONTH" | "12M">("YTD");
  const [selectedDepartment, setSelectedDepartment] = useState<string>("ALL");
  const [txSearchQuery, setTxSearchQuery] = useState("");
  const [txFilterType, setTxFilterType] = useState<"ALL" | "INCOME" | "EXPENSE" | "PENDING">("ALL");
  
  // Modal Preview
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Unpaid invoices calculation
  const unpaidInvoices = useMemo(() => {
    return invoices.filter((i) => i.status === "UNPAID" || i.status === "OVERDUE");
  }, [invoices]);

  const totalUnpaidAmount = useMemo(() => {
    return unpaidInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
  }, [unpaidInvoices]);

  // Dynamic filter for transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesSearch =
        tx.title.toLowerCase().includes(txSearchQuery.toLowerCase()) ||
        tx.vendorOrClient.toLowerCase().includes(txSearchQuery.toLowerCase()) ||
        tx.category.toLowerCase().includes(txSearchQuery.toLowerCase());

      const matchesDept = selectedDepartment === "ALL" || tx.department === selectedDepartment;

      let matchesType = true;
      if (txFilterType === "INCOME") matchesType = tx.type === "INCOME";
      if (txFilterType === "EXPENSE") matchesType = tx.type === "EXPENSE" || tx.type === "PAYROLL" || tx.type === "TAX";
      if (txFilterType === "PENDING") matchesType = tx.status === "PENDING" || tx.status === "PROCESSING";

      return matchesSearch && matchesDept && matchesType;
    });
  }, [transactions, txSearchQuery, selectedDepartment, txFilterType]);

  // Transformed Chart Data with Net Surplus
  const enrichedChartData = useMemo(() => {
    return cashFlowData.map((dp) => ({
      ...dp,
      net: dp.income - dp.expense,
    }));
  }, [cashFlowData]);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1700px] mx-auto pb-20">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-blue-600 text-white px-5 py-3 rounded-2xl shadow-2xl border border-blue-400 flex items-center gap-3 animate-bounce">
          <Sparkles className="w-5 h-5 text-amber-300" />
          <span className="text-xs font-bold">{toastMessage}</span>
        </div>
      )}

      {/* Top Banner & Quick Command Center */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950/80 to-slate-900 p-6 sm:p-8 rounded-3xl border border-blue-900/40 shadow-2xl relative overflow-hidden space-y-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[11px] font-extrabold bg-blue-900/80 text-cyan-300 border border-blue-700/80 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> CFO EXECUTIVE HUB V4.2
              </span>
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-800/60">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                DJP & Open Banking API Connected
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Ringkasan Eksekutif & Control Tower
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Platform Manajemen Keuangan Korporat PT FinNova Solusi Teknologi Tbk. Didukung AI peramalan kas, integrasi otomatis API perbankan, kepatuhan pajak DJP & audit buku besar real-time.
            </p>
          </div>

          {/* Quick Action Button Suite */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={onOpenNewTx}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>+ Transaksi</span>
            </button>

            <button
              onClick={onOpenNewInvoice}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all active:scale-95"
            >
              <FileText className="w-4 h-4" />
              <span>+ Buat Faktur</span>
            </button>

            <button
              onClick={onOpenScanReceipt}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30 font-bold text-xs shadow-md transition-all active:scale-95"
            >
              <ScanLine className="w-4 h-4 text-cyan-400" />
              <span>Scan Struk AI</span>
            </button>

            <button
              onClick={onOpenAIChat}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-xs shadow-xl shadow-blue-500/25 transition-all active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Tanya AI CFO</span>
            </button>

            <button
              onClick={() => showToast("📄 Laporan Laba-Rugi & Arus Kas PDF berhasil diekspor!")}
              className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all"
              title="Ekspor Laporan PDF"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live System Integration Status Pills */}
        <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-slate-400 font-medium">Status API Pihak Ketiga:</span>
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-950/70 border border-slate-800 text-slate-300">
              <Building2 className="w-3.5 h-3.5 text-blue-400" />
              <span>Bank Mandiri & BCA (Sync Active)</span>
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-950/70 border border-slate-800 text-slate-300">
              <Receipt className="w-3.5 h-3.5 text-amber-400" />
              <span>DJP Online e-Faktur (Compliant)</span>
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-950/70 border border-slate-800 text-slate-300">
              <CreditCard className="w-3.5 h-3.5 text-cyan-400" />
              <span>Midtrans & Stripe (Live)</span>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab("integrations")}
            className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1"
          >
            Atur Integrasi API &rarr;
          </button>
        </div>
      </div>

      {/* Compliance & High-Priority Alert Banner (If Overdue Invoices exist) */}
      {unpaidInvoices.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/40 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                <span>Perhatian Piutang Belum Terbayar!</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-900 text-amber-200 text-[10px]">
                  {unpaidInvoices.length} Faktur Pending
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Total piutang belum tertagih senilai <strong className="text-amber-300">{formatIDR(totalUnpaidAmount)}</strong>. Gunakan AI Payment Reminder untuk mempercepat DSO.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab("invoices")}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md shrink-0 transition-all"
          >
            Kelola Faktur Overdue &rarr;
          </button>
        </div>
      )}

      {/* Interactive Global Dashboard Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl shadow-lg">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Filter Analisis:</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Department Filter Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Departemen:</span>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="bg-slate-950 text-slate-200 text-xs font-medium px-3 py-1.5 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
            >
              <option value="ALL">Semua Departemen</option>
              <option value="Teknologi & R&D">Teknologi & R&D</option>
              <option value="Sales & Marketing">Sales & Marketing</option>
              <option value="Operasional & Logistik">Operasional & Logistik</option>
              <option value="HR & Legal">HR & Legal</option>
            </select>
          </div>

          {/* Time Period Filter Pills */}
          <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl p-1 text-xs">
            {(["YTD", "Q2", "MONTH", "12M"] as const).map((period) => (
              <button
                key={period}
                onClick={() => setTimePeriod(period)}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  timePeriod === period
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {period === "YTD" && "YTD 2026"}
                {period === "Q2" && "Q2 2026"}
                {period === "MONTH" && "Bulan Ini"}
                {period === "12M" && "12 Bulan"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Hero 6 Executive KPI Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Card 1: Total Kas */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3 relative group hover:border-blue-500/50 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
              Kas & Setara Kas
            </span>
            <div className="p-2 rounded-xl bg-blue-950 text-blue-400 border border-blue-800">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-mono">
              {formatCompactIDR(metrics.totalCash)}
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">{formatIDR(metrics.totalCash)}</p>
          </div>
          <div className="pt-2 border-t border-slate-800/80 space-y-1 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <ArrowUpRight className="w-3.5 h-3.5" /> +{metrics.cashGrowthMoM}% MoM
              </span>
              <span className="text-slate-400 font-medium">Runway: {metrics.runwayMonths} Bln</span>
            </div>
            {/* Target Buffer progress */}
            <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
              <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: "82%" }}></div>
            </div>
          </div>
        </div>

        {/* Card 2: Pendapatan YTD */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3 relative group hover:border-emerald-500/50 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
              Pendapatan YTD
            </span>
            <div className="p-2 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-mono">
              {formatCompactIDR(metrics.revenueYtd)}
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">{formatIDR(metrics.revenueYtd)}</p>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[11px]">
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5" /> +{metrics.revenueGrowthYoY}% YoY
            </span>
            <span className="text-slate-400 font-medium">DSO: {metrics.dsoDays} Hari</span>
          </div>
        </div>

        {/* Card 3: Beban Operasional YTD */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3 relative group hover:border-rose-500/50 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
              Beban Operasional
            </span>
            <div className="p-2 rounded-xl bg-rose-950 text-rose-400 border border-rose-800">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-mono">
              {formatCompactIDR(metrics.expensesYtd)}
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">{formatIDR(metrics.expensesYtd)}</p>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[11px]">
            <span className="text-slate-400 font-medium">EBITDA Margin:</span>
            <span className="text-cyan-400 font-bold font-mono">33.1%</span>
          </div>
        </div>

        {/* Card 4: Laba Bersih */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3 relative group hover:border-amber-500/50 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
              Laba Bersih YTD
            </span>
            <div className="p-2 rounded-xl bg-amber-950 text-amber-400 border border-amber-800">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-mono">
              {formatCompactIDR(metrics.netProfitYtd)}
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Margin: {metrics.netProfitMargin}%</p>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[11px]">
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5" /> +19.8% YoY
            </span>
            <span className="text-amber-400 font-semibold">Tercapai</span>
          </div>
        </div>

        {/* Card 5: Piutang Usaha (AR) */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3 relative group hover:border-sky-500/50 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
              Piutang Usaha (AR)
            </span>
            <div className="p-2 rounded-xl bg-sky-950 text-sky-400 border border-sky-800">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-mono">
              {formatCompactIDR(totalUnpaidAmount)}
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">{unpaidInvoices.length} Faktur Pending</p>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[11px]">
            <button
              onClick={() => onNavigateTab("invoices")}
              className="text-sky-400 font-bold hover:underline flex items-center gap-1"
            >
              Tagih Faktur &rarr;
            </button>
            <span className="text-slate-500 font-medium">Avg: 18 Hari</span>
          </div>
        </div>

        {/* Card 6: Cadangan Pajak PPN/PPh */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3 relative group hover:border-purple-500/50 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
              Cadangan Pajak
            </span>
            <div className="p-2 rounded-xl bg-purple-950 text-purple-400 border border-purple-800">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-mono">
              {formatCompactIDR(420000000)}
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">PPN 11% & PPh 23 Terhitung</p>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[11px]">
            <span className="text-purple-400 font-bold">DJP Compliant</span>
            <span className="text-slate-400">Score: 100/100</span>
          </div>
        </div>
      </div>

      {/* Main Row: Cash Flow Chart Hub & AI Risk Audit Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Cash Flow & Revenue Trend Chart */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                <span>Tren Arus Kas & Proyeksi Finansial</span>
              </h2>
              <p className="text-xs text-slate-400">
                Histori Arus Kas Masuk vs Keluar + Proyeksi Otomatis AI (Juli - Oktober 2026)
              </p>
            </div>

            {/* Chart Mode Toggles */}
            <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl p-1 text-xs">
              <button
                onClick={() => setChartMode("cashflow")}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  chartMode === "cashflow"
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Area Tren
              </button>
              <button
                onClick={() => setChartMode("comparison")}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  chartMode === "comparison"
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Batang Komparasi
              </button>
              <button
                onClick={() => setChartMode("net")}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  chartMode === "net"
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Net Surplus
              </button>
            </div>
          </div>

          <div className="h-80 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              {chartMode === "cashflow" ? (
                <AreaChart data={enrichedChartData}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                  <YAxis
                    stroke="#64748b"
                    fontSize={11}
                    tickFormatter={(val) => `Rp ${(val / 1000000000).toFixed(1)}M`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      borderRadius: "14px",
                      fontSize: "12px",
                      color: "#fff",
                      boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.5)",
                    }}
                    formatter={(value: any) => [formatIDR(Number(value)), ""]}
                  />
                  <Area
                    type="monotone"
                    dataKey="income"
                    name="Kas Masuk (Inflow)"
                    stroke="#10b981"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorIncome)"
                  />
                  <Area
                    type="monotone"
                    dataKey="expense"
                    name="Kas Keluar (Outflow)"
                    stroke="#f43f5e"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorExpense)"
                  />
                </AreaChart>
              ) : chartMode === "comparison" ? (
                <BarChart data={enrichedChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                  <YAxis
                    stroke="#64748b"
                    fontSize={11}
                    tickFormatter={(val) => `Rp ${(val / 1000000000).toFixed(1)}M`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      borderRadius: "14px",
                      fontSize: "12px",
                    }}
                    formatter={(value: any) => [formatIDR(Number(value)), ""]}
                  />
                  <Legend />
                  <Bar dataKey="income" name="Kas Masuk" fill="#10b981" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="expense" name="Kas Keluar" fill="#f43f5e" radius={[6, 6, 0, 0]} />
                </BarChart>
              ) : (
                <LineChart data={enrichedChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                  <YAxis
                    stroke="#64748b"
                    fontSize={11}
                    tickFormatter={(val) => `Rp ${(val / 1000000000).toFixed(1)}M`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      borderRadius: "14px",
                      fontSize: "12px",
                    }}
                    formatter={(value: any) => [formatIDR(Number(value)), "Net Surplus"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="net"
                    name="Net Cash Surplus"
                    stroke="#38bdf8"
                    strokeWidth={3}
                    dot={{ fill: "#38bdf8", r: 5 }}
                  />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Chart Summary Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-xs border-t border-slate-800">
            <div className="flex items-center gap-2 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
              <div className="w-3 h-3 rounded-full bg-emerald-500 shrink-0"></div>
              <span className="text-slate-300">Rata-rata Arus Masuk: <strong>Rp 4.1 Miliar/bln</strong></span>
            </div>
            <div className="flex items-center gap-2 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
              <div className="w-3 h-3 rounded-full bg-rose-500 shrink-0"></div>
              <span className="text-slate-300">Rata-rata Pengeluaran: <strong>Rp 2.9 Miliar/bln</strong></span>
            </div>
            <div className="flex items-center gap-2 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
              <div className="w-3 h-3 rounded-full bg-cyan-400 shrink-0"></div>
              <span className="text-slate-300">Net Surplus Monthly: <strong className="text-emerald-400">+Rp 1.2 Miliar</strong></span>
            </div>
          </div>
        </div>

        {/* Right Col: AI Financial Health & Risk Assessment */}
        <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-2xl bg-gradient-to-br from-amber-500/20 to-blue-500/20 border border-amber-500/40 text-amber-300 shadow-md">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-white">Laporan Audit AI CFO</h3>
                  <p className="text-[11px] text-slate-400">Analisis Kepatuhan & Risiko Real-time</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-950 text-emerald-400 border border-emerald-700 shadow-sm">
                Skor {aiHealth.score}/100
              </span>
            </div>

            {/* Score progress bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-bold text-slate-400">
                <span>Kesehatan Finansial Perusahaan</span>
                <span className="text-emerald-400">Sangat Baik (Excellent)</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                <div className="bg-gradient-to-r from-blue-500 to-emerald-400 h-2 rounded-full" style={{ width: `${aiHealth.score}%` }}></div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800/80 italic">
              "{aiHealth.summary}"
            </p>

            {/* Key Strengths */}
            <div className="space-y-2">
              <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Kekuatan Utama Perusahaan
              </p>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {aiHealth.strengths.map((str, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-950/40 p-1.5 rounded-lg border border-slate-800/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Risk Factors */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <p className="text-[11px] font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                Catatan Risiko & Tindakan CFO
              </p>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {aiHealth.risks.map((risk, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-950/40 p-1.5 rounded-lg border border-slate-800/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab("ai-cfo")}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-900/60 to-indigo-900/60 hover:from-blue-800 hover:to-indigo-800 border border-blue-600/50 text-cyan-300 font-extrabold text-xs transition-all text-center shadow-lg flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Buka Smart AI CFO & Decision Engine &rarr;</span>
          </button>
        </div>
      </div>

      {/* Actionable AI Recommendations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {aiHealth.recommendations.map((rec, idx) => (
          <div key={idx} className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3 relative hover:border-cyan-500/50 transition-all flex flex-col justify-between">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-blue-900/80 text-cyan-300 font-extrabold text-xs flex items-center justify-center border border-blue-700">
                  {idx + 1}
                </span>
                <span className="text-xs font-bold text-slate-200">Rekomendasi Strategis AI</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-950 text-cyan-400 border border-cyan-800">
                High Impact
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-normal">{rec}</p>

            <button
              onClick={() => {
                showToast(`🚀 Rekomendasi #${idx + 1} diproses oleh AI Financial Engine.`);
                onNavigateTab("ai-cfo");
              }}
              className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1.5 pt-2 border-t border-slate-800/80"
            >
              <span>Eksekusi Rekomendasi Ini</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Bottom Section: Expense Structure & Recent Ledger Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Expense Category Donut Breakdown & Budget Variance */}
        <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-5 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                <PieChartIcon className="w-4 h-4 text-cyan-400" />
                <span>Struktur & Varians Anggaran</span>
              </h3>
              <span className="text-[11px] text-slate-400 font-medium">Realisasi YTD</span>
            </div>

            <div className="h-52 w-full relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={EXPENSE_CATEGORIES_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {EXPENSE_CATEGORIES_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      borderRadius: "12px",
                      fontSize: "12px",
                      color: "#fff",
                    }}
                    formatter={(value: any) => [formatIDR(Number(value)), ""]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-800 text-xs">
            {EXPENSE_CATEGORIES_DATA.map((cat) => {
              const usagePercent = Math.round((cat.value / cat.budget) * 100);
              return (
                <div key={cat.name} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }}></span>
                      <span className="text-slate-300 font-medium">{cat.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-slate-200 font-semibold">{formatCompactIDR(cat.value)}</span>
                      <span className="text-[10px] text-slate-400 font-mono">({usagePercent}%)</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="h-1.5 rounded-full"
                      style={{
                        width: `${Math.min(usagePercent, 100)}%`,
                        backgroundColor: cat.color,
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Transactions Buku Besar */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>Transaksi Buku Besar Terkini</span>
              </h3>
              <p className="text-xs text-slate-400">Diverifikasi secara otomatis oleh AI Fraud & DJP Compliance Filter</p>
            </div>

            <button
              onClick={() => onNavigateTab("transactions")}
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 shrink-0"
            >
              <span>Buka Semua Transaksi</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Search & Transaction Category Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950 p-2.5 rounded-2xl border border-slate-800">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Cari transaksi, vendor, atau kategori..."
                value={txSearchQuery}
                onChange={(e) => setTxSearchQuery(e.target.value)}
                className="w-full bg-slate-900 text-xs text-slate-200 pl-9 pr-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center gap-1 text-[11px] font-bold">
              <button
                onClick={() => setTxFilterType("ALL")}
                className={`px-2.5 py-1.5 rounded-lg transition-all ${
                  txFilterType === "ALL" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Semua
              </button>
              <button
                onClick={() => setTxFilterType("INCOME")}
                className={`px-2.5 py-1.5 rounded-lg transition-all ${
                  txFilterType === "INCOME" ? "bg-emerald-600 text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Pemasukan
              </button>
              <button
                onClick={() => setTxFilterType("EXPENSE")}
                className={`px-2.5 py-1.5 rounded-lg transition-all ${
                  txFilterType === "EXPENSE" ? "bg-rose-600 text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Pengeluaran
              </button>
            </div>
          </div>

          {/* Transactions Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider font-bold">
                  <th className="pb-3 px-3">Tanggal</th>
                  <th className="pb-3 px-3">Judul / Vendor</th>
                  <th className="pb-3 px-3">Kategori & Dept</th>
                  <th className="pb-3 px-3 text-right">Jumlah</th>
                  <th className="pb-3 px-3 text-center">Status</th>
                  <th className="pb-3 px-3 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredTransactions.slice(0, 6).map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-800/40 transition-colors group">
                    <td className="py-3 px-3 font-mono text-slate-400 whitespace-nowrap">
                      {formatDateIndo(tx.date)}
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <span>{tx.title}</span>
                        {tx.aiVerified && (
                          <span title="Diverifikasi AI Fraud Engine">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400">{tx.vendorOrClient} &bull; Ref: {tx.reference}</div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-slate-200">{tx.category}</div>
                      <div className="text-[10px] text-slate-400">{tx.department}</div>
                    </td>
                    <td
                      className={`py-3 px-3 text-right font-mono font-extrabold whitespace-nowrap ${
                        tx.type === "INCOME" ? "text-emerald-400" : "text-slate-200"
                      }`}
                    >
                      {tx.type === "INCOME" ? "+" : "-"} {formatIDR(tx.amount)}
                    </td>
                    <td className="py-3 px-3 text-center whitespace-nowrap">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${getStatusBadgeClass(tx.status)}`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center whitespace-nowrap">
                      <button
                        onClick={() => setSelectedTx(tx)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all"
                        title="Lihat Detail Transaksi"
                      >
                        <Eye className="w-3.5 h-3.5 text-cyan-400" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Transaction Detail Preview Modal */}
      {selectedTx && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-2xl bg-blue-950 text-blue-400 border border-blue-800">
                  <Receipt className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">Rincian Transaksi Buku Besar</h3>
                  <p className="text-xs text-slate-400 font-mono">ID: {selectedTx.reference}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedTx(null)}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Jumlah Transaksi</span>
                  <div className={`text-2xl font-extrabold font-mono mt-0.5 ${selectedTx.type === "INCOME" ? "text-emerald-400" : "text-white"}`}>
                    {selectedTx.type === "INCOME" ? "+" : "-"} {formatIDR(selectedTx.amount)}
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full font-bold ${getStatusBadgeClass(selectedTx.status)}`}>
                  {selectedTx.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-slate-400 text-[10px]">Judul Transaksi</span>
                  <div className="font-bold text-white mt-0.5">{selectedTx.title}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-slate-400 text-[10px]">Vendor / Client</span>
                  <div className="font-bold text-white mt-0.5">{selectedTx.vendorOrClient}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-slate-400 text-[10px]">Kategori</span>
                  <div className="font-bold text-white mt-0.5">{selectedTx.category}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-slate-400 text-[10px]">Departemen</span>
                  <div className="font-bold text-white mt-0.5">{selectedTx.department}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-slate-400 text-[10px]">Metode Pembayaran</span>
                  <div className="font-bold text-white mt-0.5">{selectedTx.paymentMethod}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-slate-400 text-[10px]">Pajak Terhitung (PPN/PPh)</span>
                  <div className="font-bold text-amber-400 mt-0.5">
                    PPN 11%: {formatIDR(selectedTx.amount * 0.11)}
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="text-[11px] text-emerald-200">
                  <strong>AI Audit Verification Passed:</strong> Transaksi telah divalidasi dengan invoice fisik dan rekening koran API Bank Mandiri.
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
              <button
                onClick={() => setSelectedTx(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs"
              >
                Tutup
              </button>
              <button
                onClick={() => {
                  setSelectedTx(null);
                  onNavigateTab("transactions");
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs"
              >
                Lihat di Buku Besar &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
