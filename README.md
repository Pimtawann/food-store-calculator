# Food Store Calculator
A JavaScript-based calculator system for computing food order totals with support for member and special item discounts.

## Features
- Calculate subtotal from food orders
- Apply member discount (10%)
- Apply special item discount (5% when ordering 2+ of orange, pink, or green items)
- Combine multiple discounts when applicable
- Full test coverage using Jest

## Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

## Installation
1. Clone the repository:
```bash
git clone https://github.com/Pimtawann/food-store-calculator.git
cd food-store-calculator
```

2. Install dependencies:
```bash
npm install
```

## Running Tests
Run all tests:
```bash
npm test
```

## Project Structure
```
food-store-calculator/
├── calculate.js         # Core subtotal calculation logic
├── discount.js          # Discount calculation functions
├── menu.js              # Food menu data
├── test/
│   └── calculate.test.js # Test suite
├── package.json
└── README.md
```
