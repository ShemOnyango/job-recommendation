#!/bin/bash

echo "🚀 Setting up Kenya Job Automation Analyzer..."

# Create project
npm create vite@latest . -- --template react

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Install additional packages
npm install react-router-dom lucide-react axios clsx

# Install Tailwind
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Create directory structure
mkdir -p src/{components,data,utils,hooks,styles}
mkdir -p public/assets/{images,logos}

echo "✅ Setup complete! Run 'npm run dev' to start."