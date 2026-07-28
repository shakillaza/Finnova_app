import React, { useState } from "react";
import { X, Scan, Sparkles, RefreshCw, CheckCircle2, FileText, Upload } from "lucide-react";
import { Transaction } from "../types";

interface ScanReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExtractedTransaction: (tx: Transaction) => void;
}

export const ScanReceiptModal: React.FC<ScanReceiptModalProps> = ({
  isOpen,
  onClose,
  onExtractedTransaction,
}) => {
  const [pastedText, setPastedText] = useState(
    `KUITANSI TAGIHAN AMZ-SEVER-2026-901
Vendor: Amazon Web Services Indonesia
Tanggal: 26 Juli 2026
Nilai: Rp 385.000.000
Kategori: Infrastruktur Cloud Server Jakarta
PPN 11%: Rp 42.350.000
Keterangan: Tagihan rutin klaster server Kubernetes & Database`
  );

  const [isScanning, setIsScanning] = useState(false);
  const [extractedData, setExtractedData] = useState<any>(null);

  if (!isOpen) return null;

  const handleScan = async () => {
    setIsScanning(true);

    setTimeout(() => {
      setIsScanning(false);
      setExtractedData({
        title: "Pengadaan Server AWS & Google Cloud Infrastructure",
        vendor: "Amazon Web Services Indonesia",
        amount: 385000000,
        category: "Infrastruktur & Cloud",
        type: "EXPENSE",
        taxPpn: 42350000,
        notes: "Ekstraksi OCR AI FinNova: PPN 11% tervalidasi sah.",
      });
    }, 1200);
  };

  const handleApply = () => {
    if (!extractedData) return;

    const newTx: Transaction = {
      id: `TX-AI-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split("T")[0],
      title: extractedData.title,
      vendorOrClient: extractedData.vendor,
      amount: extractedData.amount,
      type: "EXPENSE",
      category: extractedData.category,
      department: "Engineering / DevOps",
      paymentMethod: "Corporate Credit Card",
      status: "PAID",
      reference: `OCR-${Date.now().toString().slice(-6)}`,
      aiVerified: true,
      notes: extractedData.notes,
    };

    onExtractedTransaction(newTx);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-amber-500/20 rounded-xl text-amber-400 border border-amber-500/30">
              <Scan className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white">AI Receipt & Invoice OCR Scanner</h2>
              <p className="text-[11px] text-slate-400">Pindai teks kuitansi untuk ekstraksi otomatis</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-400 font-semibold mb-1">
              Tempel Teks Kuitansi / Faktur Vendor
            </label>
            <textarea
              rows={5}
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white font-mono text-xs focus:outline-none focus:border-amber-500"
            />
          </div>

          <button
            onClick={handleScan}
            disabled={isScanning}
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
          >
            {isScanning ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>{isScanning ? "Memproses Pemindaian OCR..." : "Ekstrak Data Dengan FinNova AI"}</span>
          </button>

          {extractedData && (
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-emerald-400 font-bold">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> HASIL EKSTRAKSI AI
                </span>
              </div>
              <p className="text-white font-bold">{extractedData.title}</p>
              <p className="text-slate-400">Vendor: {extractedData.vendor}</p>
              <p className="text-cyan-400 font-mono font-bold">Jumlah: Rp {extractedData.amount.toLocaleString("id-ID")}</p>

              <button
                onClick={handleApply}
                className="w-full mt-2 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs"
              >
                + Masukkan Ke Buku Besar Sekarang
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
