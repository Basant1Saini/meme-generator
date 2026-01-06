# Meme Generator

A modern meme generator built with the MERN stack, featuring a responsive UI with Tailwind CSS.

## Tech Stack

- **Frontend**: React.js with JavaScript
- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Styling**: Tailwind CSS
- **State Management**: React Hooks

## Features

- Create custom memes with text overlays
- Browse popular meme templates
- Responsive design for all devices
- Real-time meme generation
- Save and share memes

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd meme-generator
```

2. Install dependencies:
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
```

3. Set up environment variables:
```bash
# Create .env file in root directory
MONGODB_URI=mongodb://localhost:27017/meme-generator
JWT_SECRET=your-jwt-secret
PORT=5000
```

4. Start the development servers:
```bash
# Start backend server
npm run dev

# In another terminal, start frontend
cd client
npm start
```

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run client` - Start React development server
- `npm run build` - Build for production

## Project Structure

```
meme-generator/
├── client/          # React frontend
│   ├── src/
│   ├── public/
│   └── package.json
├── server/          # Express backend
│   ├── models/
│   ├── routes/
│   └── middleware/
├── package.json
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License