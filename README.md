# 🏠 Online Housing Finder

## 📌 About the Project
The **Online Housing Finder** project is a backend application built using **Node.js**, **Express**, and **MongoDB**.  
The main goal of this project is to help students and expatriates easily **find or offer housing** by allowing users to:
- Create accounts and authenticate with JWT.
- Add, edit, and delete housing listings.
- Upload and view housing images.
- Manage all housing data efficiently.

---

## 📌 Why this Entity?
I chose the **Housing Finder** entity because it solves a real problem for students and expats who face difficulty in finding proper housing.  
It makes the process easier, faster, and more reliable by bringing everything into one platform.

---

## 📌 Project Structure
Online-Housing-Finder/
│── models/ # Mongoose models (User, Listing, Housing)
│── routes/ # Express routes (auth, housing, listing)
│── middleware/ # Middleware (e.g., file upload with multer)
│── uploads/ # Folder for uploaded images
│── server.js # Main entry point
│── .env # Environment variables
│── package.json # Project dependencies
│── README.md # Documentation file