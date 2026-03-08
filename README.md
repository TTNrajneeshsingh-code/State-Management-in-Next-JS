# ShopCart

**A clean, modern e-commerce demo built with Next.js App Router that meaningfully combines React Context API and Redux Toolkit in the same project.**

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat&logo=tailwindcss)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2-764abc?style=flat&logo=redux)

---

## 🎯 Purpose

This project demonstrates **when and how to use** two different state management solutions in a real-world Next.js application:

- **React Context API** → For simple, global UI state (Theme: light/dark with localStorage + system preference support)
- **Redux Toolkit** → For complex, frequently updated business state (Shopping Cart with add, quantity control, remove)

Both are used together in a clean, scalable architecture.

---

## ✨ Features

- ✅ **Theme System** (Context API)
  - Light / Dark mode
  - Persists in localStorage
  - Respects system preference on first visit
  - Instant toggle across the entire app

- ✅ **Shopping Cart** (Redux Toolkit)
  - Add products from homepage
  - Increase / Decrease quantity
  - Remove items
  - Live cart count in header
  - Persistent across pages (until refresh)

- ✅ Beautiful, responsive UI with Tailwind CSS
- ✅ Fully typed with TypeScript
- ✅ App Router (Next.js 15)
- ✅ Clean folder structure separating concerns

---

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**:
  - React Context + useReducer pattern (Theme)
  - Redux Toolkit + React-Redux (Cart)
- **Icons**: Emoji (no extra dependencies)

---

## 🚀 Quick Start

### 1. Clone / Download the project

```bash
git clone https://github.com/shashwatttn/next-context-and-redux.git
cd next-context-and-redux


## Project Structure
app/
├── layout.tsx                 # Root layout + Providers wrapper
├── providers.tsx              # Combines Redux Provider + ThemeProvider
├── page.tsx                   # Home page (Product grid)
├── cart/
│   └── page.tsx               # Cart management page
├── globals.css

context/
└── ThemeContext.tsx           # Theme management with Context API

store/
├── store.ts                   # Redux store configuration
└── cartSlice.ts               # Cart slice with Redux Toolkit

components/
└── Header.tsx                 # Shared header with cart count + theme toggle