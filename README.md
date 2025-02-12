# ShortLinks - The Best URL Shortener

ShortLinks is a simple and efficient URL shortener built with **Next.js** and **MongoDB**. Shorten your links effortlessly and get seamless redirection. 🚀

## 🚀 Tech Stack
- **Next.js** (Turbo-powered for performance)
- **MongoDB** (Database for storing URLs)
- **TailwindCSS** (For styling and responsive design)
- **API Endpoints** (Verified using **Postman**)
- **ESLint** (Ensuring code quality)
- **Vercel** (For seamless deployment)


## 📌 Installation & Setup

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

### Getting Started

First, run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## 🔥 Features
- Custom short URL creation
- Automatic redirection
- URL validation (Ensures valid URLs are stored)
- Unique short URL checking (Prevents duplicates)
- Expiration date for links (10,980 days default)
- Click tracking (Visit count & last accessed timestamp)
- Fully responsive UI with TailwindCSS

## 📢 Usage
1. Visit the homepage.
2. Enter your long URL and desired short URL.
3. Click **Generate Short Link**.
4. Copy & share the shortened URL!
5. Access the shortened link to be redirected instantly.

## 🔗 API Endpoints
All API endpoints are verified using **Postman**.

### 1️⃣ Generate Short URL
**POST** `/api/generate`
```json
{
  "url": "https://example.com",
  "shorturl": "myshort"
}
```
_Response:_
```json
{
  "success": true,
  "message": "URL Generated Successfully!",
  "shorturl": "myshort",
  "expiresAt": "YYYY-MM-DD",
  "visitCount": 0,
  "lastAccessed": null
}
```

### 2️⃣ Redirect to Original URL
**GET** `/{shorturl}`
- Redirects users to the stored **original URL**.

## 🚀 Deployment
The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## 🤝 Contact the Owner  
For any inquiries, suggestions, or collaborations, feel free to connect with the owner:  
**[LinkedIn](https://www.linkedin.com/in/hemang2208/)**  

---

## 🔥 Pull Requests Are Welcome  
We appreciate contributions! If you'd like to improve this project, follow these steps:  
1. **Fork** the repository.  
2. Create a **new branch** (`feature-branch`).  
3. Commit your changes and push to your fork.  
4. Submit a **Pull Request** for review.  

Your contributions are highly valued! 🚀