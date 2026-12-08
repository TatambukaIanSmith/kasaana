# Kasaana Herbal Products Management System - Project Structure

## Overview
This document outlines the modular folder structure for the Kasaana KHPMS system.

## Directory Structure

```
kasaana-system/
├── app/                          # Next.js App Router pages
│   ├── (auth)/                   # Authentication routes group
│   │   ├── login/
│   │   │   └── page.tsx         # Login page
│   │   └── register/
│   │       └── page.tsx         # Registration page (if needed)
│   │
│   ├── dashboard/                # Main dashboard
│   │   └── page.tsx
│   │
│   ├── products/                 # Products module
│   │   ├── page.tsx             # Products list
│   │   ├── [id]/                # Product details
│   │   │   └── page.tsx
│   │   └── new/                 # Create product
│   │       └── page.tsx
│   │
│   ├── raw-materials/            # Raw materials module
│   │   ├── page.tsx
│   │   ├── [id]/
│   │   │   └── page.tsx
│   │   └── new/
│   │       └── page.tsx
│   │
│   ├── procurement/              # Procurement module
│   │   ├── page.tsx
│   │   ├── purchase-orders/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx
│   │   │   └── new/
│   │   │       └── page.tsx
│   │   └── goods-received/
│   │       ├── page.tsx
│   │       └── [id]/
│   │           └── page.tsx
│   │
│   ├── production/               # Production module
│   │   ├── page.tsx
│   │   ├── orders/
│   │   │   └── page.tsx
│   │   ├── batches/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   └── recipes/
│   │       ├── page.tsx
│   │       └── [id]/
│   │           └── page.tsx
│   │
│   ├── quality/                  # Quality control module
│   │   ├── page.tsx
│   │   ├── inspections/
│   │   │   └── page.tsx
│   │   └── batch-release/
│   │       └── page.tsx
│   │
│   ├── inventory/                # Inventory module
│   │   ├── page.tsx
│   │   ├── balances/
│   │   │   └── page.tsx
│   │   ├── transactions/
│   │   │   └── page.tsx
│   │   └── stocktaking/
│   │       ├── page.tsx
│   │       └── [id]/
│   │           └── page.tsx
│   │
│   ├── sales/                    # Sales module
│   │   ├── page.tsx
│   │   ├── orders/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx
│   │   │   └── new/
│   │   │       └── page.tsx
│   │   ├── invoices/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   └── payments/
│   │       ├── page.tsx
│   │       └── new/
│   │           └── page.tsx
│   │
│   ├── customers/                # Customers module
│   │   ├── page.tsx
│   │   ├── [id]/
│   │   │   └── page.tsx
│   │   └── new/
│   │       └── page.tsx
│   │
│   ├── finance/                  # Finance module
│   │   ├── page.tsx
│   │   ├── journal-entries/
│   │   │   └── page.tsx
│   │   ├── expenses/
│   │   │   ├── page.tsx
│   │   │   └── new/
│   │   │       └── page.tsx
│   │   └── accounts/
│   │       └── page.tsx
│   │
│   ├── reports/                  # Reports module
│   │   ├── page.tsx
│   │   ├── sales/
│   │   │   └── page.tsx
│   │   ├── inventory/
│   │   │   └── page.tsx
│   │   ├── production/
│   │   │   └── page.tsx
│   │   └── financial/
│   │       └── page.tsx
│   │
│   ├── admin/                    # Admin module
│   │   ├── users/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx
│   │   │   └── new/
│   │   │       └── page.tsx
│   │   ├── roles/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── audit/
│   │   │   └── page.tsx
│   │   └── settings/
│   │       └── page.tsx
│   │
│   ├── api/                      # API routes
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   ├── logout/
│   │   │   └── session/
│   │   ├── products/
│   │   ├── raw-materials/
│   │   ├── procurement/
│   │   ├── production/
│   │   ├── quality/
│   │   ├── inventory/
│   │   ├── sales/
│   │   ├── customers/
│   │   ├── finance/
│   │   └── reports/
│   │
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles with Tailwind layers
│
├── components/                   # React components
│   ├── ui/                       # Base UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Card.tsx
│   │   ├── Table.tsx
│   │   ├── Badge.tsx
│   │   ├── Modal.tsx
│   │   ├── Loader.tsx
│   │   └── index.ts             # Export barrel
│   │
│   ├── layout/                   # Layout components
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   ├── DashboardLayout.tsx
│   │   └── index.ts
│   │
│   ├── forms/                    # Form components
│   │   ├── LoginForm.tsx
│   │   ├── ProductForm.tsx
│   │   ├── PurchaseOrderForm.tsx
│   │   └── SalesOrderForm.tsx
│   │
│   ├── dashboard/                # Dashboard specific components
│   │   ├── MetricCard.tsx
│   │   ├── StockAlert.tsx
│   │   └── RecentActivity.tsx
│   │
│   ├── products/                 # Product specific components
│   │   ├── ProductCard.tsx
│   │   ├── ProductList.tsx
│   │   └── ProductVariantForm.tsx
│   │
│   ├── production/               # Production specific components
│   │   ├── BatchCard.tsx
│   │   ├── RecipeBuilder.tsx
│   │   └── MaterialIssueForm.tsx
│   │
│   ├── sales/                    # Sales specific components
│   │   ├── OrderCard.tsx
│   │   ├── InvoiceTemplate.tsx
│   │   └── PaymentForm.tsx
│   │
│   └── reports/                  # Report specific components
│       ├── SalesChart.tsx
│       ├── InventoryChart.tsx
│       └── ProductionChart.tsx
│
├── lib/                          # Utility functions
│   ├── utils.ts                  # General utilities (cn, formatters)
│   ├── constants.ts              # App constants
│   └── validators.ts             # Validation functions
│
├── services/                     # API service layers
│   ├── api.ts                    # Base API client
│   ├── auth.service.ts           # Authentication services
│   ├── products.service.ts       # Product services
│   ├── procurement.service.ts    # Procurement services
│   ├── production.service.ts     # Production services
│   ├── inventory.service.ts      # Inventory services
│   ├── sales.service.ts          # Sales services
│   └── reports.service.ts        # Reports services
│
├── types/                        # TypeScript type definitions
│   ├── index.ts                  # Main types export
│   ├── api.types.ts              # API response types
│   └── models.types.ts           # Data model types
│
├── hooks/                        # Custom React hooks
│   ├── useAuth.ts                # Authentication hook
│   ├── usePermissions.ts         # Permission checking
│   ├── useDebounce.ts            # Debounce hook
│   └── useLocalStorage.ts        # Local storage hook
│
├── contexts/                     # React contexts
│   ├── AuthContext.tsx           # Auth context provider
│   └── ThemeContext.tsx          # Theme context (if needed)
│
├── prisma/                       # Database schema
│   ├── schema.prisma             # Prisma schema
│   └── migrations/               # Database migrations
│
├── public/                       # Static assets
│   ├── images/
│   └── documents/
│
├── .env                          # Environment variables
├── .env.example                  # Environment variables template
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── tailwind.config.js            # Tailwind config
├── next.config.ts                # Next.js config
└── README.md                     # Project documentation
```

