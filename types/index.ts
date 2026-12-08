// User and Authentication Types
export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  employeeNumber?: string;
  phone?: string;
  department?: string;
  jobTitle?: string;
  status: 'active' | 'suspended' | 'inactive';
  roles: Role[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Role {
  id: string;
  name: string;
  description?: string;
  permissions: Permission[];
  isSystemRole: boolean;
}

export interface Permission {
  id: string;
  code: string;
  description: string;
  module: string;
}

export interface Session {
  user: User;
  expiresAt: Date;
}

// Product Types
export interface Product {
  id: string;
  productCode: string;
  name: string;
  description?: string;
  status: 'active' | 'inactive';
  variants: ProductVariant[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductVariant {
  id: string;
  productId: string;
  variantCode: string;
  bottleSize: number;
  unitId: string;
  sellingUnit: string;
  prices: ProductPrice[];
}

export interface ProductPrice {
  id: string;
  variantId: string;
  customerType: 'retail' | 'wholesale' | 'distributor';
  price: number;
  validFrom: Date;
  validTo?: Date;
}

// Raw Material Types
export interface RawMaterial {
  id: string;
  materialCode: string;
  name: string;
  categoryId: string;
  baseUnitId: string;
  reorderLevel: number;
  status: 'active' | 'inactive';
  currentStock: number;
  createdAt: Date;
}

export interface MaterialBatch {
  id: string;
  materialId: string;
  supplierId: string;
  batchNumber: string;
  expiryDate?: Date;
  receivedQuantity: number;
  availableQuantity: number;
  receivedAt: Date;
}

// Supplier Types
export interface Supplier {
  id: string;
  supplierCode: string;
  name: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  address?: string;
  status: 'active' | 'inactive';
  createdAt: Date;
}

// Procurement Types
export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  orderDate: Date;
  expectedDate?: Date;
  status: 'draft' | 'pending' | 'approved' | 'received' | 'cancelled';
  items: PurchaseOrderItem[];
  totalAmount: number;
  createdBy: string;
  createdAt: Date;
}

export interface PurchaseOrderItem {
  id: string;
  purchaseOrderId: string;
  materialId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface GoodsReceivedNote {
  id: string;
  grnNumber: string;
  purchaseOrderId: string;
  receivedBy: string;
  receivedAt: Date;
  status: 'pending' | 'approved';
  items: GoodsReceivedItem[];
}

export interface GoodsReceivedItem {
  id: string;
  grnId: string;
  materialId: string;
  orderedQuantity: number;
  acceptedQuantity: number;
  rejectedQuantity: number;
  batchNumber?: string;
  expiryDate?: Date;
}

// Production Types
export interface Recipe {
  id: string;
  productId: string;
  name: string;
  status: 'draft' | 'active' | 'inactive';
  currentVersion?: RecipeVersion;
  versions: RecipeVersion[];
}

export interface RecipeVersion {
  id: string;
  recipeId: string;
  versionNumber: number;
  expectedOutput: number;
  approvedBy?: string;
  approvedAt?: Date;
  items: RecipeItem[];
}

export interface RecipeItem {
  id: string;
  recipeVersionId: string;
  materialId: string;
  quantity: number;
  unitId: string;
}

export interface ProductionBatch {
  id: string;
  batchNumber: string;
  productionOrderId: string;
  manufacturingDate: Date;
  expiryDate?: Date;
  plannedOutput: number;
  actualOutput: number;
  status: 'planned' | 'in-progress' | 'completed' | 'quarantined' | 'released';
  qualityInspectionId?: string;
  releasedAt?: Date;
  releasedBy?: string;
}

// Quality Types
export interface QualityInspection {
  id: string;
  batchId: string;
  inspectorId: string;
  inspectionDate: Date;
  result: 'pass' | 'fail' | 'conditional';
  status: 'pending' | 'completed';
  parameters: InspectionResult[];
  notes?: string;
}

export interface InspectionResult {
  id: string;
  inspectionId: string;
  parameterId: string;
  observedValue: string;
  outcome: 'acceptable' | 'unacceptable';
}

// Inventory Types
export interface InventoryBalance {
  id: string;
  itemType: 'raw_material' | 'finished_product';
  itemId: string;
  locationId: string;
  batchId?: string;
  quantityOnHand: number;
  quantityReserved: number;
  availableQuantity: number;
}

export interface InventoryTransaction {
  id: string;
  transactionNumber: string;
  itemType: 'raw_material' | 'finished_product';
  itemId: string;
  batchId?: string;
  transactionType: 'receipt' | 'issue' | 'adjustment' | 'transfer';
  quantity: number;
  referenceType: string;
  referenceId: string;
  createdBy: string;
  createdAt: Date;
}

// Sales Types
export interface Customer {
  id: string;
  customerCode: string;
  name: string;
  customerType: 'retail' | 'wholesale' | 'distributor';
  phone?: string;
  email?: string;
  address?: string;
  status: 'active' | 'inactive';
  creditLimit?: number;
  outstandingBalance: number;
}

export interface SalesOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  salesChannel: 'retail' | 'wholesale' | 'distributor' | 'online' | 'direct';
  orderDate: Date;
  status: 'draft' | 'confirmed' | 'dispatched' | 'completed' | 'cancelled';
  items: SalesOrderItem[];
  subtotal: number;
  discount: number;
  total: number;
  paymentStatus: 'unpaid' | 'partial' | 'paid';
  createdBy: string;
}

export interface SalesOrderItem {
  id: string;
  salesOrderId: string;
  variantId: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  totalPrice: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  salesOrderId: string;
  customerId: string;
  issueDate: Date;
  dueDate?: Date;
  total: number;
  paidAmount: number;
  outstandingAmount: number;
  status: 'draft' | 'issued' | 'paid' | 'overdue' | 'cancelled';
}

export interface Payment {
  id: string;
  paymentReference: string;
  customerId: string;
  method: 'cash' | 'mobile_money' | 'bank' | 'card';
  amount: number;
  transactionDate: Date;
  status: 'pending' | 'completed' | 'failed';
  allocations: PaymentAllocation[];
}

export interface PaymentAllocation {
  id: string;
  paymentId: string;
  invoiceId: string;
  allocatedAmount: number;
}

// Financial Types
export interface JournalEntry {
  id: string;
  journalNumber: string;
  transactionDate: Date;
  description: string;
  status: 'draft' | 'posted';
  sourceType?: string;
  sourceId?: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  createdBy: string;
  createdAt: Date;
}

export interface JournalLine {
  id: string;
  journalEntryId: string;
  accountId: string;
  debit: number;
  credit: number;
  description?: string;
}

export interface Expense {
  id: string;
  expenseNumber: string;
  categoryId: string;
  amount: number;
  date: Date;
  description: string;
  status: 'draft' | 'approved' | 'paid';
  attachments?: string[];
  createdBy: string;
}

// Dashboard Types
export interface DashboardMetric {
  label: string;
  value: string | number;
  change?: number;
  changeType?: 'increase' | 'decrease' | 'neutral';
  icon?: React.ReactNode;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string;
  borderColor?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// Form Types
export interface LoginFormData {
  username: string;
  password: string;
  rememberMe?: boolean;
}

export interface ValidationError {
  field: string;
  message: string;
}
