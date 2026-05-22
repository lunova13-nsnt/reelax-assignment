# Reelax – Billing & Checkout UI

A pixel-perfect React implementation of the Reelax assignment Figma design.

## 🚀 Setup & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 🏗️ Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Topbar.jsx          # Top navigation bar
│   ├── Topbar.module.css
│   ├── BillingForm.jsx     # Left panel – billing details form
│   ├── BillingForm.module.css
│   ├── OrderSummary.jsx    # Right panel – order summary + coupon
│   └── OrderSummary.module.css
├── pages/
│   ├── CheckoutPage.jsx    # Main page composing all components
│   └── CheckoutPage.module.css
├── main.jsx
├── App.jsx
└── index.css
```

## ✅ Features Implemented

- **Topbar** – Search, Upgrade, Create Campaign, avatar
- **Billing Form** – Company Name, Email, GST, PAN, Premise, Street, State (dropdown), City (dropdown linked to state), Country, Pin Code
- **Order Summary** – Plan display (₹4,999/month · Startup), Upgrade to Growth Plan button
- **Wallet Balance** – Apply/Remove toggle (₹500 discount)
- **Apply Coupon** – Collapsible section, input + Apply button, WELCOME20 / ANNUAL50 selectable items with radio UI
- **Price Breakdown** – Subtotal, Tax (18% GST), dynamic discount, Total due today
- **Proceed to Payment** – Success screen on click
- **Responsive** – Works on mobile and tablet
- **Pixel-perfect** – Inter font, exact colors (#1977F2 blue, #111827 dark, #6B7280 gray), exact border-radius, shadows, spacing from Figma

## 🎨 Design Tokens

| Token | Value |
|---|---|
| Primary Blue | `#1977F2` |
| Text Dark | `#111827` |
| Text Gray | `#6B7280` |
| Border | `#E5E7EB` |
| Input BG | `#F8FAFC` |
| Border Radius (card) | `10px` |
| Border Radius (input) | `4px` |
| Font | Inter (400/500/600/700/800) |
