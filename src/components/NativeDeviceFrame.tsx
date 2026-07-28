import React, { useState, useEffect } from "react";
import { DeviceViewMode } from "../types";
import { Wifi, Signal, Battery, Camera, Volume2, ShieldCheck, Smartphone } from "lucide-react";

interface NativeDeviceFrameProps {
  deviceMode: DeviceViewMode;
  children: React.ReactNode;
}

export const NativeDeviceFrame: React.FC<NativeDeviceFrameProps> = ({ deviceMode, children }) => {
  const [timeString, setTimeString] = useState("09:41");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  if (deviceMode === "desktop") {
    return <div className="w-full min-h-screen bg-slate-950 text-slate-100">{children}</div>;
  }

  // Tablet View
  if (deviceMode === "tablet") {
    return (
      <div className="w-full min-h-screen bg-slate-950 py-8 px-4 flex flex-col items-center justify-start overflow-x-auto">
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full px-4 py-1.5 text-xs text-slate-300 font-medium">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Mode iPad Pro 12.9" - Enterprise App View</span>
          </div>
        </div>

        {/* Tablet Frame */}
        <div className="w-full max-w-[1024px] bg-slate-900 border-[12px] border-slate-800 rounded-[36px] shadow-2xl shadow-blue-950/50 overflow-hidden relative border-t-[16px]">
          {/* Top Camera & Sensor */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-slate-950 border border-slate-800 z-50 flex items-center justify-center">
            <div className="w-1 h-1 rounded-full bg-blue-900"></div>
          </div>

          {/* Status Bar */}
          <div className="bg-slate-950 px-6 py-2 flex items-center justify-between text-xs text-slate-400 font-mono border-b border-slate-800/60 z-40">
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-200">{timeString}</span>
              <span className="text-[10px] bg-blue-950 text-cyan-400 border border-blue-800/50 px-1.5 py-0.5 rounded">
                iPadOS 18
              </span>
            </div>

            <div className="flex items-center gap-3 text-slate-300">
              <Signal className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-[11px] font-semibold">5G Enterprise</span>
              <Wifi className="w-3.5 h-3.5" />
              <div className="flex items-center gap-1 font-sans text-[11px] font-semibold">
                <span>98%</span>
                <Battery className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
              </div>
            </div>
          </div>

          {/* Tablet Screen Content Scrollable */}
          <div className="max-h-[820px] overflow-y-auto bg-slate-950 text-slate-100 custom-scrollbar">
            {children}
          </div>

          {/* Bottom Bar Indicator */}
          <div className="bg-slate-950 py-2 flex justify-center border-t border-slate-900">
            <div className="w-36 h-1 rounded-full bg-slate-600/60"></div>
          </div>
        </div>
      </div>
    );
  }

  // Mobile Android
  if (deviceMode === "mobile-android") {
    return (
      <div className="w-full min-h-screen bg-slate-950 py-8 px-4 flex flex-col items-center justify-start overflow-x-auto">
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full px-4 py-1.5 text-xs text-slate-300 font-medium">
            <Smartphone className="w-4 h-4 text-emerald-400" />
            <span>Mode Mobile Native View - Android Galaxy S24 Ultra</span>
          </div>
        </div>

        {/* Phone Frame */}
        <div className="w-[390px] bg-slate-900 border-[10px] border-slate-800 rounded-[48px] shadow-2xl shadow-blue-950/60 overflow-hidden relative">
          {/* Punch Hole Camera */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-slate-950 border border-slate-800 z-50 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-950"></div>
          </div>

          {/* Android Status Bar */}
          <div className="bg-slate-950 pt-3.5 pb-2 px-6 flex items-center justify-between text-xs text-slate-300 font-mono border-b border-slate-900 z-40">
            <span className="font-bold text-slate-100">{timeString}</span>
            <div className="flex items-center gap-2 text-slate-300">
              <span className="text-[10px] font-bold text-emerald-400">5G+</span>
              <Signal className="w-3.5 h-3.5 text-emerald-400" />
              <Wifi className="w-3.5 h-3.5 text-slate-200" />
              <Battery className="w-4 h-4 text-emerald-400 fill-emerald-400/30" />
            </div>
          </div>

          {/* App Body Scrollable */}
          <div className="max-h-[760px] overflow-y-auto bg-slate-950 text-slate-100 custom-scrollbar">
            {children}
          </div>

          {/* Android Navigation Pill */}
          <div className="bg-slate-950 py-2.5 flex justify-center border-t border-slate-900">
            <div className="w-28 h-1 rounded-full bg-slate-500"></div>
          </div>
        </div>
      </div>
    );
  }

  // Mobile iOS (iPhone 16 Pro Max)
  return (
    <div className="w-full min-h-screen bg-slate-950 py-8 px-4 flex flex-col items-center justify-start overflow-x-auto">
      <div className="text-center mb-4">
        <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full px-4 py-1.5 text-xs text-slate-300 font-medium">
          <Smartphone className="w-4 h-4 text-cyan-400" />
          <span>Mode Mobile Native View - iOS iPhone 16 Pro Max</span>
        </div>
      </div>

      {/* iPhone Frame */}
      <div className="w-[393px] bg-slate-900 border-[11px] border-slate-800 rounded-[52px] shadow-2xl shadow-indigo-950/70 overflow-hidden relative">
        {/* Dynamic Island */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-6 rounded-full bg-slate-950 border border-slate-800/80 z-50 flex items-center justify-between px-2.5 shadow-md">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800"></div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[9px] text-cyan-400 font-bold tracking-tight">FinNova AI</span>
          </div>
        </div>

        {/* iOS Status Bar */}
        <div className="bg-slate-950 pt-3 pb-2 px-7 flex items-center justify-between text-xs text-slate-300 font-mono z-40 border-b border-slate-900">
          <span className="font-bold text-slate-100 text-[13px]">{timeString}</span>
          <div className="flex items-center gap-2 text-slate-300">
            <Signal className="w-3.5 h-3.5 text-cyan-400" />
            <Wifi className="w-3.5 h-3.5 text-slate-200" />
            <div className="w-6 h-3 rounded-sm border border-slate-400 p-0.5 flex items-center">
              <div className="w-full h-full bg-emerald-400 rounded-2xs"></div>
            </div>
          </div>
        </div>

        {/* Screen Content */}
        <div className="max-h-[780px] overflow-y-auto bg-slate-950 text-slate-100 custom-scrollbar">
          {children}
        </div>

        {/* iPhone Home Bar */}
        <div className="bg-slate-950 py-3 flex justify-center border-t border-slate-900">
          <div className="w-36 h-1 rounded-full bg-slate-300/80"></div>
        </div>
      </div>
    </div>
  );
};
