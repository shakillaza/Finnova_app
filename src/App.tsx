import React, { useState } from "react";
import { LayoutDashboard, Receipt, FileSpreadsheet, Bot, Menu } from "lucide-react";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { NativeDeviceFrame } from "./components/NativeDeviceFrame";

import { DashboardView } from "./components/DashboardView";
import { TransactionsView } from "./components/TransactionsView";
import { InvoicesView } from "./components/InvoicesView";
import { SmartAICfoView } from "./components/SmartAICfoView";
import { PredictiveForecastingView } from "./components/PredictiveForecastingView";
import { APIIntegrationsHubView } from "./components/APIIntegrationsHubView";
import { ReportsView } from "./components/ReportsView";
import { SettingsView } from "./components/SettingsView";

import { NewTransactionModal } from "./components/NewTransactionModal";
import { NewInvoiceModal } from "./components/NewInvoiceModal";
import { InvoicePreviewModal } from "./components/InvoicePreviewModal";
import { ScanReceiptModal } from "./components/ScanReceiptModal";

import {
  INITIAL_METRICS,
  INITIAL_CASHFLOW,
  INITIAL_TRANSACTIONS,
  INITIAL_INVOICES,
  INITIAL_INTEGRATIONS,
  INITIAL_WEBHOOK_LOGS,
  DEFAULT_AI_HEALTH,
} from "./data/mockData";

