# Nexus Gaming E-commerce 🎮

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Status](https://img.shields.io/badge/status-Development-orange.svg)

**Nexus Gaming** is a high-performance, full-stack e-commerce platform specialized in gaming gear, monitors, and digital products. Built with a modern tech stack to provide a seamless shopping experience.

---

## Features

### Customer Experience (Frontend)
- **User Authentication:** Secure Sign-up and Login system.
- **Advanced Product Discovery:** 
  - Real-time Search functionality.
  - Smart Filtering (by price).
  - Dynamic Category Browsing.
- **Shopping Cart & Checkout:** Smooth flow from adding items to final purchase.
- **Responsive UI:** Fully optimized for Mobile, Tablet, and Desktop.

### Core Engine (Backend)
- **Secure API:** Built with **Django REST Framework (DRF)**.
- **Authentication:** Robust security using **JWT (JSON Web Tokens)** for stateless authentication.
- **Order Management:** Real-time tracking of orders and status updates.

---

## Screenshot

<div align="center">
  <img src="./screenshots/app-screenshot.png" alt="Nexus Gaming Full Page Screenshot" width="100%">
  <p><i>A complete overview of the Nexus Gaming interface.</i></p>
</div>

---

## Tech Stack

### **Frontend**
- **Framework:** [React.js](https://reactjs.org/) (via [Vite](https://vitejs.dev/))
- **Styling:** CSS3
- **State Management:** Context API / Redux

### **Backend**
- **Framework:** [Django](https://www.djangoproject.com/) & [Django REST Framework](https://www.django-rest-framework.org/)
- **Authentication:** JWT (SimpleJWT)
- 
---

## Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/niloofar-sahabi/nexus-gaming-ecommerce.git
cd nexus-gaming-ecommerce
```
2. Backend Setup (Django)
```bash
cd backend
# Create virtual environment
python -m venv venv
# Activate it (Windows)
venv\Scripts\activate
# Install dependencies
pip install -r requirements.txt
# Run migrations
python manage.py migrate
# Start server
python manage.py runserver
```
3. Frontend Setup (React + Vite)
```bash
cd ../frontend
# Install dependencies
npm install
# Start development server
npm run dev
```
##  Security Implementation
This project implements **JWT-based authentication** to ensure that user data and order history are protected. Every sensitive API endpoint requires a valid token, preventing unauthorized access to the e-commerce engine.

---

##  Author

[![GitHub](https://img.shields.io/badge/GitHub-%23121011.svg?style=for-the-badge&logo=github&logoColor=white)](https://github.com/niloofar-sahabi)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-%230077B5.svg?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/niloofar-sahabi-387932446/)