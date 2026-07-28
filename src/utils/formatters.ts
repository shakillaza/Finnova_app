// Utility formatters for financial values, currency, dates, and percentages

export function formatIDR(amount: number): string {
  if (isNaN(amount)) return "Rp 0";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCompactIDR(amount: number): string {
  if (isNaN(amount)) return "Rp 0";
  const abs = Math.abs(amount);
  const sign = amount < 0 ? "-" : "";

  if (abs >= 1_000_000_000_000) {
    return `${sign}Rp ${(abs / 1_000_000_000_000).toFixed(2)} T`; // Triliun
  }
  if (abs >= 1_000_000_000) {
    return `${sign}Rp ${(abs / 1_000_000_000).toFixed(2)} M`; // Miliar
  }
  if (abs >= 1_000_000) {
    return `${sign}Rp ${(abs / 1_000_000).toFixed(1)} Jt`; // Juta
  }
  return formatIDR(amount);
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDateIndo(dateString: string): string {
  try {
    const d = new Date(dateString);
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(d);
  } catch {
    return dateString;
  }
}

export function getStatusBadgeClass(status: string): string {
  switch (status?.toUpperCase()) {
    case "PAID":
    case "COMPLIANT":
    case "CONNECTED":
    case "SUCCESS":
      return "bg-emerald-950/80 text-emerald-400 border border-emerald-500/30";
    case "PENDING":
    case "PROCESSING":
    case "UNPAID":
    case "SYNCING":
      return "bg-amber-950/80 text-amber-400 border border-amber-500/30";
    case "OVERDUE":
    case "NON_COMPLIANT":
    case "DISCONNECTED":
    case "FAILED":
    case "ERROR":
      return "bg-rose-950/80 text-rose-400 border border-rose-500/30";
    default:
      return "bg-slate-800 text-slate-300 border border-slate-700";
  }
}

export function getTypeBadgeClass(type: string): string {
  switch (type?.toUpperCase()) {
    case "INCOME":
      return "text-emerald-400 bg-emerald-950/50 border border-emerald-800/40";
    case "EXPENSE":
      return "text-rose-400 bg-rose-950/50 border border-rose-800/40";
    case "PAYROLL":
      return "text-indigo-400 bg-indigo-950/50 border border-indigo-800/40";
    case "TAX":
      return "text-amber-400 bg-amber-950/50 border border-amber-800/40";
    case "INVOICE":
      return "text-sky-400 bg-sky-950/50 border border-sky-800/40";
    default:
      return "text-slate-400 bg-slate-900 border border-slate-800";
  }
}
