<div align="center">

# 🍔 FoodieHub — Restaurant Ordering Website

**Good Food • Good Mood**

A modern, responsive restaurant website built with **HTML5, CSS3, Bootstrap 5, and jQuery** — browse the menu, grab seasonal offers, add items to a live cart, and check out, all with a clean food-delivery-app feel.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com)
[![jQuery](https://img.shields.io/badge/jQuery-3.6-0769AD?style=for-the-badge&logo=jquery&logoColor=white)](https://jquery.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#-license)

[Features](#-features) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Project Structure](#-project-structure) • [Pages](#-pages) • [Screenshots](#-screenshots) • [Roadmap](#-roadmap)

</div>

---

## 📖 About

**FoodieHub** is a front-end restaurant website that lets visitors explore the menu, discover special offers, and place a mock order through a fully working shopping cart — all without a backend. Cart data persists in the browser using `localStorage`, so items stay in the cart even after a page refresh.

It's built as a front-end portfolio project to showcase responsive UI design, component-style HTML includes (shared header/footer), and vanilla-jQuery cart logic — no framework, no build step, just open it in a browser.

## ✨ Features

| | |
|---|---|
| 🏠 **Landing Page** | Eye-catching hero section, popular dishes, and call-to-action to order now |
| 🍕 **Food Menu** | Browse dishes by category with images, names, and prices |
| 🎉 **Special Offers** | Dedicated deals page with discounted combos |
| 🛒 **Shopping Cart** | Add, increase/decrease quantity, remove items — persisted via `localStorage` |
| 💳 **Checkout Flow** | Review order total and proceed to checkout |
| 🖼️ **Gallery** | Visual showcase of dishes and restaurant ambience |
| 🔐 **Login & Signup** | User-facing auth pages for a complete site flow |
| 📞 **About & Contact** | Restaurant story and a contact page for inquiries |
| 📱 **Fully Responsive** | Built on Bootstrap 5 grid — looks great on mobile, tablet, and desktop |
| 🧩 **Reusable Header/Footer** | Shared `header.html` / `footer.html` injected across every page |

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 (multi-page, shared header/footer includes) |
| Styling | CSS3 (custom styles), Bootstrap 5.3 |
| Icons & Fonts | Font Awesome 6, Google Fonts (Poppins) |
| Interactivity | jQuery 3.6, vanilla JavaScript |
| State/Persistence | Browser `localStorage` (cart) |
| Tooling | VS Code + Live Server |

## 🗺️ Site Flow

```mermaid
flowchart LR
    A["🏠 Home"] --> B["🍕 Menu"]
    A --> C["🎉 Offers"]
    A --> D["🖼️ Gallery"]
    A --> E["ℹ️ About"]
    A --> F["📞 Contact"]
    B -->|Add to Cart| G["🛒 Cart"]
    C -->|Add to Cart| G
    G --> H["💳 Checkout"]
    A --> I["🔐 Login"]
    A --> J["📝 Signup"]
```

## 🚀 Getting Started

### Prerequisites

- Any modern web browser (Chrome, Edge, Firefox)
- (Optional) [VS Code](https://code.visualstudio.com/) with the **Live Server** extension for auto-reload

### 1. Clone the repository

```bash
git clone https://github.com/Manaswi-Nimje/foodiehub-web-application.git
cd foodiehub-web-application
```

### 2. Run it

Since this is a static site, no build step or `npm install` is required — just open it:

**Option A — Live Server (recommended)**
```bash
# In VS Code: right-click index.html → "Open with Live Server"
```

**Option B — Directly in browser**
```bash
# Simply open index.html in your browser
```

Then open your browser at **`http://127.0.0.1:5500`** (or wherever your server serves it) 🎉

> 💡 Note: `header.html` and `footer.html` are loaded dynamically via jQuery `$.load()`, so the site must be served over `http://` (Live Server, or any local server) rather than opened as a raw `file://` path, or the includes won't load.

## 📁 Project Structure

```
FoodieHub-Restaurant/
├── images/                 # Dish photos, chef photos, logo, hero banner
├── Screenshots/            # README preview images
├── css/
│   └── style.css           # Custom site-wide styling
├── js/
│   └── script.js           # Cart logic (add/update/remove, localStorage)
├── header.html              # Shared navbar (injected into every page)
├── footer.html               # Shared footer (injected into every page)
├── index.html                 # Landing page
├── menu.html                  # Food menu
├── offers.html                 # Special offers / deals
├── gallery.html                  # Photo gallery
├── about.html                     # About the restaurant
├── contact.html                    # Contact form
├── login.html                       # Login page
├── signup.html                       # Signup page
├── cart.html                          # Shopping cart
└── checkout.html                       # Checkout page
```

## 🧭 Pages

| Page | File | Description |
|---|---|---|
| Home | `index.html` | Hero banner, popular dishes, intro to FoodieHub |
| Menu | `menu.html` | Full food menu with "Add to Cart" on every item |
| Offers | `offers.html` | Discounted combos and limited-time deals |
| Gallery | `gallery.html` | Photo showcase of food and ambience |
| About | `about.html` | Restaurant story and chef highlights |
| Contact | `contact.html` | Contact details and inquiry form |
| Login | `login.html` | User login form |
| Signup | `signup.html` | New user registration form |
| Cart | `cart.html` | View, update, and remove cart items |
| Checkout | `checkout.html` | Final order summary |

## 📸 Screenshots

## Home
![Home](Restaurant/Screenshots/Home.png)

## Header / Navigation
![Header](Restaurant/Screenshots/Header.png)

## Menu
![Menu](Restaurant/Screenshots/Menu.png)

## Offers
![Offers](Restaurant/Screenshots/Offers.png)

## Gallery
![Gallery](Restaurant/Screenshots/Gallery.png)

## About
![About](Restaurant/Screenshots/About.png)

## Contact
![Contact](Restaurant/Screenshots/Contact.png)

## Cart
![Cart](Restaurant/Screenshots/Cart.png)

## Footer
![Footer](Restaurant/Screenshots/Footer.png)

## 🛒 How the Cart Works

- Clicking **Add to Cart** on the Menu or Offers page reads the item's name and price and pushes it into a `cart` array.
- The cart array is saved to `localStorage`, so it survives page reloads.
- The cart badge in the navbar updates live to reflect the item count.
- On `cart.html`, users can increase/decrease quantity or remove items entirely, with the total recalculated instantly.

## 🗺️ Roadmap

- [ ] Connect to a real backend (Node.js/Express + MongoDB) for orders & auth
- [ ] Real payment gateway integration at checkout
- [ ] User order history
- [ ] Admin panel to manage menu items and offers
- [ ] Dark mode
- [ ] Search & filter on the Menu page

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the **MIT License**.

## 👩‍💻 Author

## 👩‍💻 Author

**Manaswi Nimje**
[GitHub](https://github.com/Manaswi-Nimje) · [Repository](https://github.com/Manaswi-Nimje/foodiehub-web-application)
<div align="center">

⭐ If you found this project useful, consider giving it a star!

</div>