## Design Principles

### 1. Modular Architecture
- Each module is self-contained
- Clear separation of concerns
- Reusable components across modules

### 2. Component Hierarchy
- **UI Components**: Base building blocks (Button, Input, Card)
- **Layout Components**: Page structure (Sidebar, Header)
- **Feature Components**: Business-specific (ProductCard, BatchCard)
- **Page Components**: Route-specific implementations

### 3. CSS Strategy (Tailwind with @layer)
```css
@layer base {
  /* Base element styles */
}

@layer components {
  /* Reusable component classes */
  .btn-primary { ... }
  .input { ... }
}

@layer utilities {
  /* Custom utility classes */
}
```

### 4. Type Safety
- Centralized type definitions in `/types`
- Shared interfaces across frontend and API
- Strict TypeScript configuration

### 5. Service Layer Pattern
- All API calls go through service files
- Consistent error handling
- Request/response type safety

### 6. Code Organization Rules
- Maximum 300 lines per component file
- Extract complex logic into hooks
- Use barrel exports (index.ts) for clean imports
- Co-locate related files

## Import Aliases

Configure in `tsconfig.json`:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./"],
      "@/components/*": ["components/*"],
      "@/lib/*": ["lib/*"],
      "@/services/*": ["services/*"],
      "@/types/*": ["types/*"],
      "@/hooks/*": ["hooks/*"]
    }
  }
}
```

## Naming Conventions

### Files
- Components: PascalCase (`ProductCard.tsx`)
- Utilities: camelCase (`utils.ts`)
- Services: camelCase with suffix (`auth.service.ts`)
- Types: camelCase with suffix (`api.types.ts`)

### Components
- React components: PascalCase
- Functions: camelCase
- Constants: UPPER_SNAKE_CASE

### CSS Classes
- Use Tailwind utility classes
- Custom components: kebab-case (`.btn-primary`)
- BEM for complex components if needed

## Development Workflow

1. **Create feature branch** from main
2. **Design UI components** first (this phase)
3. **Define TypeScript types** based on UI needs
4. **Implement API routes** matching frontend requirements
5. **Connect frontend to backend** via service layer
6. **Test and refine** each module
7. **Document** as you build

## Next Steps (In Order)

1. ✅ **UI Design & Component Library** (Current)
2. **Database Schema Design** based on UI requirements
3. **API Route Implementation**
4. **Authentication & Authorization**
5. **Core Module Implementation** (Products, Procurement, Production)
6. **Sales & Finance Modules**
7. **Reporting & Analytics**
8. **Testing & Deployment**
