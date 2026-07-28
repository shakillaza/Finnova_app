import React, { useState } from "react";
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
      />

      {/* Frame Wrapper for PC / Tablet / Mobile Views */}
      <NativeDeviceFrame deviceMode={deviceMode}>
        <div className="flex flex-col lg:flex-row min-h-[calc(100vh-61px)]">
          {/* Left Enterprise Navigation */}
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            unpaidInvoicesCount={unpaidInvoicesCount}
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
