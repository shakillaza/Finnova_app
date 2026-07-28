import React, { useState } from "react";
import {
  PieChart,
  Download,
  Printer,
  FileSpreadsheet,
  CheckCircle2,
  Building,
  TrendingUp,
  DollarSign,
  Scale,
  Calendar,
} from "lucide-react";
import { CompanyMetrics } from "../types";
import { formatIDR } from "../utils/formatters";

interface ReportsViewProps {
  metrics: CompanyMetrics;
}

export const ReportsView: React.FC<ReportsViewProps> = ({ metrics }) => {
  const [activeTab, setActiveTab] = useState<"income" | "balance" | "cashflow" | "tax">("income");

  const handlePrint = () => {
    window.print();
  };

  const handleExportSim = (format: string) => {
    alert(`Laporan ${activeTab.toUpperCase()} berhasil diekspor dalam format .${format}`);
  };

  return (
    <div className="p-4 lg:p-8 space-y-6 max-w-[1600px] mx-auto print:p-0 print:bg-white print:text-black">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            FINANCIAL REPORTING CENTER
          </span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <PieChart className="w-6 h-6 text-blue-400" />
            Laporan Keuangan Resmi & Pajak Perusahaan
          </h1>
          <p className="text-xs text-slate-400">
            Penyusunan laporan standar PSAK / IFRS untuk audit independen, RUPS & pelaporan SPT PPh Badan.
          </p>
        </div>

        {/* Export Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold text-xs transition-colors"
          >
            <Printer className="w-4 h-4 text-cyan-400" />
            <span>Cetak PDF</span>
          </button>

          <button
            onClick={() => handleExportSim("xlsx")}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-950 hover:bg-emerald-900 border border-emerald-800 text-emerald-300 font-semibold text-xs transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Ekspor Excel (.xlsx)</span>
          </button>
        </div>
      </div>

      {/* Report Tabs */}
      <div className="flex items-center bg-slate-900 border border-slate-800 rounded-2xl p-1 text-xs print:hidden overflow-x-auto">
        <button
          onClick={() => setActiveTab("income")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all shrink-0 ${
            activeTab === "income"
              ? "bg-blue-600 text-white shadow-md"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>1. Laba Rugi (P&L)</span>
        </button>

        <button
          onClick={() => setActiveTab("balance")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all shrink-0 ${
            activeTab === "balance"
              ? "bg-blue-600 text-white shadow-md"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Scale className="w-4 h-4" />
          <span>2. Neraca (Balance Sheet)</span>
        </button>

        <button
          onClick={() => setActiveTab("cashflow")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all shrink-0 ${
            activeTab === "cashflow"
              ? "bg-blue-600 text-white shadow-md"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>3. Arus Kas (Cash Flow)</span>
        </button>

        <button
          onClick={() => setActiveTab("tax")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all shrink-0 ${
            activeTab === "tax"
              ? "bg-blue-600 text-white shadow-md"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Building className="w-4 h-4" />
          <span>4. SPT Pajak Badan (DJP)</span>
        </button>
      </div>

      {/* Formatted Report Sheet */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 lg:p-10 shadow-2xl space-y-6">
        {/* Company Letterhead Header */}
        <div className="border-b border-slate-800 pb-6 flex flex-col sm:flex-row items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-white">PT FINNOVA SOLUSI TEKNOLOGI TBK</h2>
            <p className="text-xs text-slate-400">Gedung Treasury Tower Lt. 38, SCBD Jakarta Selatan</p>
            <p className="text-xs text-slate-400">NPWP: 01.345.678.9-011.000 | NIB: 912000123901</p>
          </div>

          <div className="text-right sm:text-right font-mono text-xs">
            <span className="px-2.5 py-1 rounded-full bg-blue-950 text-cyan-300 border border-blue-800 font-bold">
              AUDITED FINANCIAL STATEMENT
            </span>
            <p className="text-slate-400 mt-2">Periode: Berakhir 31 Juli 2026</p>
            <p className="text-slate-500 text-[10px]">Mata Uang: Rupiah (IDR)</p>
          </div>
        </div>

        {/* Report Content Switcher */}
        {activeTab === "income" && (
          <div className="space-y-4 text-xs font-mono">
            <h3 className="text-sm font-bold text-cyan-400 uppercase font-sans">
              LAPORAN LABA RUGI KONSOLIDASI (INCOME STATEMENT)
            </h3>

            <div className="divide-y divide-slate-800 text-slate-300">
              <div className="py-2.5 flex justify-between font-bold text-white text-sm">
                <span>PENDAPATAN USAMA (REVENUE)</span>
                <span>{formatIDR(metrics.revenueYtd)}</span>
              </div>
              <div className="py-2 pl-4 flex justify-between text-slate-400">
                <span>- Beban Pokok Pendapatan (COGS)</span>
                <span>({formatIDR(metrics.revenueYtd * 0.32)})</span>
              </div>

              <div className="py-2.5 flex justify-between font-bold text-emerald-400">
                <span>LABA KOTOR (GROSS PROFIT)</span>
                <span>{formatIDR(metrics.revenueYtd * 0.68)}</span>
              </div>

              <div className="py-2 pl-4 flex justify-between text-slate-400">
                <span>- Beban Penjualan & Pemasaran</span>
                <span>({formatIDR(2500000000)})</span>
              </div>
              <div className="py-2 pl-4 flex justify-between text-slate-400">
                <span>- Beban Umum & Administrasi</span>
                <span>({formatIDR(3200000000)})</span>
              </div>
              <div className="py-2 pl-4 flex justify-between text-slate-400">
                <span>- Beban Payroll & Kompensasi SDM</span>
                <span>({formatIDR(18500000000)})</span>
              </div>

              <div className="py-2.5 flex justify-between font-bold text-cyan-400">
                <span>EBITDA</span>
                <span>{formatIDR(metrics.ebitda)}</span>
              </div>

              <div className="py-2 pl-4 flex justify-between text-slate-400">
                <span>- Depresiasi & Amortisasi AI Core</span>
                <span>({formatIDR(1200000000)})</span>
              </div>

              <div className="py-2.5 flex justify-between font-bold text-amber-400">
                <span>LABA SEBELUM PAJAK (EBT)</span>
                <span>{formatIDR(13000000000)}</span>
              </div>

              <div className="py-2 pl-4 flex justify-between text-slate-400">
                <span>- Estimasi PPh Badan (22%)</span>
                <span>({formatIDR(1400000000)})</span>
              </div>

              <div className="py-3 flex justify-between font-extrabold text-white text-base bg-slate-950 px-4 rounded-xl border border-slate-800">
                <span>LABA BERSIH TAHUN BERJALAN (NET PROFIT)</span>
                <span className="text-emerald-400">{formatIDR(metrics.netProfitYtd)}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "balance" && (
          <div className="space-y-4 text-xs font-mono">
            <h3 className="text-sm font-bold text-cyan-400 uppercase font-sans">
              LAPORAN POSISI KEUANGAN (NERACA / BALANCE SHEET)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-slate-300">
              {/* Assets Side */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                <div className="font-bold text-white uppercase text-xs font-sans pb-2 border-b border-slate-800">
                  ASET (ASSETS)
                </div>
                <div className="flex justify-between">
                  <span>Kas & Setara Kas:</span>
                  <span className="text-emerald-400">{formatIDR(metrics.totalCash)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Piutang Usaha (AR):</span>
                  <span>{formatIDR(4500000000)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Aset Tetap & Server Cloud:</span>
                  <span>{formatIDR(12800000000)}</span>
                </div>
                <div className="pt-3 border-t border-slate-800 flex justify-between font-bold text-white text-sm">
                  <span>TOTAL ASET:</span>
                  <span className="text-cyan-400">{formatIDR(metrics.totalCash + 17300000000)}</span>
                </div>
              </div>

              {/* Liabilities & Equity */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                <div className="font-bold text-white uppercase text-xs font-sans pb-2 border-b border-slate-800">
                  LIABILITAS & EKUITAS
                </div>
                <div className="flex justify-between">
                  <span>Utang Usaha Vendor:</span>
                  <span className="text-rose-400">{formatIDR(2100000000)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Kewajiban Pajak PPN & PPh:</span>
                  <span className="text-amber-400">{formatIDR(850000000)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Modal Disetor Pemegang Saham:</span>
                  <span>{formatIDR(20000000000)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Saldo Laba Ditahan (Retained Earnings):</span>
                  <span>{formatIDR(12800000000)}</span>
                </div>
                <div className="pt-3 border-t border-slate-800 flex justify-between font-bold text-white text-sm">
                  <span>TOTAL LIABILITAS & EKUITAS:</span>
                  <span className="text-cyan-400">{formatIDR(metrics.totalCash + 17300000000)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "cashflow" && (
          <div className="space-y-4 text-xs font-mono">
            <h3 className="text-sm font-bold text-cyan-400 uppercase font-sans">
              LAPORAN ARUS KAS (CASH FLOW STATEMENT)
            </h3>

            <div className="divide-y divide-slate-800 text-slate-300">
              <div className="py-2.5 font-bold text-white font-sans">ARUS KAS DARI AKTIVITAS OPERASIONAL</div>
              <div className="py-2 pl-4 flex justify-between">
                <span>Penerimaan Kas dari Pelanggan Enterprise</span>
                <span className="text-emerald-400">+{formatIDR(41200000000)}</span>
              </div>
              <div className="py-2 pl-4 flex justify-between">
                <span>Pembayaran ke Vendor & Operasional Cloud</span>
                <span className="text-rose-400">({formatIDR(28500000000)})</span>
              </div>

              <div className="py-2.5 font-bold text-white font-sans">ARUS KAS DARI AKTIVITAS INVESTASI</div>
              <div className="py-2 pl-4 flex justify-between">
                <span>Pengembangan Perangkat Lunak AI Lokal</span>
                <span className="text-rose-400">({formatIDR(1200000000)})</span>
              </div>

              <div className="py-3 flex justify-between font-extrabold text-white text-sm bg-slate-950 px-4 rounded-xl border border-slate-800">
                <span>KENAIKAN BERSIH KAS & SETARA KAS</span>
                <span className="text-emerald-400">+{formatIDR(11500000000)}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "tax" && (
          <div className="space-y-4 text-xs font-mono">
            <h3 className="text-sm font-bold text-amber-400 uppercase font-sans flex items-center gap-2">
              <Building className="w-4 h-4" />
              <span>RINGKASAN KETENTUAN SPT PPh BADAN & PPN INTEGRASI DJP</span>
            </h3>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3 font-sans">
              <div className="flex items-center justify-between text-emerald-400 font-bold">
                <span>STATUS E-FAKTUR DJP ONLINE: CONNECTED & VALIDATED</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <p className="text-slate-300 leading-relaxed">
                Seluruh faktur keluaran PPN 11% dan bukti potong PPh Pasal 23/21 telah disinkronkan langsung ke e-Faktur web DJP Online.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
