import React, { useState, useEffect } from "react";
import {
  Building2,
  Sparkles,
  Monitor,
  Tablet,
  Smartphone,
  Plus,
  FileText,
  Bot,
  RefreshCw,
  Bell,
  ChevronDown,
  Globe,
  CheckCircle2,
  Menu,
} from "lucide-react";
import { DeviceViewMode, ActiveTab } from "../types";
import { formatIDR } from "../utils/formatters";

interface HeaderProps {
  deviceMode: DeviceViewMode;
  setDeviceMode: (mode: DeviceViewMode) => void;
  onNavigate: (tab: ActiveTab) => void;
  onOpenNewTx: () => void;
  onOpenNewInvoice: () => void;
  onOpenAIChat: () => void;
  notificationCount: number;
  onToggleMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  deviceMode,
  setDeviceMode,
  onNavigate,
  onOpenNewTx,
  onOpenNewInvoice,
  onOpenAIChat,
  notificationCount,
  onToggleMobileMenu,
}) => {
  const [fxRates, setFxRates] = useState<{ USD: number; EUR: number; SGD: number }>({
    USD: 16250,
    EUR: 17620,
    SGD: 12180,
  });
  const [isUpdatingFx, setIsUpdatingFx] = useState(false);
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState("PT FinNova Solusi Teknologi Tbk");

  // Fetch FX rates live from server
  const fetchFxRates = async () => {
    setIsUpdatingFx(true);
    try {
      const res = await fetch("/api/fx/rates");
      const data = await res.json();
      if (data.success && data.rates) {
        setFxRates({
          USD: Math.round(data.rates.USD),
          EUR: Math.round(data.rates.EUR),
          SGD: Math.round(data.rates.SGD),
        });
      }
    } catch {
      // Fallback stays
    } finally {
      setTimeout(() => setIsUpdatingFx(false), 600);
    }
  };

  useEffect(() => {
    fetchFxRates();
    const interval = setInterval(fetchFxRates, 25000); // refresh FX every 25s
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-6 py-3 transition-all">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Left Side: Brand Logo & Company Selector */}
        <div className="flex items-center justify-between lg:justify-start gap-4">
          <div className="flex items-center gap-3">
            {/* Mobile Hamburger Drawer Trigger */}
            <button
              onClick={onToggleMobileMenu}
              className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              title="Buka Menu Navigasi"
            >
              <Menu className="w-5 h-5 text-blue-400" />
            </button>

            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 p-0.5 shadow-lg shadow-blue-500/20 flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Building2 className="w-5 h-5 text-cyan-400" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-cyan-300">
                  FinNova
                </span>
                <span className="text-[10px] font-semibold tracking-wider px-2 py-0.5 rounded-full bg-blue-950/80 text-cyan-300 border border-blue-700/50 uppercase">
                  Enterprise AI
                </span>
              </div>
              <div className="relative">
                <button
                  onClick={() => setCompanyDropdownOpen(!companyDropdownOpen)}
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 font-medium transition-colors"
                >
                  <span className="truncate max-w-[200px]">{selectedCompany}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {companyDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50 p-1.5 space-y-1">
                    {[
                      "PT FinNova Solusi Teknologi Tbk",
                      "FinNova Global Treasury Pte Ltd (SGD)",
                      "PT FinNova Digital Service (Subsidiary)",
                    ].map((comp) => (
                      <button
                        key={comp}
                        onClick={() => {
                          setSelectedCompany(comp);
                          setCompanyDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                          selectedCompany === comp
                            ? "bg-blue-600/20 text-blue-400 font-medium border border-blue-500/30"
                            : "text-slate-300 hover:bg-slate-800/80"
                        }`}
                      >
                        <span className="truncate">{comp}</span>
                        {selectedCompany === comp && <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Live FX Rate Ticker for Mobile/Desktop */}
          <div className="hidden sm:flex items-center gap-2 bg-slate-900/80 border border-slate-800 rounded-full px-3 py-1 text-[11px]">
            <Globe className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span className="text-slate-400 font-medium">FX Live:</span>
            <div className="flex items-center gap-2 text-slate-200 font-semibold font-mono">
              <span>USD {formatIDR(fxRates.USD).replace("Rp", "").trim()}</span>
              <span className="text-slate-600">|</span>
              <span>EUR {formatIDR(fxRates.EUR).replace("Rp", "").trim()}</span>
              <span className="text-slate-600">|</span>
              <span>SGD {formatIDR(fxRates.SGD).replace("Rp", "").trim()}</span>
            </div>
            <button
              onClick={fetchFxRates}
              title="Refresh FX"
              className="ml-1 text-slate-500 hover:text-cyan-400 transition-colors"
            >
              <RefreshCw className={`w-3 h-3 ${isUpdatingFx ? "animate-spin text-cyan-400" : ""}`} />
            </button>
          </div>
        </div>

        {/* Center / Right Controls: Device Mode Switcher & Quick Actions */}
        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
          {/* Multi-Device Native View Switcher */}
          <div className="flex items-center bg-slate-900/90 border border-slate-800/80 rounded-xl p-1 shadow-inner">
            <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 px-2 hidden xl:inline">
              Tampilan:
            </span>
            <button
              onClick={() => setDeviceMode("desktop")}
              title="Tampilan PC / Widescreen Laptop"
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                deviceMode === "desktop"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PC / Desktop</span>
            </button>

            <button
              onClick={() => setDeviceMode("tablet")}
              title="Tampilan Tablet (iPad / Android Tablet)"
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                deviceMode === "tablet"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tablet</span>
            </button>

            <button
              onClick={() => setDeviceMode("mobile-android")}
              title="Tampilan Native Android View"
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                deviceMode === "mobile-android"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Android</span>
            </button>

            <button
              onClick={() => setDeviceMode("mobile-ios")}
              title="Tampilan Native iOS iPhone View"
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                deviceMode === "mobile-ios"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">iOS</span>
            </button>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenAIChat}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/20 via-blue-600/20 to-cyan-500/20 border border-amber-500/40 text-amber-300 hover:border-amber-400 text-xs font-semibold shadow-lg shadow-amber-500/10 transition-all active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
              <span>AI CFO</span>
            </button>

            <button
              onClick={onOpenNewTx}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all active:scale-95"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-400" />
              <span>Transaksi</span>
            </button>

            <button
              onClick={onOpenNewInvoice}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/25 transition-all active:scale-95"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Faktur Baru</span>
            </button>

            {/* Notification Bell */}
            <button
              onClick={() => onNavigate("dashboard")}
              className="relative p-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 transition-colors"
            >
              <Bell className="w-4 h-4" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-bounce">
                  {notificationCount}
                </span>
              )}
            </button>

            {/* CFO Profile Avatar */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 border border-blue-400/30 flex items-center justify-center font-bold text-xs text-white shadow-md">
                MH
              </div>
              <div className="hidden xl:block text-left">
                <p className="text-xs font-bold text-slate-100">Marcus Hartono, SE.</p>
                <p className="text-[10px] text-cyan-400 font-medium">Chief Financial Officer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
