# 🛍️ MyShop – MERN Stack E-Commerce Application

MyShop is a full-stack e-commerce web application built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js). It features a secure **OTP-based authentication system** and category-wise product browsing, with all product data delivered through RESTful APIs.

> 🚧 **Status:** Under active development. New features are being added regularly.

---

## ✨ Features

### 🔐 Secure Authentication
- **User Registration** – new users sign up and their details are stored in **MongoDB Atlas**.
- **Login with OTP Verification** – after entering email and password, a one-time password (OTP) is sent to the user's registered email.
- **OTP Expiry** – each OTP is valid for **2 minutes** for added security.
- **Resend OTP** – if the OTP expires, the user can request a new one with a single click.
- **Redirect to Home** – after successful verification, the user is taken to the home page.

### 🛒 Product Browsing
- **Category Sections** – products are organised into **Products, Fashion, and Electronics**.
- **Category Filtering** – selecting a section displays only the products from that category.
- **Product Details Page** – clicking a product shows complete information:
  - Product name
  - Price
  - Brand
  - Description
  - Stock availability
  - Discount

### 🔌 API-Driven Data
- All product data is fetched dynamically from **RESTful APIs** built with Node.js and Express.js.

---

## 🧰 Tech Stack

| Layer      | Technology                         |
|------------|------------------------------------|
| Frontend   | React.js                           |
| Backend    | Node.js, Express.js                |
| Database   | MongoDB Atlas (Mongoose)           |
| Auth       | Email-based OTP verification       |
| Tools      | Git, GitHub, VS Code, Postman      |

> Add any other libraries you used (for example Tailwind CSS, Axios, Nodemailer) to this table.

---

## 🔄 Authentication Flow

```
Register  →  Login (Email + Password)  →  OTP sent to Email
          →  Enter OTP within 2 minutes  →  Home Page
          (OTP expired? →  Click "Resend OTP")
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or later)
- A MongoDB Atlas account
- An email account for sending OTPs

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/chetanishi/MyShop-FrontendRepo.git
   cd MyShop-FrontendRepo
   ```

2. **Install dependencies**
   ```bash
   # Backend
   cd backend
   npm install

   # Frontend
   cd ../frontend
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the backend folder (names below are examples – use the ones in your code):
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_atlas_connection_string
   EMAIL_USER=your_email_address
   EMAIL_PASS=your_email_app_password
   ```

4. **Run the application**
   ```bash
   # Start backend
   cd backend
   npm start

   # Start frontend (in a new terminal)
   cd frontend
   npm run dev
   ```

---

## 🗺️ Roadmap

- [x] User registration and login
- [x] OTP verification with 2-minute expiry and resend option
- [x] Category-wise product listing
- [x] Product details page
- [ ] Add more features here (for example cart, checkout, orders)

---

## 👨‍💻 Author

**Chetan Anil Ishi**
MERN Stack Developer | Surat, Gujarat, India

- GitHub: [github.com/chetanishi](https://github.com/chetanishi)
- LinkedIn: [linkedin.com/in/chetanishi](https://linkedin.com/in/chetanishi)
- Email: chetanishi986@gmail.com

---

⭐ If you like this project, consider giving it a star!
