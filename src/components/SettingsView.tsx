import React, { useState } from "react";
import {
  ShieldAlert,
  Key,
  Lock,
  UserCheck,
  Building,
  Save,
  CheckCircle2,
  RefreshCw,
  Bell,
  Eye,
  EyeOff,
} from "lucide-react";

export const SettingsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"security" | "approval" | "company">("security");
  const [showGeminiKey, setShowGeminiKey] = useState(false);
  const [geminiKeyInput, setGeminiKeyInput] = useState("AIzaSyD-InjectedRuntimeSecretKeyKeyFinNova");
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="p-4 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            CORPORATE GOVERNANCE & SECURITY
          </span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-blue-400" />
            Pengaturan & Matriks Otorisasi Perusahaan
          </h1>
          <p className="text-xs text-slate-400">
            Pengelolaan sertifikat API Key, jenjang persetujuan (Approval matrix) & Log Audit Trail Keamanan.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/25 transition-all active:scale-95 shrink-0"
        >
          {isSaved ? <CheckCircle2 className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
          <span>{isSaved ? "Tersimpan Ke Server!" : "Simpan Perubahan"}</span>
        </button>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center bg-slate-900 border border-slate-800 rounded-2xl p-1 text-xs">
        <button
          onClick={() => setActiveTab("security")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${
            activeTab === "security"
              ? "bg-blue-600 text-white shadow-md"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Key className="w-4 h-4" />
          <span>API Secrets & Integrasi</span>
        </button>

        <button
          onClick={() => setActiveTab("approval")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${
            activeTab === "approval"
              ? "bg-blue-600 text-white shadow-md"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>Jenjang Approval Matriks</span>
        </button>

        <button
          onClick={() => setActiveTab("company")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${
            activeTab === "company"
              ? "bg-blue-600 text-white shadow-md"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Building className="w-4 h-4" />
          <span>Profil & Rekening Bank</span>
        </button>
      </div>

      {activeTab === "security" ? (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <Lock className="w-4 h-4 text-cyan-400" />
            <span>Kredensial Layanan AI & API Pihak Ketiga</span>
          </h3>

          <div className="space-y-4 text-xs">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex justify-between items-center">
                <label className="font-bold text-white">Google Gemini AI API Key (Server Secret)</label>
                <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                  AUTO-INJECTED VIA AI STUDIO SECRETS
                </span>
              </div>
              <div className="relative">
                <input
                  type={showGeminiKey ? "text" : "password"}
                  value={geminiKeyInput}
                  onChange={(e) => setGeminiKeyInput(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowGeminiKey(!showGeminiKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showGeminiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-[10px] text-slate-500">
                API Key dikelola secara aman di server side Express untuk menjaga kerahasiaan data perusahaan.
              </p>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <label className="font-bold text-white">Bank Mandiri Open Banking Secret Token</label>
              <input
                type="password"
                defaultValue="MND_PROD_BEARER_8819200421"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none"
              />
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <label className="font-bold text-white">Midtrans Server Key (Payment Settlement)</label>
              <input
                type="password"
                defaultValue="Mid-server-x99201048821034"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none"
              />
            </div>
          </div>
        </div>
      ) : activeTab === "approval" ? (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5">
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span>Matriks Batas Kewenangan Persetujuan Transaksi</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-white">Level 1: Senior Finance Manager</p>
                <p className="text-slate-400 text-[11px]">Batas Nominal: s.d Rp 100.000.000</p>
              </div>
              <span className="px-2.5 py-1 bg-emerald-950 text-emerald-400 rounded-full font-bold border border-emerald-800">
                Aktif
              </span>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-white">Level 2: Vice President of Finance</p>
                <p className="text-slate-400 text-[11px]">Batas Nominal: Rp 100.000.000 - Rp 1.000.000.000</p>
              </div>
              <span className="px-2.5 py-1 bg-emerald-950 text-emerald-400 rounded-full font-bold border border-emerald-800">
                Aktif
              </span>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-white">Level 3: Chief Financial Officer (CFO)</p>
                <p className="text-slate-400 text-[11px]">Batas Nominal: &gt; Rp 1.000.000.000</p>
              </div>
              <span className="px-2.5 py-1 bg-amber-950 text-amber-400 rounded-full font-bold border border-amber-800">
                Wajib OTP & Biometrik
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4 text-xs">
          <h3 className="text-sm font-extrabold text-white">Profil Perusahaan & Rekening Utama</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Nama Perusahaan Resmi</label>
              <input
                type="text"
                defaultValue="PT FinNova Solusi Teknologi Tbk"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Alamat Kantor Pusat</label>
              <input
                type="text"
                defaultValue="Gedung Treasury Tower Lt. 38, SCBD, Jakarta Selatan"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Rekening Bank Utama Penampung Kas</label>
              <input
                type="text"
                defaultValue="Bank Mandiri Cabang Sudirman - 102-000-881920-1 a.n PT FinNova Solusi Teknologi Tbk"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white font-mono"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
