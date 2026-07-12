# Vastravybe 🖤

> **Premium minimalist wear for the modern soul. Pure aesthetics, no compromises.**

Vastravybe is a full-stack e-commerce web application for a premium, minimalist t-shirt brand. Built with vanilla HTML, CSS,
and JavaScript, it features Firebase-powered authentication and Firestore as its database backend.

---

## ✨ Features

- 🛍️ **Product Catalog** — Dynamically loaded product grid on the home page
- 🔐 **User Authentication** — Firebase Auth with email/password login & registration
- 📧 **OTP Verification** — Email OTP via EmailJS for secure registration
- 🛒 **Shopping Cart** — Add to cart, manage quantities, and view totals
- ❤️ **Wishlist** — Save favourite products for later
- 💳 **Checkout** — Full checkout flow with order placement
- 📦 **Order History** — View past orders from the account page
- 👤 **User Account** — Personalised greeting, profile management, and logout
- 🌗 **Dark / Light Mode** — Theme toggle persisted across sessions
- 📱 **Responsive Design** — Mobile-friendly layout with hamburger navigation

---

## 🗂️ Project Structure

```
vastravybe/
├── index.html          # Home page — hero section & product grid
├── login.html          # Login page with forgot-password flow
├── register.html       # Registration page with OTP verification
├── product.html        # Individual product detail page
├── cart.html           # Shopping cart
├── wishlist.html       # Saved / wishlisted items
├── checkout.html       # Checkout & payment flow
├── orders.html         # Order history
├── account.html        # User profile & account management
├── success.html        # Order confirmation page
│
├── css/
│   └── style.css       # Global styles & design system
│
├── js/
│   ├── app.js          # Core app logic (products, cart, wishlist, theme)
│   ├── auth.js         # Firebase Auth, login, registration, OTP flow
│   └── config.js       # Firebase & EmailJS configuration
│
└── images/             # Brand assets & product images
```

---

## 🚀 Getting Started

### Prerequisites

- A modern browser (Chrome, Firefox, Edge)
- A local development server (e.g. VS Code **Live Server** extension)

> ⚠️ **Important:** Firebase modules use ES module imports over HTTPS. Opening `index.html` directly as a `file://` URL will
>  cause CORS errors. Always serve via a local server.

### Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/Raghunandansaw/vastravybe.git
   cd vastravybe
   ```

2. **Open with Live Server**
   - In VS Code, right-click `index.html` → **Open with Live Server**
   - Or use any static file server:
     ```bash
     npx serve .
     ```

3. **Visit** `http://localhost:5500` (or whatever port your server uses)

---

## 🔧 Tech Stack

| Layer        | Technology                        |
|--------------|-----------------------------------|
| Markup       | HTML5                             |
| Styling      | Vanilla CSS (custom design system)|
| Logic        | Vanilla JavaScript (ES6+)         |
| Auth & DB    | Firebase v10 (Auth + Firestore)   |
| Email / OTP  | EmailJS                           |
| Fonts        | Google Fonts — Outfit             |

---

## 🔑 Configuration

Firebase and EmailJS credentials are stored in [`js/config.js`](js/config.js) and also inlined in [`js/auth.js`](js/auth.js).

To use your own Firebase project:

1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a project.
2. Enable **Authentication** (Email/Password provider).
3. Enable **Firestore Database**.
4. Replace the config object in `js/config.js` and `js/auth.js`:

```js
export const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.firebasestorage.app",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

5. For OTP emails, set up an [EmailJS](https://www.emailjs.com/) account and update `emailJsConfig` accordingly.

---

## 🗄️ Firestore Data Model

```
Firestore
├── metadata/
│   └── userCounter          { count: <number> }
│
├── uidMapping/
│   └── <firebase_uid>       { customId: "id<N>" }
│
└── users/
    └── id<N>
        ├── userId
        ├── firebaseUid
        ├── firstName
        ├── lastName
        ├── email
        ├── mobile
        ├── createdAt
        └── orderCount
```

---

## 📄 Pages Overview

| Page             | File               | Description                              |
|------------------|--------------------|------------------------------------------|
| Home             | `index.html`       | Hero banner + dynamic product grid       |
| Product Detail   | `product.html`     | Single product view with add-to-cart     |
| Cart             | `cart.html`        | Cart items, quantities, totals           |
| Wishlist         | `wishlist.html`    | Saved favourite products                 |
| Checkout         | `checkout.html`    | Shipping info + order placement          |
| Order Success    | `success.html`     | Post-purchase confirmation               |
| Orders           | `orders.html`      | Past order history                       |
| Account          | `account.html`     | User profile & settings                  |
| Login            | `login.html`       | Login + forgot password                  |
| Register         | `register.html`    | Sign-up with OTP email verification      |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📜 License

© 2026 Vastravybe. All rights reserved.
