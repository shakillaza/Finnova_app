import React, { useState } from "react";
import {
  Receipt,
  Plus,
  Search,
  Filter,
  Download,
  Scan,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  FileCheck2,
} from "lucide-react";
import { Transaction, TransactionType } from "../types";
import { formatIDR, formatDateIndo, getStatusBadgeClass, getTypeBadgeClass } from "../utils/formatters";

interface TransactionsViewProps {
  transactions: Transaction[];
  onOpenNewTxModal: () => void;
  onOpenScanModal: () => void;
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({
  transactions,
  onOpenNewTxModal,
  onOpenScanModal,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.vendorOrClient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = selectedType === "ALL" || tx.type === selectedType;
    const matchesStatus = selectedStatus === "ALL" || tx.status === selectedStatus;

    return matchesSearch && matchesType && matchesStatus;
  });

  const totalIncome = transactions
    .filter((t) => t.type === "INCOME")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "EXPENSE" || t.type === "PAYROLL" || t.type === "TAX")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const handleExportCSV = () => {
    const headers = "ID,Tanggal,Judul,Kategori,Tipe,Jumlah,Vendor/Klien,Status\n";
    const rows = filteredTransactions
      .map(
        (t) =>
          `"${t.id}","${t.date}","${t.title}","${t.category}","${t.type}","${t.amount}","${t.vendorOrClient}","${t.status}"`
      )
      .join("\n");

    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `FinNova_BukuBesar_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header & Quick Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
              GENERAL LEDGER & TRANSACTIONS
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Receipt className="w-6 h-6 text-blue-400" />
            Buku Besar & Catatan Arus Kas
          </h1>
          <p className="text-xs text-slate-400">
            Pencatatan real-time pendapatan, beban operasional, payroll, dan kewajiban pajak perusahaan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenScanModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-blue-900/30 border border-amber-500/40 text-amber-300 font-bold text-xs hover:border-amber-400 shadow-lg shadow-amber-500/10 transition-all active:scale-95"
          >
            <Scan className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>AI Scan Receipt / Faktur</span>
          </button>

          <button
            onClick={onOpenNewTxModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/25 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>+ Catat Transaksi Baru</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-semibold text-xs transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor CSV</span>
          </button>
        </div>
      </div>

      {/* Summary Mini Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Total Pemasukan Tercatat</p>
            <p className="text-xl font-extrabold text-emerald-400 font-mono mt-1">
              +{formatIDR(totalIncome)}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Total Pengeluaran Tercatat</p>
            <p className="text-xl font-extrabold text-rose-400 font-mono mt-1">
              -{formatIDR(totalExpense)}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-rose-950 text-rose-400 border border-rose-800">
            <ArrowDownRight className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Surplus Kas Bersih</p>
            <p className="text-xl font-extrabold text-white font-mono mt-1">
              {formatIDR(totalIncome - totalExpense)}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-blue-950 text-blue-400 border border-blue-800">
            <FileCheck2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari ID, judul, vendor, atau klien..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-500 font-medium">Tipe:</span>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
            >
              <option value="ALL" className="bg-slate-900">Semua Tipe</option>
              <option value="INCOME" className="bg-slate-900">Pendapatan (Income)</option>
              <option value="EXPENSE" className="bg-slate-900">Beban (Expense)</option>
              <option value="PAYROLL" className="bg-slate-900">Payroll</option>
              <option value="TAX" className="bg-slate-900">Pajak</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300">
            <span className="text-slate-500 font-medium">Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
            >
              <option value="ALL" className="bg-slate-900">Semua Status</option>
              <option value="PAID" className="bg-slate-900">PAID (Lunas)</option>
              <option value="PENDING" className="bg-slate-900">PENDING</option>
              <option value="PROCESSING" className="bg-slate-900">PROCESSING</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider font-semibold">
                <th className="py-3.5 px-4">ID / Tanggal</th>
                <th className="py-3.5 px-4">Judul & Keterangan</th>
                <th className="py-3.5 px-4">Kategori & Dept</th>
                <th className="py-3.5 px-4">Vendor / Klien</th>
                <th className="py-3.5 px-4">Metode Bayar</th>
                <th className="py-3.5 px-4 text-right">Jumlah</th>
                <th className="py-3.5 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500 text-xs">
                    Tidak ada transaksi yang cocok dengan kriteria pencarian Anda.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-mono whitespace-nowrap">
                      <div className="font-bold text-blue-400">{tx.id}</div>
                      <div className="text-[10px] text-slate-400">{formatDateIndo(tx.date)}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <span>{tx.title}</span>
                        {tx.aiVerified && (
                          <span title="Diverifikasi oleh AI FinNova">
                            <Sparkles className="w-3 h-3 text-amber-400 inline" />
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate max-w-xs">{tx.notes}</div>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getTypeBadgeClass(tx.type)}`}>
                        {tx.type}
                      </span>
                      <div className="text-[10px] text-slate-400 mt-0.5">{tx.category}</div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-200 font-medium">
                      {tx.vendorOrClient}
                    </td>

                    <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                      {tx.paymentMethod}
                    </td>

                    <td
                      className={`py-3.5 px-4 text-right font-mono font-bold text-sm whitespace-nowrap ${
                        tx.type === "INCOME" ? "text-emerald-400" : "text-slate-100"
                      }`}
                    >
                      {tx.type === "INCOME" ? "+" : "-"} {formatIDR(tx.amount)}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${getStatusBadgeClass(tx.status)}`}>
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