import { ActiveTab, DeviceViewMode, Transaction, Invoice, WebhookLog } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("dashboard");
  const [deviceMode, setDeviceMode] = useState<DeviceViewMode>("desktop");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // State Data
  const [metrics, setMetrics] = useState(INITIAL_METRICS);
  const [cashFlowData, setCashFlowData] = useState(INITIAL_CASHFLOW);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [integrations, setIntegrations] = useState(INITIAL_INTEGRATIONS);
  const [webhookLogs, setWebhookLogs] = useState<WebhookLog[]>(INITIAL_WEBHOOK_LOGS);
  const [aiHealth, setAiHealth] = useState(DEFAULT_AI_HEALTH);

  // Modals
  const [isNewTxOpen, setIsNewTxOpen] = useState(false);
  const [isNewInvoiceOpen, setIsNewInvoiceOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isScanReceiptOpen, setIsScanReceiptOpen] = useState(false);

  // Handlers
  const handleAddTransaction = (newTx: Transaction) => {
    setTransactions((prev) => [newTx, ...prev]);

    // Update metrics
    if (newTx.type === "INCOME") {
      setMetrics((m) => ({
        ...m,
        totalCash: m.totalCash + newTx.amount,
        revenueYtd: m.revenueYtd + newTx.amount,
      }));
    } else {
      setMetrics((m) => ({
        ...m,
        totalCash: m.totalCash - newTx.amount,
        expensesYtd: m.expensesYtd + newTx.amount,
      }));
    }
  };

  const handleAddInvoice = (newInv: Invoice) => {
    setInvoices((prev) => [newInv, ...prev]);
  };

  const handleTriggerWebhook = (newTx: Transaction, newLog: WebhookLog) => {
    handleAddTransaction(newTx);
    setWebhookLogs((prev) => [newLog, ...prev]);
  };

  const handleSendAIReminder = (inv: Invoice) => {
    alert(`💡 Pengingat Pembayaran AI telah dikirimkan via email ke ${inv.clientEmail} untuk Nomor Faktur ${inv.invoiceNumber}.`);
  };

  const unpaidInvoicesCount = invoices.filter((i) => i.status === "UNPAID" || i.status === "OVERDUE").length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Top Header & Device View Switcher */}
      <Header
        deviceMode={deviceMode}
        setDeviceMode={setDeviceMode}
        onNavigate={setActiveTab}
        onOpenNewTx={() => setIsNewTxOpen(true)}
        onOpenNewInvoice={() => setIsNewInvoiceOpen(true)}
        onOpenAIChat={() => setActiveTab("ai-cfo")}
        notificationCount={unpaidInvoicesCount}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />

      {/* Frame Wrapper for PC / Tablet / Mobile Views */}
      <NativeDeviceFrame deviceMode={deviceMode}>
        <div className="flex flex-col lg:flex-row min-h-[calc(100vh-61px)] pb-16 lg:pb-0 relative">
          {/* Left Enterprise Navigation */}
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            unpaidInvoicesCount={unpaidInvoicesCount}
            isMobileOpen={isMobileMenuOpen}
            onCloseMobile={() => setIsMobileMenuOpen(false)}
          />

          {/* Main Content Body */}
          <main className="flex-1 bg-slate-950 overflow-y-auto">
            {activeTab === "dashboard" && (
              <DashboardView
                metrics={metrics}
                cashFlowData={cashFlowData}
                transactions={transactions}
                invoices={invoices}
                integrations={integrations}
                aiHealth={aiHealth}
                onNavigateTab={setActiveTab}
                onOpenAIChat={() => setActiveTab("ai-cfo")}
                onOpenNewTx={() => setIsNewTxOpen(true)}
                onOpenNewInvoice={() => setIsNewInvoiceOpen(true)}
                onOpenScanReceipt={() => setIsScanReceiptOpen(true)}
              />
            )}

            {activeTab === "transactions" && (
              <TransactionsView
                transactions={transactions}
                onOpenNewTxModal={() => setIsNewTxOpen(true)}
                onOpenScanModal={() => setIsScanReceiptOpen(true)}
              />
            )}

            {activeTab === "invoices" && (
              <InvoicesView
                invoices={invoices}
                onOpenNewInvoiceModal={() => setIsNewInvoiceOpen(true)}
                onPreviewInvoice={(inv) => setSelectedInvoice(inv)}
                onSendAIReminder={handleSendAIReminder}
              />
            )}

            {activeTab === "ai-cfo" && (
              <SmartAICfoView metrics={metrics} aiHealth={aiHealth} />
            )}

            {activeTab === "forecasting" && <PredictiveForecastingView />}

            {activeTab === "integrations" && (
              <APIIntegrationsHubView
                integrations={integrations}
                webhookLogs={webhookLogs}
                onTriggerWebhook={handleTriggerWebhook}
              />
            )}

            {activeTab === "reports" && <ReportsView metrics={metrics} />}

            {activeTab === "settings" && <SettingsView />}
          </main>
        </div>
      </NativeDeviceFrame>

      {/* Mobile Bottom Quick Navigation Bar (Sticky on Mobile/Tablet screens) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/80 px-2 py-2 flex items-center justify-around shadow-2xl">
        <button
          onClick={() => setActiveTab("dashboard")}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
            activeTab === "dashboard"
              ? "text-blue-400 font-bold bg-blue-950/50 border border-blue-800/40"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px]">Ringkasan</span>
        </button>

        <button
          onClick={() => setActiveTab("transactions")}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
            activeTab === "transactions"
              ? "text-blue-400 font-bold bg-blue-950/50 border border-blue-800/40"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Receipt className="w-5 h-5" />
          <span className="text-[10px]">Transaksi</span>
        </button>

        <button
          onClick={() => setActiveTab("invoices")}
          className={`relative flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
            activeTab === "invoices"
              ? "text-blue-400 font-bold bg-blue-950/50 border border-blue-800/40"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <FileSpreadsheet className="w-5 h-5" />
          <span className="text-[10px]">Faktur</span>
          {unpaidInvoicesCount > 0 && (
            <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
          )}
        </button>

        <button
          onClick={() => setActiveTab("ai-cfo")}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
            activeTab === "ai-cfo"
              ? "text-amber-300 font-bold bg-amber-950/40 border border-amber-800/40 shadow-sm shadow-amber-500/10"
              : "text-slate-400 hover:text-amber-200"
          }`}
        >
          <Bot className="w-5 h-5 text-amber-400" />
          <span className="text-[10px]">AI CFO</span>
        </button>

        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-slate-400 hover:text-slate-100 transition-all"
        >
          <Menu className="w-5 h-5 text-cyan-400" />
          <span className="text-[10px]">Menu</span>
        </button>
      </div>

      {/* Modals */}
      <NewTransactionModal
        isOpen={isNewTxOpen}
        onClose={() => setIsNewTxOpen(false)}
        onSave={handleAddTransaction}
      />

      <NewInvoiceModal
        isOpen={isNewInvoiceOpen}
        onClose={() => setIsNewInvoiceOpen(false)}
        onSave={handleAddInvoice}
      />

      <InvoicePreviewModal
        invoice={selectedInvoice}
        onClose={() => setSelectedInvoice(null)}
      />

      <ScanReceiptModal
        isOpen={isScanReceiptOpen}
        onClose={() => setIsScanReceiptOpen(false)}
        onExtractedTransaction={handleAddTransaction}
      />
    </div>
  );
}
