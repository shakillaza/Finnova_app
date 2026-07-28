export type DeviceViewMode = 'desktop' | 'tablet' | 'mobile-android' | 'mobile-ios';

export type TransactionType = 'INCOME' | 'EXPENSE' | 'INVOICE' | 'PAYROLL' | 'TAX';
export type TransactionStatus = 'PAID' | 'PENDING' | 'OVERDUE' | 'PROCESSING';

export interface Transaction {
  id: string;
  date: string;
  title: string;
  category: string;
  department: string;
  amount: number;
  type: TransactionType;
  status: TransactionStatus;
  reference: string;
  vendorOrClient: string;
  taxPpn?: number;
  taxPph?: number;
  paymentMethod: string;
  aiVerified?: boolean;
  notes?: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientName: string;
  clientEmail: string;
  clientTaxId?: string;
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  ppnAmount: number; // PPN 11%
  pphAmount: number; // PPh 23 or 21
  totalAmount: number;
  status: 'PAID' | 'UNPAID' | 'OVERDUE' | 'DRAFT';
  notes?: string;
}

export interface CashFlowDataPoint {
  month: string;
  income: number;
  expense: number;
  netCashFlow: number;
  projectedIncome?: number;
  projectedExpense?: number;
}

export interface CompanyMetrics {
  totalCash: number;
  revenueYtd: number;
  expensesYtd: number;
  netProfitYtd: number;
  netProfitMargin: number;
  ebitda: number;
  runwayMonths: number;
  dsoDays: number; // Days Sales Outstanding
  healthScore: number;
  cashGrowthMoM: number;
  revenueGrowthYoY: number;
}

export interface APIIntegration {
  id: string;
  name: string;
  category: 'BANKING' | 'PAYMENT_GATEWAY' | 'TAX_DJP' | 'ERP' | 'FX_TREASURY';
  status: 'CONNECTED' | 'SYNCING' | 'DISCONNECTED' | 'ERROR';
  lastSync: string;
  endpointUrl: string;
  apiKeyMasked: string;
  recordsSyncedToday: number;
  iconName: string;
  provider: string;
}

export interface WebhookLog {
  id: string;
  timestamp: string;
  source: string;
  event: string;
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  payloadSummary: string;
  amount?: number;
}

export interface AIChatMessage {
  id: string;
  sender: 'USER' | 'AI';
  text: string;
  timestamp: string;
  isError?: boolean;
}

export interface AIFinancialHealth {
  score: number;
  summary: string;
  strengths: string[];
  risks: string[];
  recommendations: string[];
  taxSavingsTip: string;
  cashFlowProjectionNote: string;
}

export type ActiveTab = 
  | 'dashboard' 
  | 'transactions' 
  | 'invoices' 
  | 'ai-cfo' 
  | 'forecasting' 
  | 'integrations' 
  | 'reports' 
  | 'settings';
