import React from "react";
import { X, Printer, Download, QrCode, Building, CheckCircle2 } from "lucide-react";
import { Invoice } from "../types";
import { formatIDR, formatDateIndo } from "../utils/formatters";

interface InvoicePreviewModalProps {
  invoice: Invoice | null;
  onClose: () => void;
}

export const InvoicePreviewModal: React.FC<InvoicePreviewModalProps> = ({
  invoice,
  onClose,
}) => {
  if (!invoice) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto print:p-0 print:bg-white">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 print:border-none print:shadow-none print:p-0 print:text-black">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-cyan-400 font-mono">
              OFFICIAL CORPORATE INVOICE
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Sheet */}
        <div className="space-y-6 text-xs text-slate-200">
          {/* Header Letterhead */}
          <div className="flex justify-between items-start pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-white font-extrabold text-base mb-1">
                <Building className="w-5 h-5 text-blue-400" />
                <span>PT FINNOVA SOLUSI TEKNOLOGI TBK</span>
              </div>
              <p className="text-slate-400">Gedung Treasury Tower Lt. 38, SCBD Jakarta</p>
              <p className="text-slate-400">NPWP: 01.345.678.9-011.000</p>
              <p className="text-slate-400">Email: billing@finnova.co.id</p>
            </div>

            <div className="text-right font-mono">
              <h1 className="text-xl font-extrabold text-cyan-400 tracking-tight">FAKTUR / INVOICE</h1>
              <p className="font-bold text-white text-xs mt-1">{invoice.invoiceNumber}</p>
              <p className="text-slate-400 text-[11px] mt-1">Terbit: {formatDateIndo(invoice.issueDate)}</p>
              <p className="text-amber-400 text-[11px]">Jatuh Tempo: {formatDateIndo(invoice.dueDate)}</p>
            </div>
          </div>

          {/* Client Info */}
          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex justify-between items-start">
            <div>
              <span className="text-[10px] text-slate-500 font-bold uppercase">DITAGIHKAN KEPADA:</span>
              <p className="font-extrabold text-white text-sm mt-0.5">{invoice.clientName}</p>
              <p className="text-slate-400">{invoice.clientEmail}</p>
              {invoice.clientTaxId && <p className="text-slate-500 font-mono">NPWP: {invoice.clientTaxId}</p>}
            </div>

            <div className="text-right">
              <span className="text-[10px] text-slate-500 font-bold uppercase">STATUS PEMBAYARAN:</span>
              <p className="font-extrabold text-amber-400 text-sm mt-0.5">{invoice.status}</p>
            </div>
          </div>

          {/* Items Table */}
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                <th className="py-2">Deskripsi Layanan / Barang</th>
                <th className="py-2 text-center">Qty</th>
                <th className="py-2 text-right">Harga Satuan</th>
                <th className="py-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {invoice.items.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 font-sans font-medium text-white">{item.description}</td>
                  <td className="py-3 text-center">{item.quantity}</td>
                  <td className="py-3 text-right">{formatIDR(item.unitPrice)}</td>
                  <td className="py-3 text-right font-bold text-slate-100">{formatIDR(item.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals & Payment QR */}
          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* QRIS / Open Banking QR */}
            <div className="flex items-center gap-3 p-3 bg-slate-950 rounded-2xl border border-slate-800">
              <div className="p-2 bg-white rounded-xl">
                <QrCode className="w-12 h-12 text-black" />
              </div>
              <div className="text-[11px]">
                <p className="font-bold text-white">QRIS / Instant Payment</p>
                <p className="text-slate-400">Scan via Mandiri Livin / BCA Mobile</p>
                <p className="text-cyan-400 font-mono font-bold mt-0.5">FinNova Open Banking</p>
              </div>
            </div>

            {/* Calculations */}
            <div className="w-full sm:w-64 font-mono space-y-1 text-right">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal:</span>
                <span>{formatIDR(invoice.subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>PPN 11%:</span>
                <span>{formatIDR(invoice.ppnAmount)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Pot. PPh 23:</span>
                <span>-{formatIDR(invoice.pphAmount)}</span>
              </div>
              <div className="flex justify-between font-extrabold text-white text-base pt-2 border-t border-slate-800">
                <span>Total Tagihan:</span>
                <span className="text-cyan-400">{formatIDR(invoice.totalAmount)}</span>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-500 pt-2 border-t border-slate-800/60 text-center font-mono">
            Faktur ini diterbitkan secara elektronik & diverifikasi oleh sistem FinNova Enterprise AI.
          </div>
        </div>
      </div>
    </div>
  );
};
