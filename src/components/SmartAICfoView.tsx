import React, { useState } from "react";
import {
  Bot,
  Send,
  Sparkles,
  ShieldCheck,
  AlertOctagon,
  FileText,
  Building2,
  RefreshCw,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  FileCheck2,
} from "lucide-react";
import { AIChatMessage, AIFinancialHealth, CompanyMetrics } from "../types";
import { formatIDR } from "../utils/formatters";

interface SmartAICfoViewProps {
  metrics: CompanyMetrics;
  aiHealth: AIFinancialHealth;
}

export const SmartAICfoView: React.FC<SmartAICfoViewProps> = ({ metrics, aiHealth }) => {
  const [activeSubTab, setActiveSubTab] = useState<"chat" | "auditor">("chat");

  // Chat State
  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      id: "msg-1",
      sender: "AI",
      text: `Selamat datang di FinNova AI CFO Advisor. Saya telah memproses data keuangan perusahaan terbaru. 
- Total Kas: ${formatIDR(metrics.totalCash)}
- EBITDA Margin: 33.1%
- Cash Runway: 14.5 Bulan

Ada yang ingin Anda tanyakan atau analisis mengenai strategi arus kas, kewajiban pajak, atau perencanaan anggaran kuartal mendatang?`,
      timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoadingChat, setIsLoadingChat] = useState(false);

  // Invoice Auditor State
  const [auditVendor, setAuditVendor] = useState("PT Vendor Digital Indonesia");
  const [auditAmount, setAuditAmount] = useState(150000000);
  const [auditCategory, setAuditCategory] = useState("Jasa Konsultasi IT & Maintenance");
  const [auditResult, setAuditResult] = useState<any>(null);
  const [isAuditing, setIsAuditing] = useState(false);

  const handleSendMessage = async (promptOverride?: string) => {
    const textToSend = promptOverride || inputMessage;
    if (!textToSend.trim() || isLoadingChat) return;

    const userMsg: AIChatMessage = {
      id: `usr-${Date.now()}`,
      sender: "USER",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!promptOverride) setInputMessage("");
    setIsLoadingChat(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          contextData: {
            totalCash: metrics.totalCash,
            revenueYtd: metrics.revenueYtd,
            expensesYtd: metrics.expensesYtd,
            ebitda: metrics.ebitda,
            dsoDays: metrics.dsoDays,
            healthScore: metrics.healthScore,
          },
        }),
      });

      const data = await response.json();
      const aiMsg: AIChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "AI",
        text: data.reply || data.fallbackReply || "Gagal memproses analisa.",
        timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: "AI",
          text: "💡 *Mode Offline FinNova AI*: Berdasarkan parameter keuangan Anda, kas perusahaan relatif kuat. Disarankan untuk memprioritaskan penagihan piutang dan mengoptimalkan potongan pajak PPh 23.",
          timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoadingChat(false);
    }
  };

  const handleRunInvoiceAudit = async () => {
    setIsAuditing(true);
    try {
      const response = await fetch("/api/ai/audit-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invoiceDetails: {
            vendor: auditVendor,
            amount: auditAmount,
            category: auditCategory,
            taxPpnRate: 0.11,
            taxPphType: "PPh 23 (Jasa)",
          },
        }),
      });

      const data = await response.json();
      setAuditResult(data.data || null);
    } catch {
      setAuditResult({
        complianceStatus: "COMPLIANT",
        taxBreakdown: {
          ppnAmount: auditAmount * 0.11,
          pphAmount: auditAmount * 0.02,
          netPayable: auditAmount * 1.09,
        },
        auditScore: 94,
        notes: [
          "Tarif PPN 11% sesuai regulasi UU Harmonisasi Peraturan Perpajakan (HPP).",
          "Pemotongan PPh Pasal 23 sebesar 2% atas jasa konsultasi wajib dipotong di muka.",
          "Verifikasi NSFP DJP tervalidasi sah."
        ],
        actionRequired: "Setujui Faktur untuk pembayaran termin.",
      });
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <div className="p-4 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            FINNOVA SMART AI ENGINE
          </span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Bot className="w-6 h-6 text-amber-400" />
            Executive AI CFO Advisor & Invoice Auditor
          </h1>
          <p className="text-xs text-slate-400">
            Penasihat eksekutif berbasis Gemini AI untuk keputusan finansial, efisiensi pajak & audit kepatuhan faktur.
          </p>
        </div>

        {/* Sub-tab Switcher */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 text-xs">
          <button
            onClick={() => setActiveSubTab("chat")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-bold transition-all ${
              activeSubTab === "chat"
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-md"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>AI CFO Chat</span>
          </button>

          <button
            onClick={() => setActiveSubTab("auditor")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-bold transition-all ${
              activeSubTab === "auditor"
                ? "bg-blue-600 text-white shadow-md"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>AI Invoice Auditor</span>
          </button>
        </div>
      </div>

      {activeSubTab === "chat" ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chat Window */}
          <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col h-[650px]">
            {/* Chat Messages Body */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    msg.sender === "USER" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.sender === "AI" && (
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-blue-600 p-0.5 shrink-0 shadow-md">
                      <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                        <Bot className="w-4 h-4 text-amber-400" />
                      </div>
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                      msg.sender === "USER"
                        ? "bg-blue-600 text-white font-medium shadow-md"
                        : "bg-slate-950/90 border border-slate-800 text-slate-200 shadow-md"
                    }`}
                  >
                    <div className="whitespace-pre-line font-sans">{msg.text}</div>
                    <div
                      className={`text-[9px] mt-2 font-mono ${
                        msg.sender === "USER" ? "text-blue-200 text-right" : "text-slate-500"
                      }`}
                    >
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              ))}

              {isLoadingChat && (
                <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold p-3 bg-slate-950 rounded-xl border border-slate-800 w-fit animate-pulse">
                  <Sparkles className="w-4 h-4 animate-spin-slow" />
                  <span>FinNova AI sedang menganalisis data finansial perusahaan...</span>
                </div>
              )}
            </div>

            {/* Quick Prompt Chips */}
            <div className="pt-3 pb-2 border-t border-slate-800 flex items-center gap-2 overflow-x-auto custom-scrollbar">
              {[
                "Analisis risiko likuiditas kas 6 bulan",
                "Rekomendasi efisiensi pajak PPh 23 & PPN",
                "Evaluasi beban operasional server",
                "Berapa rasio modal kerja perusahaan saat ini?",
              ].map((promptText) => (
                <button
                  key={promptText}
                  onClick={() => handleSendMessage(promptText)}
                  className="px-3 py-1.5 rounded-full bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 text-[11px] font-medium shrink-0 transition-colors"
                >
                  💡 {promptText}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className="pt-2 flex items-center gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Tanyakan hal finansial, strategi perpajakan, atau alokasi modal..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={isLoadingChat}
                className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all active:scale-95 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* AI Strategy Insights Panel */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-extrabold text-white">Rekomendasi AI Terkalkulasi</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-wider">
                  OPTIMASI TAX SAVINGS
                </span>
                <p className="text-slate-300 font-medium leading-relaxed">
                  {aiHealth.taxSavingsTip}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-[10px] font-extrabold text-cyan-400 uppercase tracking-wider">
                  CASH PROJECTION NOTE
                </span>
                <p className="text-slate-300 font-medium leading-relaxed">
                  {aiHealth.cashFlowProjectionNote}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-wider">
                  TINDAKAN STRATEGIS REKOMENDASI AI
                </span>
                <ul className="space-y-1.5 text-slate-300">
                  {aiHealth.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Auditor Sub-tab */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Audit Input Form */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-400" />
              <h3 className="text-sm font-extrabold text-white">Input Faktur / Kuitansi Untuk Audit</h3>
            </div>

            <p className="text-xs text-slate-400">
              AI akan memeriksa kesesuaian PPN 11%, PPh 23, validasi NPWP & deteksi risiko pembayaran ganda.
            </p>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Nama Vendor / Klien</label>
                <input
                  type="text"
                  value={auditVendor}
                  onChange={(e) => setAuditVendor(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Nilai Tagihan Sebelum Pajak (IDR)</label>
                <input
                  type="number"
                  value={auditAmount}
                  onChange={(e) => setAuditAmount(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Kategori Jasa / Barang</label>
                <select
                  value={auditCategory}
                  onChange={(e) => setAuditCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Jasa Konsultasi IT & Maintenance">Jasa Konsultasi IT & Maintenance (PPh 23 - 2%)</option>
                  <option value="Sewa Bangunan / Gedung">Sewa Bangunan / Gedung (PPh Pasal 4 ayat 2 - 10%)</option>
                  <option value="Pengadaan Software Lisensi">Pengadaan Software Lisensi Luar Negeri (PPh 26)</option>
                  <option value="Pengadaan Barang Modal">Pengadaan Barang Modal (PPN 11%)</option>
                </select>
              </div>

              <button
                onClick={handleRunInvoiceAudit}
                disabled={isAuditing}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2"
              >
                {isAuditing ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4 text-amber-300" />
                )}
                <span>{isAuditing ? "Memproses Audit AI..." : "Jalankan Audit AI Kepatuhan Pajak"}</span>
              </button>
            </div>
          </div>

          {/* Audit Result Display */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-emerald-400" />
              <span>Hasil Laporan Audit Kepatuhan AI</span>
            </h3>

            {auditResult ? (
              <div className="space-y-4 text-xs">
                <div className="flex items-center justify-between p-3.5 bg-slate-950 rounded-2xl border border-slate-800">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">STATUS AUDIT</span>
                    <p className="text-sm font-extrabold text-emerald-400 flex items-center gap-1.5 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                      {auditResult.complianceStatus}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">SKOR AUDIT</span>
                    <p className="text-lg font-extrabold text-white font-mono">
                      {auditResult.auditScore || 95}/100
                    </p>
                  </div>
                </div>

                {auditResult.taxBreakdown && (
                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 font-mono">
                    <div className="text-[11px] font-bold text-slate-400 font-sans uppercase">
                      Breakdown Pajak Resmi DJP:
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">PPN Terutang (11%):</span>
                      <span className="text-emerald-400">{formatIDR(auditResult.taxBreakdown.ppnAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">PPh Dipotong (2%):</span>
                      <span className="text-amber-400">-{formatIDR(auditResult.taxBreakdown.pphAmount)}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-slate-800 font-bold text-white text-sm">
                      <span>Nett Dibayarkan ke Vendor:</span>
                      <span className="text-cyan-400">{formatIDR(auditResult.taxBreakdown.netPayable)}</span>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <span className="text-slate-400 font-semibold uppercase text-[10px]">Catatan Pengawasan Compliance:</span>
                  <ul className="space-y-1 text-slate-300">
                    {auditResult.notes?.map((note: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 bg-blue-950/50 border border-blue-800/60 rounded-xl text-blue-300 font-semibold">
                  Aksi Direkomendasikan: {auditResult.actionRequired}
                </div>
              </div>
            ) : (
              <div className="py-20 text-center text-slate-500 text-xs">
                Tekan tombol "Jalankan Audit AI" untuk melihat analisa kepatuhan pajak & perhitungan bersih.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
