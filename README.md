# 🏆 Bharat Leadership Excellence Awards (BLEA)

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
[![React](https://img.shields.io/badge/Frontend-React-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-darkgreen.svg)](https://www.mongodb.com/)
[![Vite](https://img.shields.io/badge/Build-Vite-purple.svg)](https://vitejs.dev/)

A prestigious, full-stack digital ecosystem designed to recognize and celebrate the visionaries, trailblazers, and digital icons shaping the future of Bharat. BLEA provides a transparent, scalable, and criteria-based platform for awarding excellence across Corporate and Influencer landscapes.

---

## ✨ Key Features

### 🏢 Dual Track Recognition
- **Corporate Awards**: Recognizing visionary leaders, innovation, and workplace culture in the business world.
- **Influencer Awards**: Celebrating content quality, audience engagement, and social impact in the digital space.

### 🗳️ Transparent Evaluation
- **Public Voting**: Empower the community to support their favorite nominees.
- **Jury Assessment**: Structured scoring by industry experts based on leadership, innovation, and impact.
- **Fair & Unbiased**: Multi-member jury system with full audit logs for accountability.

### 🔐 Secure & Robust
- **JWT Authentication**: Secure login and registration for Corporate and Influencer tracks.
- **Role-based Access**: Dedicated dashboards for users and administrators.
- **Encrypted Data**: High-level security for sensitive nomination details.

### 🎨 Premium User Experience
- **Modern UI**: A stunning, responsive interface built with React and custom CSS.
- **Dynamic Animations**: Micro-animations and smooth transitions for a premium feel.
- **Interactive Dashboards**: Real-time tracking of nomination status and voting metrics.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, Lucide React, Axios, React Router |
| **Backend** | Node.js, Express.js, CommonJS |
| **Database** | MongoDB, Mongoose |
| **Authentication** | JWT (JSON Web Tokens), BcryptJS |
| **Styling** | Vanilla CSS (Modern CSS3), Lucide Icons |
| **Utilities** | Nodemailer, Dotenv, Cors |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16.x or higher)
- MongoDB Atlas account or local MongoDB instance
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Bal-Nagender-Singh/blea.git
   cd blea
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend` folder and add:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

- **Start Backend**: `cd backend && npm run dev`
- **Start Frontend**: `cd frontend && npm run dev`

---

## 👨‍💻 Author

**Thakur Bal Nagender Singh**  
*Full Stack Developer & Visionary behind BLEA*

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Made with ❤️ for Bharat
</p>
