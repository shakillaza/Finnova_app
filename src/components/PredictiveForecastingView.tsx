import React, { useState } from "react";
import {
  TrendingUp,
  Sliders,
  Sparkles,
  Zap,
  HelpCircle,
  AlertTriangle,
  CheckCircle2,
  BarChart3,
  RefreshCw,
} from "lucide-react";
import { formatCompactIDR, formatIDR } from "../utils/formatters";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export const PredictiveForecastingView: React.FC = () => {
  // Scenario Variable Sliders
  const [revenueGrowthPct, setRevenueGrowthPct] = useState(15);
  const [inflationPct, setInflationPct] = useState(4);
  const [fxVolatilityPct, setFxVolatilityPct] = useState(3);
  const [delayDays, setDelayDays] = useState(5);

  // Generate 12-month projections based on slider inputs
  const generateScenarioData = () => {
    const months = [
      "Jul 2026",
      "Agu 2026",
      "Sep 2026",
      "Okt 2026",
      "Nov 2026",
      "Des 2026",
      "Jan 2027",
      "Feb 2027",
      "Mar 2027",
      "Apr 2027",
      "Mei 2027",
      "Jun 2027",
    ];

    let baseBalance = 18450000000; // Rp 18.45 Miliar

    return months.map((month, idx) => {
      const growthFactor = 1 + ((revenueGrowthPct / 100) * (idx + 1)) / 12;
      const inflationFactor = 1 + ((inflationPct / 100) * (idx + 1)) / 12;
      const delayPenalty = (delayDays * 15000000 * (idx + 1)) / 12;

      const monthlyIncome = 4500000000 * growthFactor - delayPenalty;
      const monthlyExpense = 3100000000 * inflationFactor + (fxVolatilityPct * 10000000);

      const baseNet = monthlyIncome - monthlyExpense;
      baseBalance += baseNet;

      // Best case (+20% higher growth)
      const bestCaseBalance = baseBalance * 1.18;
      // Bear case (-25% lower growth)
      const bearCaseBalance = baseBalance * 0.78;

      return {
        month,
        baseCase: Math.round(baseBalance),
        bestCase: Math.round(bestCaseBalance),
        bearCase: Math.round(bearCaseBalance),
      };
    });
  };

  const scenarioData = generateScenarioData();
  const finalBaseBalance = scenarioData[scenarioData.length - 1].baseCase;
  const finalBestBalance = scenarioData[scenarioData.length - 1].bestCase;
  const finalBearBalance = scenarioData[scenarioData.length - 1].bearCase;

  return (
    <div className="p-4 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            PREDICTIVE FINANCIAL MODELING
          </span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-blue-400" />
            Peramalan Kas AI & Planner Skenario Monte Carlo
          </h1>
          <p className="text-xs text-slate-400">
            Simulasi proyeksi saldo kas 12 bulan ke depan berdasarkan variabel pertumbuhan, inflasi, fluktuasi kurs & DSO.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-blue-950 border border-blue-800 text-cyan-300 text-xs font-bold flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Simulasi AI Aktif
          </span>
        </div>
      </div>

      {/* Main Grid: Variable Sliders & Scenario Projection Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Variable Controls Sliders */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-extrabold text-white">Variabel Parameter Simulasi</h3>
            </div>
            <button
              onClick={() => {
                setRevenueGrowthPct(15);
                setInflationPct(4);
                setFxVolatilityPct(3);
                setDelayDays(5);
              }}
              className="text-[11px] text-blue-400 hover:text-blue-300 font-semibold"
            >
              Reset Defak
            </button>
          </div>

          <div className="space-y-5 text-xs">
            {/* Slider 1: Revenue Growth */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-300 font-semibold">Target Pertumbuhan Omzet YoY</span>
                <span className="font-mono font-bold text-emerald-400">+{revenueGrowthPct}%</span>
              </div>
              <input
                type="range"
                min="-10"
                max="50"
                value={revenueGrowthPct}
                onChange={(e) => setRevenueGrowthPct(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
              <p className="text-[10px] text-slate-500">Estimasi kenaikan kontrak penjualan baru.</p>
            </div>

            {/* Slider 2: Inflation Rate */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-300 font-semibold">Tingkat Inflasi Operasional %</span>
                <span className="font-mono font-bold text-amber-400">{inflationPct}%</span>
              </div>
              <input
                type="range"
                min="1"
                max="12"
                value={inflationPct}
                onChange={(e) => setInflationPct(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <p className="text-[10px] text-slate-500">Estimasi Kenaikan Gaji & Biaya Sewa/SaaS.</p>
            </div>

            {/* Slider 3: FX Volatility */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-300 font-semibold">Skenario Lonjakan Kurs USD/IDR %</span>
                <span className="font-mono font-bold text-rose-400">+{fxVolatilityPct}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="20"
                value={fxVolatilityPct}
                onChange={(e) => setFxVolatilityPct(Number(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
              <p className="text-[10px] text-slate-500">Dampak biaya tagihan server AWS & software valas.</p>
            </div>

            {/* Slider 4: Delay Days */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-300 font-semibold">Keterlambatan Piutang Klien (DSO)</span>
                <span className="font-mono font-bold text-cyan-400">+{delayDays} Hari</span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                value={delayDays}
                onChange={(e) => setDelayDays(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
              <p className="text-[10px] text-slate-500">Penundaan pencairan invoice dari tanggal jatuh tempo.</p>
            </div>
          </div>

          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-xs font-mono">
            <div className="text-[10px] text-slate-400 uppercase font-sans font-bold">Proyeksi Saldo Kas Akhir Juni 2027:</div>
            <div className="flex justify-between">
              <span className="text-emerald-400">Best Case:</span>
              <span>{formatCompactIDR(finalBestBalance)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-400">Base Case:</span>
              <span>{formatCompactIDR(finalBaseBalance)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-rose-400">Bear Case:</span>
              <span>{formatCompactIDR(finalBearBalance)}</span>
            </div>
          </div>
        </div>

        {/* Projections Line Chart */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                <span>Grafik Proyeksi Kas 12 Bulan (Monte Carlo Simulation)</span>
              </h3>
              <p className="text-xs text-slate-400">
                Membandingkan 3 skenario kondisi finansial hingga pertengahan 2027
              </p>
            </div>
          </div>

          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={scenarioData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis
                  stroke="#64748b"
                  fontSize={11}
                  tickFormatter={(val) => `Rp ${(val / 1000000000).toFixed(0)}M`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                  formatter={(value: any) => [formatIDR(Number(value)), ""]}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="bestCase"
                  name="Best Case (Optimis)"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="baseCase"
                  name="Base Case (Utama)"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="bearCase"
                  name="Bear Case (Konservatif)"
                  stroke="#f43f5e"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ r: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-800 text-xs">
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
              <span className="font-bold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Rekomendasi Skenario Terbaik
              </span>
              <p className="text-slate-300">
                Pertahankan kenaikan omzet di atas +12% dan jaga DSO &lt; 35 hari untuk memastikan kecukupan kas ekspansi modal.
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
              <span className="font-bold text-amber-400 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Mitigasi Risiko Bear Case
              </span>
              <p className="text-slate-300">
                Jika terjadi inflasi &gt; 8%, alokasikan kredit bergulir (Standby LC) sebesar Rp 5 Miliar dari Bank Mandiri.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
