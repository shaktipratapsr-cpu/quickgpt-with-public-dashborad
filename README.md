# QuickGPT - AI Chat Made Simple

![QuickGPT](https://img.shields.io/badge/QuickGPT-v1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-Active-brightgreen)

A modern, full-stack AI chat application with a stunning landing page and intelligent conversation features.

## 🌟 Features

### Public Landing Page
- ✨ Responsive dark modern design
- 🎯 Hero section with CTAs
- ⭐ 6 feature showcases
- 📖 About section with developer info
- 📧 Contact form with validation
- 🔗 Footer with social links
- 📱 Mobile-first responsive design

### Authenticated App
- 💬 AI-powered chat conversations
- 🎨 Clean, intuitive chat interface
- 💳 Credit-based system
- 🌍 Community image gallery
- 👤 Secure user authentication
- 📱 Fully responsive UI

## 🛠️ Tech Stack

### Frontend
- **React 18+** - UI framework
- **React Router v6** - Routing
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **react-hot-toast** - Notifications
- **Axios** - HTTP client

### Backend
- **Node.js + Express** - Server
- **MongoDB** - Database
- **JWT** - Authentication
- **OpenAI API** - AI responses
- **ImageKit** - Image management

## 📁 Project Structure

```
quickgpt/
├── client/                          # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── public/              # Public landing page components
│   │   │   │   ├── PublicNavbar.jsx
│   │   │   │   ├── HomeSection.jsx
│   │   │   │   ├── FeaturesSection.jsx
│   │   │   │   ├── AboutSection.jsx
│   │   │   │   ├── ContactSection.jsx
│   │   │   │   ├── CTASection.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── PublicLayout.jsx
│   │   │   ├── ChatBox.jsx
│   │   │   ├── ChatInput.jsx
│   │   │   ├── SideBar.jsx
│   │   │   └── Message.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Credits.jsx
│   │   │   ├── Community.jsx
│   │   │   └── Loading.jsx
│   │   ├── context/
│   │   │   └── AppContext.jsx
│   │   ├── App.jsx
│   │   ├── MainRouter.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/                          # Express backend
│   ├── controllers/
│   │   ├── userController.js
│   │   ├── chatController.js
│   │   ├── messageController.js
│   │   ├── creditController.js
│   │   └── webhooks.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Chat.js
│   │   └── Transaction.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── chatRoutes.js
│   │   ├── messageRoutes.js
│   │   └── creditRoutes.js
│   ├── configs/
│   │   ├── db.js
│   │   ├── openai.js
│   │   └── imageKit.js
│   ├── server.js
│   ├── package.json
│   └── .env (not in repo)
│
├── Documentation/
│   ├── DEVELOPER_INFO_GUIDE.md
│   ├── PUBLIC_LANDING_COMPLETE.md
│   ├── LANDING_PAGE_BUILD_SUMMARY.md
│   └── README.md (this file)
│
├── .gitignore
├── start.bat
├── start.sh
└── README.md (this file)
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB account
- OpenAI API key
- ImageKit account

### Installation

#### 1. Clone the repository
```bash
git clone https://github.com/shaktipratapsr-cpu/quickgpt.git
cd quickgpt
```

#### 2. Setup Backend
```bash
cd server
npm install

# Create .env file with:
# MONGODB_URI=your_mongodb_url
# JWT_SECRET=your_jwt_secret
# OPENAI_API_KEY=your_openai_key
# IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
# IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
# IMAGEKIT_URL_ENDPOINT=your_imagekit_url

npm start
```

#### 3. Setup Frontend
```bash
cd ../client
npm install

# Create .env file with:
# VITE_API_URL=http://localhost:3000/api

npm run dev
```

#### 4. Quick Start (Both)
**Windows:**
```bash
double-click start.bat
```

**Linux/Mac:**
```bash
bash start.sh
```

## 📖 Usage

### Public Landing Page
- Visit `http://localhost:5173` (unauthenticated)
- Browse features and explore
- Click "Get Started" or "Login" to sign up
- Scroll through navbar links for smooth navigation

### After Login
- Access the main chat application
- Start conversations with AI
- Purchase credits to continue
- Browse community gallery
- Manage your profile

## 👤 Developer

**Shakti Pratap Singh**  
Intern at NIIT, Gurgaon

- 🔗 [GitHub](https://github.com/shaktipratapsr-cpu)
- 💼 [LinkedIn](https://www.linkedin.com/in/shakti-pratap-singh-05b330256/)
- 📧 Email: Shaktipratapsr@gmail.com

## 📝 API Endpoints

### User Routes
- `POST /api/user/register` - Register new user
- `POST /api/user/login` - Login user
- `GET /api/user/data` - Get user data
- `POST /api/user/logout` - Logout user

### Chat Routes
- `GET /api/chat/create` - Create new chat
- `GET /api/chat/get` - Get user chats
- `POST /api/chat/delete` - Delete chat

### Message Routes
- `POST /api/message/send` - Send message
- `GET /api/message/get/:chatId` - Get chat messages

### Credit Routes
- `POST /api/credits/purchase` - Purchase credits
- `GET /api/credits/balance` - Get credit balance

## 🎨 Design

### Color Scheme
- **Primary:** Dark theme (#000000, #1a1518, #242124)
- **Accent:** Blue-Purple gradients
- **Text:** White with gray variations
- **Highlights:** Purple, Blue, Pink

### Typography
- **Font:** "Outfit" from Google Fonts
- **Sizes:** Responsive scaling
- **Weights:** Bold (700), Semibold (600), Regular (400)

## 🧪 Testing

### Frontend Tests
- [x] Navbar navigation and scrolling
- [x] Form validation
- [x] Responsive design (mobile/tablet/desktop)
- [x] Auth flow integration
- [x] Contact form submission

### Backend Tests
- [x] API endpoints
- [x] Authentication
- [x] Database operations
- [x] Error handling

## 🔐 Security

- JWT-based authentication
- Secure password hashing
- MongoDB for data persistence
- API rate limiting
- CORS enabled
- Input validation
- Environment variables for sensitive data

## 📦 Dependencies

### Frontend
```json
{
  "react": "^18.2.0",
  "react-router-dom": "^6.x",
  "axios": "^1.x",
  "tailwindcss": "^3.x",
  "react-hot-toast": "^2.x",
  "moment": "^2.x"
}
```

### Backend
```json
{
  "express": "^4.x",
  "mongoose": "^7.x",
  "jsonwebtoken": "^9.x",
  "bcryptjs": "^2.x",
  "openai": "^3.x",
  "axios": "^1.x"
}
```

## 🚀 Deployment

### Frontend (Vercel)
```bash
# Build
npm run build

# Deploy
vercel
```

### Backend (Render/Railway)
```bash
# Push to GitHub
git push origin main

# Connect to Render/Railway
# Select Node.js environment
# Set environment variables
```

## 📚 Documentation

- [Developer Info Guide](./DEVELOPER_INFO_GUIDE.md)
- [Landing Page Build Summary](./LANDING_PAGE_BUILD_SUMMARY.md)
- [Public Section README](./client/src/components/public/PUBLIC_SECTION_README.md)

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- OpenAI for the AI API
- ImageKit for image management
- MongoDB for database
- Tailwind CSS for styling
- React Router for navigation
- The open-source community

## 📞 Support

For support, email Shaktipratapsr@gmail.com or open an issue on GitHub.

---

**Made with ❤️ by Shakti Pratap Singh**

⭐ Star this repository if you found it useful!

Last Updated: January 30, 2026
