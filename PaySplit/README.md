# PaySplit

PaySplit is a salary management and automated budgeting application that helps users organise their income by splitting their salary into different wallets and beneficiaries based on their financial needs.

The goal is to make it easier to manage income, plan expenses, save towards specific goals, and keep track of transactions from one dashboard.

## Features

- **User Authentication:** Account registration, login, email verification, and password setup.
- **KYC Verification:** Identity verification and account onboarding.
- **Dashboard:** A central place to view account information and financial activities.
- **Balance Summary:** Displays salary account balance, wallet information, and split allocation details.
- **Cash Flow:** Provides an overview of income and how money is distributed.
- **Salary Partition:** Shows how salary is allocated between wallets and beneficiaries, including the remaining balance.
- **Wallet Management:** Allows users to organise money into different wallets.
- **Recent Activity:** Displays recent financial activities.
- **Onboarding Progress:** Tracks account verification and setup progress.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Tailwind CSS
- React Router
- Axios
- Lucide React

## Project Structure

The project is organised into reusable components, pages, layouts, and service files.

```text
src/
├── components/
├── layouts/
├── pages/
│   ├── LandingPage/
│   ├── Dashboard/
│   ├── KYC/
│   ├── Setup/
│   └── Transactions/
├── service/
├── utils/
├── App.jsx
└── main.jsx
```

- **components:** Reusable UI components used across the application.
- **layouts:** Shared layouts for application pages.
- **pages:** Main application pages and their related components.
- **service:** API functions used to communicate with the backend.
- **utils:** Helper functions used throughout the application.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/DevBukola/PaySplit__Project.git
```

2. Navigate into the project folder:

```bash
cd Paysplit
```

3. Install the dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## API Integration

PaySplit communicates with a backend API using Axios.

API requests are organised into service files to keep data-fetching logic separate from the UI components.

Examples include:

- Authentication API
- Dashboard API
- Transaction API
- Wallet API
- Split Rule API
- KYC API
- Setup API

## Development Approach

The project uses reusable React components and a component-based structure to make the application easier to maintain.

API calls are handled separately from the presentation layer, while React state and hooks are used to manage application data and user interactions.

The interface is designed to provide a simple and clear experience for managing salary allocations and tracking financial activities.

---

**PaySplit**  
_Making salary management and budgeting easier._
