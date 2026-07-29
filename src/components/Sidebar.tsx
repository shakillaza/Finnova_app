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
  Layers,
  Zap,
  X,
  Building2,
} from "lucide-react";
import { ActiveTab } from "../types";

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  unpaidInvoicesCount: number;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

interface MenuSection {
  title: string;
  items: {
    id: ActiveTab;
    label: string;
    subLabel: string;
    icon: React.ElementType;
    isAi?: boolean;
    badge?: string;
  }[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  unpaidInvoicesCount,
  isMobileOpen = false,
  onCloseMobile,
}) => {
  const handleTabClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  const menuSections: MenuSection[] = [
    {
      title: "UTAMA & EXECUTIVE",
      items: [
        {
          id: "dashboard",
          label: "Ringkasan Eksekutif",
          subLabel: "Dashboard & KPI Utama",
          icon: LayoutDashboard,
        },
      ],
    },
    {
      title: "OPERASIONAL KEUANGAN",
      items: [
        {
          id: "transactions",
          label: "Buku Besar & Transaksi",
          subLabel: "Arus Kas, Gaji & Beban",
          icon: Receipt,
        },
        {
          id: "invoices",
          label: "Faktur & Penagihan",
          subLabel: "E-Faktur & Tagihan Klien",
          icon: FileSpreadsheet,
          badge: unpaidInvoicesCount > 0 ? `${unpaidInvoicesCount} Unpaid` : undefined,
        },
      ],
    },
    {
      title: "AI & PERAMALAN CERDAS",
      items: [
        {
          id: "ai-cfo",
          label: "AI CFO & Audit",
          subLabel: "Asisten & Audit Faktur AI",
          icon: Bot,
          isAi: true,
        },
        {
          id: "forecasting",
          label: "Peramalan & Skenario",
          subLabel: "Predictive Cash Flow & Monte Carlo",
          icon: TrendingUp,
        },
      ],
    },
    {
      title: "INTEGRASI & LAPORAN",
      items: [
        {
          id: "integrations",
          label: "Integrasi API Hub",
          subLabel: "Bank, Payment, DJP & FX Stream",
          icon: Cpu,
        },
        {
          id: "reports",
          label: "Laporan Keuangan",
          subLabel: "Laba Rugi, Neraca & SPT Pajak",
          icon: PieChart,
        },
        {
          id: "settings",
          label: "Pengaturan & Keamanan",
          subLabel: "Otorisasi & Audit Trail",
          icon: ShieldAlert,
        },
      ],
    },
  ];

  const sidebarContent = (
    <aside className="w-72 max-w-[85vw] h-full bg-slate-950/98 border-r border-slate-800/80 p-4 flex flex-col justify-between shrink-0 overflow-y-auto">
      <div className="space-y-5">
        {/* Mobile Header Close Button */}
        <div className="flex lg:hidden items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
              FN
            </div>
            <span className="font-extrabold text-sm text-white">Menu FinNova</span>
          </div>
          <button
            onClick={onCloseMobile}
            className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Menu Sections */}
        {menuSections.map((section, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="px-3 pt-2 pb-1">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500/90 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500/60"></span>
                {section.title}
              </p>
            </div>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`w-full group text-left px-3 py-2.5 rounded-xl transition-all flex items-center justify-between border ${
                      isActive
                        ? item.isAi
                          ? "bg-gradient-to-r from-amber-500/20 via-blue-900/40 to-slate-900 text-amber-200 border-amber-500/50 shadow-lg shadow-amber-500/10 font-bold"
                          : "bg-gradient-to-r from-blue-900/60 via-indigo-950/50 to-slate-900 text-white border-blue-500/50 shadow-lg shadow-blue-500/10 font-bold"
                        : "text-slate-400 hover:text-slate-100 hover:bg-slate-900/80 border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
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
                        className={`w-3.5 h-3.5 transition-transform shrink-0 ${
                          isActive
                            ? "text-blue-400 translate-x-0.5"
                            : "text-slate-600 opacity-0 group-hover:opacity-100"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* AI Health Summary Card at Sidebar Bottom */}
      <div className="mt-6 p-3.5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/60 border border-blue-900/40 shadow-xl space-y-2">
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
          onClick={() => handleTabClick("ai-cfo")}
          className="w-full text-center py-1.5 rounded-lg bg-blue-900/40 hover:bg-blue-800/50 border border-blue-700/40 text-blue-300 text-[11px] font-semibold transition-colors flex items-center justify-center gap-1.5"
        >
          <Zap className="w-3 h-3 text-amber-300" />
          <span>Lihat Rekomendasi AI &rarr;</span>
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block shrink-0">
        {sidebarContent}
      </div>

      {/* Mobile Drawer Slide-over */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          ></div>

          {/* Drawer Container */}
          <div className="relative z-10 h-full animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

