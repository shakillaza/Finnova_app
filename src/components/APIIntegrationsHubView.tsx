import React, { useState } from "react";
import {
  Cpu,
  RefreshCw,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Landmark,
  Building2,
  CreditCard,
  FileCheck,
  Database,
  TrendingUp,
  Key,
  Globe,
  Send,
  Plus,
  Lock,
} from "lucide-react";
import { APIIntegration, WebhookLog, Transaction } from "../types";
import { formatIDR, getStatusBadgeClass } from "../utils/formatters";

interface APIIntegrationsHubViewProps {
  integrations: APIIntegration[];
  webhookLogs: WebhookLog[];
  onTriggerWebhook: (newTx: Transaction, newLog: WebhookLog) => void;
}

export const APIIntegrationsHubView: React.FC<APIIntegrationsHubViewProps> = ({
  integrations,
  webhookLogs,
  onTriggerWebhook,
}) => {
  const [activeTab, setActiveTab] = useState<"connectors" | "webhooks" | "keys">("connectors");
  const [webhookSource, setWebhookSource] = useState("Midtrans Payment Gateway");
  const [webhookAmount, setWebhookAmount] = useState(35000000);
  const [isTriggering, setIsTriggering] = useState(false);
  const [triggerSuccessMsg, setTriggerSuccessMsg] = useState("");

  const handleTestWebhook = async () => {
    setIsTriggering(true);
    setTriggerSuccessMsg("");

    try {
      const res = await fetch("/api/webhooks/trigger", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: webhookSource,
          amount: webhookAmount,
          reference: `MID-WEBHOOK-${Math.floor(100000 + Math.random() * 900000)}`,
          type: "INCOME",
        }),
      });

      const data = await res.json();
      if (data.success && data.transaction) {
        const newLog: WebhookLog = {
          id: `LOG-${Date.now().toString().slice(-4)}`,
          timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
          source: webhookSource,
          event: "payment.settled",
          status: "SUCCESS",
          payloadSummary: `Sinkronisasi Webhook Otomatis: ${formatIDR(webhookAmount)} diterima dari ${webhookSource}.`,
          amount: webhookAmount,
        };

        onTriggerWebhook(data.transaction, newLog);
        setTriggerSuccessMsg(`✅ Success! Webhook diterima. Transaksi ${data.transaction.id} sebesar ${formatIDR(webhookAmount)} disinkronkan ke Buku Besar.`);
      }
    } catch {
      setTriggerSuccessMsg("Gagal memicu webhook.");
    } finally {
      setIsTriggering(false);
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Landmark":
        return <Landmark className="w-5 h-5 text-cyan-400" />;
      case "Building2":
        return <Building2 className="w-5 h-5 text-blue-400" />;
      case "CreditCard":
        return <CreditCard className="w-5 h-5 text-amber-400" />;
      case "FileCheck":
        return <FileCheck className="w-5 h-5 text-emerald-400" />;
      case "Database":
        return <Database className="w-5 h-5 text-indigo-400" />;
      default:
        return <TrendingUp className="w-5 h-5 text-rose-400" />;
    }
  };

  return (
    <div className="p-4 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            ENTERPRISE THIRD-PARTY INTEGRATIONS
          </span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Cpu className="w-6 h-6 text-cyan-400" />
            Integrasi API Pihak Ketiga & Real-time Webhooks
          </h1>
          <p className="text-xs text-slate-400">
            Koneksi langsung ke Open Banking Mandiri & BCA, Gateway Midtrans, e-Faktur DJP, SAP S/4HANA & Stream Kurs Treasury.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 text-xs">
          <button
            onClick={() => setActiveTab("connectors")}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${
              activeTab === "connectors"
                ? "bg-blue-600 text-white shadow-md"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Konektor Active API
          </button>

          <button
            onClick={() => setActiveTab("webhooks")}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${
              activeTab === "webhooks"
                ? "bg-blue-600 text-white shadow-md"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Penguji Webhook Live
          </button>
        </div>
      </div>

      {activeTab === "connectors" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {integrations.map((integ) => (
            <div
              key={integ.id}
              className="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4 hover:border-blue-500/50 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 shadow-md">
                    {getIcon(integ.iconName)}
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-white">{integ.name}</h3>
                    <p className="text-[11px] text-slate-400">{integ.provider}</p>
                  </div>
                </div>

                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${getStatusBadgeClass(integ.status)}`}>
                  {integ.status}
                </span>
              </div>

              <div className="space-y-2 text-xs font-mono bg-slate-950 p-3 rounded-2xl border border-slate-800">
                <div className="text-[10px] text-slate-500 font-sans uppercase font-bold">ENDPOINT CONFIG</div>
                <div className="text-slate-300 text-[11px] truncate">{integ.endpointUrl}</div>
                <div className="flex justify-between text-slate-400 text-[11px]">
                  <span>API Key:</span>
                  <span className="text-cyan-400">{integ.apiKeyMasked}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                <span className="text-slate-400">Sinkronisasi Terakhir:</span>
                <span className="text-emerald-400 font-semibold">{integ.lastSync}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Webhooks Tester Tab */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Trigger Form */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400 animate-bounce" />
              <h3 className="text-sm font-extrabold text-white">Simulasi Pemicu Webhook Real-time</h3>
            </div>

            <p className="text-xs text-slate-400">
              Kirimkan payload sampel dari Payment Gateway atau Bank API untuk menguji otomasi pencatatan otomatis di Buku Besar.
            </p>

            {triggerSuccessMsg && (
              <div className="p-3 rounded-xl bg-emerald-950/90 border border-emerald-800 text-emerald-300 text-xs font-semibold">
                {triggerSuccessMsg}
              </div>
            )}

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Sumber Layanan Webhook</label>
                <select
                  value={webhookSource}
                  onChange={(e) => setWebhookSource(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Midtrans Payment Gateway">Midtrans Payment Gateway (Settlement QRIS)</option>
                  <option value="Bank Mandiri Open Banking">Bank Mandiri Open Banking (Incoming Transfer)</option>
                  <option value="Xendit Payment Gateway">Xendit Payment Gateway (Virtual Account BCA)</option>
                  <option value="DJP e-Faktur Sync">DJP e-Faktur API (Validasi PPN)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Jumlah Transaksi (IDR)</label>
                <input
                  type="number"
                  value={webhookAmount}
                  onChange={(e) => setWebhookAmount(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[11px] text-slate-400 space-y-1">
                <div className="text-[10px] text-slate-500 uppercase font-sans font-bold">Simulasi Payload Webhook JSON:</div>
                <pre className="text-cyan-400 text-[10px]">
{`{
  "event": "payment.settlement",
  "source": "${webhookSource}",
  "amount": ${webhookAmount},
  "status": "SUCCESS",
  "timestamp": "${new Date().toISOString()}"
}`}
                </pre>
              </div>

              <button
                onClick={handleTestWebhook}
                disabled={isTriggering}
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
              >
                {isTriggering ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                <span>Picu Webhook Live & Inject Ke Buku Besar</span>
              </button>
            </div>
          </div>

          {/* Webhook Stream Logs */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>Log Webhook Real-time Diterima</span>
            </h3>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
              {webhookLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white font-mono">{log.source}</span>
                    <span className="text-[10px] font-mono text-slate-500">{log.timestamp}</span>
                  </div>
                  <p className="text-slate-300 text-[11px]">{log.payloadSummary}</p>
                  <div className="flex items-center justify-between pt-1 text-[10px]">
                    <span className="text-emerald-400 font-bold bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                      {log.status}
                    </span>
                    {log.amount && (
                      <span className="font-mono text-cyan-400 font-bold">
                        +{formatIDR(log.amount)}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
