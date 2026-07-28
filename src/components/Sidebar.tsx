import React from "react";
import {
  LayoutDashboard,
  Receipt,
  FileSpreadsheet,
  Bot,
  TrendingUp,
  Cpu,
  PieChart,
  ShieldAlert,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { ActiveTab } from "../types";

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  unpaidInvoicesCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  unpaidInvoicesCount,
}) => {
  const menuItems = [
    {
      id: "dashboard" as ActiveTab,
      label: "Ringkasan Eksekutif",
      subLabel: "Dashboard & KPI Utama",
      icon: LayoutDashboard,
    },
    {
      id: "transactions" as ActiveTab,
      label: "Buku Besar & Transaksi",
      subLabel: "Arus Kas, Gaji & Beban",
      icon: Receipt,
    },
    {
      id: "invoices" as ActiveTab,
      label: "Faktur & Penagihan",
      subLabel: "E-Faktur & Tagihan Klien",
      icon: FileSpreadsheet,
      badge: unpaidInvoicesCount > 0 ? `${unpaidInvoicesCount} Unpaid` : undefined,
    },
    {
      id: "ai-cfo" as ActiveTab,
      label: "AI CFO & Audit",
      subLabel: "Asisten & Audit Faktur AI",
      icon: Bot,
      isAi: true,
    },
    {
      id: "forecasting" as ActiveTab,
      label: "Peramalan & Skenario",
      subLabel: "Predictive Cash Flow & Monte Carlo",
      icon: TrendingUp,
    },
    {
      id: "integrations" as ActiveTab,
      label: "Integrasi API Hub",
      subLabel: "Bank, Payment, DJP & FX Stream",
      icon: Cpu,
    },
    {
      id: "reports" as ActiveTab,
      label: "Laporan Keuangan",
      subLabel: "Laba Rugi, Neraca & SPT Pajak",
      icon: PieChart,
    },
    {
      id: "settings" as ActiveTab,
      label: "Pengaturan & Keamanan",
      subLabel: "Otorisasi & Audit Trail",
      icon: ShieldAlert,
    },
  ];

  return (
    <aside className="w-full lg:w-72 bg-slate-950/95 border-r border-slate-800/80 p-4 flex flex-col justify-between shrink-0">
      <div className="space-y-6">
        {/* Navigation Category Label */}
        <div className="px-2">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            FINNOVA CORE MENU
          </p>
        </div>

        {/* Menu Items */}
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full group text-left px-3.5 py-3 rounded-xl transition-all flex items-center justify-between border ${
                  isActive
                    ? item.isAi
                      ? "bg-gradient-to-r from-amber-500/20 via-blue-900/40 to-slate-900 text-amber-200 border-amber-500/50 shadow-lg shadow-amber-500/10 font-bold"
                      : "bg-gradient-to-r from-blue-900/60 via-indigo-950/50 to-slate-900 text-white border-blue-500/50 shadow-lg shadow-blue-500/10 font-bold"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-900/80 border-transparent"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                      isActive
                        ? item.isAi
                          ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                          : "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                        : "bg-slate-900 text-slate-400 border border-slate-800 group-hover:text-slate-200"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="min-w-0 text-left">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs truncate">{item.label}</span>
                      {item.isAi && (
                        <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
                      )}
                    </div>
                    <p className="text-[10px] text-slate-500 font-normal truncate mt-0.5">
                      {item.subLabel}
                    </p>
                  </div>
                </div>

                {item.badge ? (
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-rose-950 text-rose-400 border border-rose-800/50">
                    {item.badge}
                  </span>
                ) : (
                  <ChevronRight
                    className={`w-4 h-4 transition-transform shrink-0 ${
                      isActive ? "text-blue-400 translate-x-0.5" : "text-slate-600 opacity-0 group-hover:opacity-100"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* AI Health Summary Card at Sidebar Bottom */}
      <div className="mt-8 p-3.5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/60 border border-blue-900/40 shadow-xl space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-bold text-slate-200">FinNova Health AI</span>
          </div>
          <span className="text-xs font-extrabold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-800">
            92 / 100
          </span>
        </div>

        <p className="text-[11px] text-slate-400 leading-relaxed">
          Arus kas sehat, likuiditas aman 14.5 bulan. 1 klaim penagihan disarankan ditindaklanjuti.
        </p>

        <button
          onClick={() => setActiveTab("ai-cfo")}
          className="w-full text-center py-1.5 rounded-lg bg-blue-900/40 hover:bg-blue-800/50 border border-blue-700/40 text-blue-300 text-[11px] font-semibold transition-colors"
        >
          Lihat Rekomendasi AI &rarr;
        </button>
      </div>
    </aside>
  );
};
