import React, { useState } from "react";
import {
  FileText,
  Plus,
  Send,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  Download,
  Search,
  Building,
} from "lucide-react";
import { Invoice } from "../types";
import { formatIDR, formatDateIndo, getStatusBadgeClass } from "../utils/formatters";

interface InvoicesViewProps {
  invoices: Invoice[];
  onOpenNewInvoiceModal: () => void;
  onPreviewInvoice: (invoice: Invoice) => void;
  onSendAIReminder: (invoice: Invoice) => void;
}

export const InvoicesView: React.FC<InvoicesViewProps> = ({
  invoices,
  onOpenNewInvoiceModal,
  onPreviewInvoice,
  onSendAIReminder,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");

  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      inv.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.clientName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "ALL" || inv.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const totalUnpaid = invoices
    .filter((inv) => inv.status === "UNPAID" || inv.status === "OVERDUE")
    .reduce((acc, curr) => acc + curr.totalAmount, 0);

  const totalPaid = invoices
    .filter((inv) => inv.status === "PAID")
    .reduce((acc, curr) => acc + curr.totalAmount, 0);

  return (
    <div className="p-4 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            INVOICING & BILLING ENGINE
          </span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-400" />
            Faktur & Penagihan Klien Enterprise
          </h1>
          <p className="text-xs text-slate-400">
            Penerbitan faktur resmi dengan PPN 11%, integrasi e-Faktur Pajak & pengirim pengingat pembayaran AI.
          </p>
        </div>

        <button
          onClick={onOpenNewInvoiceModal}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/25 transition-all active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Buat Faktur Tagihan Baru</span>
        </button>
      </div>

      {/* Invoice Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Total Piutang Belum Terbayar</p>
            <p className="text-xl font-extrabold text-amber-400 font-mono mt-1">
              {formatIDR(totalUnpaid)}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-amber-950 text-amber-400 border border-amber-800">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Total Faktur Lunas (Paid)</p>
            <p className="text-xl font-extrabold text-emerald-400 font-mono mt-1">
              {formatIDR(totalPaid)}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Efisiensi AI Auto Reminder</p>
            <p className="text-xl font-extrabold text-cyan-400 font-mono mt-1">
              94.2% On-Time
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-blue-950 text-cyan-400 border border-blue-800">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nomor faktur atau nama klien..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300">
          <span className="text-slate-500 font-medium">Status Faktur:</span>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
          >
            <option value="ALL" className="bg-slate-900">Semua Status</option>
            <option value="UNPAID" className="bg-slate-900">Belum Dibayar (UNPAID)</option>
            <option value="OVERDUE" className="bg-slate-900">Jatuh Tempo (OVERDUE)</option>
            <option value="PAID" className="bg-slate-900">Lunas (PAID)</option>
          </select>
        </div>
      </div>

      {/* Invoices List Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider font-semibold">
                <th className="py-3.5 px-4">No. Faktur</th>
                <th className="py-3.5 px-4">Klien Perusahaan</th>
                <th className="py-3.5 px-4">Tgl Terbit / Jatuh Tempo</th>
                <th className="py-3.5 px-4 text-right">Subtotal</th>
                <th className="py-3.5 px-4 text-right">PPN (11%)</th>
                <th className="py-3.5 px-4 text-right">Total Tagihan</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredInvoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-blue-400 whitespace-nowrap">
                    {inv.invoiceNumber}
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-slate-400" />
                      <span>{inv.clientName}</span>
                    </div>
                    <div className="text-[10px] text-slate-400">{inv.clientEmail}</div>
                  </td>

                  <td className="py-3.5 px-4 font-mono text-[11px] whitespace-nowrap">
                    <div>Terbit: {formatDateIndo(inv.issueDate)}</div>
                    <div className="text-amber-400">Due: {formatDateIndo(inv.dueDate)}</div>
                  </td>

                  <td className="py-3.5 px-4 text-right font-mono text-slate-300 whitespace-nowrap">
                    {formatIDR(inv.subtotal)}
                  </td>

                  <td className="py-3.5 px-4 text-right font-mono text-slate-400 whitespace-nowrap">
                    {formatIDR(inv.ppnAmount)}
                  </td>

                  <td className="py-3.5 px-4 text-right font-mono font-bold text-white text-sm whitespace-nowrap">
                    {formatIDR(inv.totalAmount)}
                  </td>

                  <td className="py-3.5 px-4 text-center whitespace-nowrap">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${getStatusBadgeClass(inv.status)}`}>
                      {inv.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onPreviewInvoice(inv)}
                        title="Lihat Pratinjau Faktur & QR Code"
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      {(inv.status === "UNPAID" || inv.status === "OVERDUE") && (
                        <button
                          onClick={() => onSendAIReminder(inv)}
                          title="Kirimkan Pengingat Pembayaran AI"
                          className="flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-[10px] font-bold transition-all"
                        >
                          <Sparkles className="w-3 h-3 text-amber-400" />
                          <span>AI Remind</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
