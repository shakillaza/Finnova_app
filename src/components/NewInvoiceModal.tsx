import React, { useState } from "react";
import { X, Plus, Trash2, FileText } from "lucide-react";
import { Invoice, InvoiceItem } from "../types";

interface NewInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (inv: Invoice) => void;
}

export const NewInvoiceModal: React.FC<NewInvoiceModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientTaxId, setClientTaxId] = useState("01.000.111.2-091.000");
  const [dueDateDays, setDueDateDays] = useState(30);

  const [items, setItems] = useState<InvoiceItem[]>([
    {
      id: "item-1",
      description: "Lisensi Platform FinNova Core Engine",
      quantity: 1,
      unitPrice: 500000000,
      total: 500000000,
    },
  ]);

  if (!isOpen) return null;

  const handleAddItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `item-${Date.now()}`,
        description: "Layanan Integrasi API",
        quantity: 1,
        unitPrice: 100000000,
        total: 100000000,
      },
    ]);
  };

  const handleRemoveItem = (id: string) => {
    if (items.length === 1) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleItemChange = (id: string, field: string, val: any) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: val };
          if (field === "quantity" || field === "unitPrice") {
            updated.total = Number(updated.quantity) * Number(updated.unitPrice);
          }
          return updated;
        }
        return item;
      })
    );
  };

  const subtotal = items.reduce((acc, curr) => acc + curr.total, 0);
  const ppnAmount = subtotal * 0.11; // 11%
  const pphAmount = subtotal * 0.02; // 2% PPh 23
  const totalAmount = subtotal + ppnAmount - pphAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail) return;

    const issueDateObj = new Date();
    const dueDateObj = new Date();
    dueDateObj.setDate(issueDateObj.getDate() + dueDateDays);

    const newInvoice: Invoice = {
      id: `INV-${Date.now().toString().slice(-4)}`,
      invoiceNumber: `INV/FN/2026/07/${Math.floor(200 + Math.random() * 800)}`,
      clientName,
      clientEmail,
      clientTaxId,
      issueDate: issueDateObj.toISOString().split("T")[0],
      dueDate: dueDateObj.toISOString().split("T")[0],
      items,
      subtotal,
      ppnAmount,
      pphAmount,
      totalAmount,
      status: "UNPAID",
      notes: "Termin pembayaran sesuai kesepakatan kontrak. Rekening Mandiri PT FinNova Solusi Teknologi Tbk.",
    };

    onSave(newInvoice);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-600/20 rounded-xl text-blue-400 border border-blue-500/30">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white">Penerbitan Faktur Tagihan Klien Baru</h2>
              <p className="text-[11px] text-slate-400">Pajak PPN 11% & PPh 23 dihitung secara otomatis</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Nama Klien Perusahaan *</label>
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="PT Bank Central Asia Tbk..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Email Finance Klien *</label>
              <input
                type="email"
                required
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="finance@bca.co.id"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">NPWP / Tax ID Klien</label>
              <input
                type="text"
                value={clientTaxId}
                onChange={(e) => setClientTaxId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Jatuh Tempo (Hari)</label>
              <select
                value={dueDateDays}
                onChange={(e) => setDueDateDays(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-blue-500"
              >
                <option value={14}>14 Hari Kalender</option>
                <option value={30}>30 Hari Kalender (Standard Enterprise)</option>
                <option value={60}>60 Hari Kalender</option>
              </select>
            </div>
          </div>

          {/* Line Items */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <div className="flex justify-between items-center">
              <label className="font-bold text-white uppercase text-[10px]">Daftar Item / Jasa FinNova</label>
              <button
                type="button"
                onClick={handleAddItem}
                className="text-[11px] text-blue-400 hover:text-blue-300 font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> + Baris Baru
              </button>
            </div>

            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-2 items-center bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => handleItemChange(item.id, "description", e.target.value)}
                    placeholder="Deskripsi jasa/barang..."
                    className="col-span-6 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white text-xs"
                  />
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(item.id, "quantity", Number(e.target.value))}
                    className="col-span-2 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1.5 text-white text-xs font-mono text-center"
                  />
                  <input
                    type="number"
                    value={item.unitPrice}
                    onChange={(e) => handleItemChange(item.id, "unitPrice", Number(e.target.value))}
                    className="col-span-3 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1.5 text-white text-xs font-mono text-right"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveItem(item.id)}
                    className="col-span-1 text-slate-500 hover:text-rose-400 flex justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs space-y-1">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal:</span>
              <span>Rp {subtotal.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>PPN 11%:</span>
              <span>Rp {ppnAmount.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Potongan PPh 23 (2%):</span>
              <span>-Rp {pphAmount.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between font-bold text-white text-sm pt-1 border-t border-slate-800">
              <span>Total Tagihan Bersih:</span>
              <span className="text-cyan-400">Rp {totalAmount.toLocaleString("id-ID")}</span>
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-semibold"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-600/20"
            >
              Terbitkan Faktur Resmi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
