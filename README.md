# Product Catalog

A dynamic product catalog developed as part of the RevoU Software Engineering Week 5 Code Challenge.

The application allows users to browse products through cascading dropdown filters based on main category, subcategory, and brand. Filter selections are synchronized with URL search parameters to preserve the current state when the browser is refreshed.

## Challenge Objective

Build a dynamic product catalog page with cascading dropdown filters.

This challenge evaluates the ability to:

- Manage dependent states.
- Utilize URL-based state management.
- Handle DOM elements according to strict specifications.
- Implement responsive styling.

## Technical Constraints

The implementation follows the technical constraints specified in the challenge brief.

| Requirement | Implementation |
|---|---|
| Routing | React Router DOM |
| Routing approach | React Router Data API |
| Router configuration | `createBrowserRouter` |
| Data loading | React Router `loader` |
| Styling | Tailwind CSS |
| State management | React Router and React built-in hooks |

### Library Restrictions

The following external state-management and form libraries are not used:

- Redux
- Zustand
- React Hook Form

The application relies on React Router and React built-in capabilities to manage filter state and application navigation.

## Functional Requirements

### 1. Initial State

When the application initially loads:

- Main Category is populated with the available categories.
- Sub-Category is empty and disabled.
- Brand is empty and disabled.
- All eight products are displayed.

### 2. Cascading Dropdown Behavior

The dropdowns depend on the preceding selection.

- Selecting a Main Category populates the Sub-Category dropdown with relevant options and enables it.
- Selecting a Sub-Category populates the Brand dropdown with relevant options and enables it.
- Changing a parent selection clears its dependent selections.

### 3. Strict DOM Attributes

The three select elements include the exact required `name` attributes:

| Dropdown | Required Attribute |
|---|---|
| Main Category | `name="category"` |
| Sub-Category | `name="subcategory"` |
| Brand | `name="brand"` |

### 4. Dynamic UI Updates

The breadcrumb navigation and main content area automatically update according to the currently selected filter combinations.

The product list displays only products matching the selected filters.

### 5. Strict DOM Elements and Classes

The implementation includes the following required DOM specifications:

**Breadcrumb wrapper**

- Class: `product-breadcrumb`
- Attribute: `aria-label="breadcrumb"`

**Main content area**

- Uses the semantic HTML `<section>` element to wrap the product list.

### 6. State Persistence

Filter selections are synchronized with URL Search Parameters.

For example:

```text
?category=C1&subcategory=S1&brand=B1
```

This allows the selected filter conditions to be preserved when the browser is refreshed.

### 7. Reset Functionality

The Reset Filter button:

- Clears all selected filters.
- Removes the applied URL search parameters.
- Returns the application to its initial state.
- Displays all eight products.
- Keeps only the Main Category dropdown populated and enabled.

### 8. Data Loading

The application uses the JSON dummy data supplied in the challenge brief.

React Router's loader function is used to load the catalog data and provide the information required by the application.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Application foundation |
| React 19 | UI development |
| TypeScript | Type safety |
| React Router DOM 7 | Data API routing and navigation |
| Tailwind CSS 4 | Styling |
| pnpm | Package management |

Next.js provides the application layout and entry point, while React Router DOM handles the catalog's browser-based routing and data loading.

## Features

- Dynamic product catalog.
- Three cascading dropdown filters.
- Category, subcategory, and brand filtering.
- Dynamic breadcrumb navigation.
- URL-based filter synchronization.
- Filter persistence after browser refresh.
- Reset Filter functionality.
- Responsive product grid.
- Product count based on the current selection.

## Product Data

The application uses the original dummy data provided in the challenge brief.

| Data | Quantity |
|---|---:|
| Main Categories | 2 |
| Subcategories | 4 |
| Brands | 8 |
| Products | 8 |
| **Total Records** | **22** |

### Data Relationships

```text
Category
   └── Subcategory
          └── Brand
                 └── Product
```

The relationships are established using the provided IDs:

- `categoryId`
- `subCategoryId`
- `brandId`

The original product names, IDs, relationships, and prices are preserved.

## Project Structure

```text
product-catalog/
├── public/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   └── catalog/
│   │       ├── Breadcrumb.tsx
│   │       ├── CatalogApp.tsx
│   │       ├── CatalogPage.tsx
│   │       ├── FilterPanel.tsx
│   │       └── ProductList.tsx
│   │
│   ├── data/
│   │   └── catalog-data.ts
│   │
│   ├── router/
│   │   └── catalog-router.tsx
│   │
│   └── types/
│       └── catalog.ts
│
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- pnpm

### Installation

Clone the repository:

```bash
git clone <your-github-repository-url>
```

Navigate to the project directory:

```bash
cd product-catalog
```

Install the project dependencies:

```bash
pnpm install
```

### Development

Start the development server:

```bash
pnpm dev
```

Open the application at:

[http://localhost:3000](http://localhost:3000)

### Production Build

Create a production build:

```bash
pnpm build
```

Start the production server:

```bash
pnpm start
```

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint |
| `pnpm exec tsc --noEmit` | Check TypeScript types |

## Application Screenshots

The following screenshots demonstrate the application's initial state, cascading dropdown behavior, and filtered product results.

### Initial State

The Main Category dropdown is populated, while Sub-Category and Brand are disabled. All products are displayed.

![Initial product catalog](docs/screenshots/initial-state.png)

### Category Selection

Selecting a main category populates the relevant subcategories and updates the product list.

![Product catalog with category selected](docs/screenshots/category-selected.png)

### Complete Filter Selection

Selecting a subcategory and brand updates the breadcrumb and displays the matching product.

![Product catalog with category, subcategory, and brand selected](docs/screenshots/brand-selected.png)

## Grading Criteria

The challenge evaluates the implementation across four components.

### 1. Documentation

Provide a clear and structured explanation of the application, its implementation, and how to run the project.

### 2. Problem-Solving Approach

Demonstrate an efficient approach to managing dependent dropdowns, filtering product data, and synchronizing application state with URL search parameters.

### 3. Code Quality

Maintain clean, readable, and maintainable code through appropriate component structure, TypeScript definitions, and straightforward implementation.

### 4. Correctness

Ensure the application correctly satisfies the functional requirements and technical specifications described in the challenge brief.

## Deliverables

The completed challenge includes the following deliverables:

### 1. Source Code Repository

A public GitHub repository containing the complete source code of the application.

The repository link must be submitted through the designated Coda document.

### 2. Visual Documentation

Screenshots of the final working application demonstrating:

- Cascading dropdowns in action.
- The populated product list.
- The selected filter combinations.

Screenshots are included directly in this README file and can also be attached to the Coda submission.

---

RevoU Software Engineering Bootcamp — Week 5 Code Challenge