# Adekunle Nurudeen Aderibigbe — Wheat Dealer Website

A modern, fully responsive Next.js + Node.js + MongoDB website for a wheat dealer with admin panel to manage products and customer messages.

## Features

- **Public Pages**: Homepage (hero + featured products), About, Products, Contact
- **Contact & Notifications**: Contact form auto-saves messages, sends to admin email + auto-reply to customer
- **Admin Panel**: Secure JWT auth, product CRUD (add/edit/delete with image upload), view & reply to messages
- **Responsive Design**: Mobile, tablet, desktop optimized (CSS media queries)
- **Agricultural Theme**: Earth tones (brown, green, gold) for brand trust

## Quick Start

1. **Setup**:
```bash
npm install
cp .env.example .env.local
# Edit .env.local with MongoDB URI, SMTP settings
```

2. **Seed admin user**:
```bash
# Creates admin user (default: username=admin, password=password123)
ADMIN_USER=admin ADMIN_PASS=strongPassword node lib/seedAdmin.js
```

3. **Run dev server**:
```bash
npm run dev
# Open http://localhost:3000
```

## Admin Workflow

- Visit `/admin/login` and log in with admin credentials.
- **Dashboard** (`/admin/dashboard`):
  - **Add Products**: Form to add name, description, price, image.
  - **Edit/Delete Products**: Click Edit on any product card to update or delete.
  - **View Messages**: See all contact form submissions (name, phone, email, message).
  - **Reply to Customers**: Type reply in textarea and "Send Reply" — email sent to customer automatically.

## Folder Structure

```
models/              # Mongoose schemas: Product, Message, Admin
pages/
  index.js          # Homepage
  about.js          # About page
  products.js       # Products list
  contact.js        # Contact form
  admin/
    login.js        # Admin login page
    dashboard.js    # Admin dashboard (CRUD + messages)
  api/
    products/       # GET/POST products (public)
    contact/        # POST contact submissions + email
    admin/
      login.js      # POST admin login → JWT
      products.js   # GET/PUT/DELETE (protected, JWT required)
      messages.js   # GET messages (protected)
      reply.js      # POST reply email (protected)
styles/             # globals.css with responsive grid + theme colors
components/         # Header, Footer, ProductCard
utils/auth.js       # JWT sign/verify
lib/db.js           # MongoDB connection
public/             # Static assets (logo.svg, placeholder.svg, hero-wheat.svg)
```

## Environment Variables (.env.local)

```
MONGODB_URI=mongodb://localhost:27017/wheatdb
JWT_SECRET=change_this_to_a_strong_secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=your_app_password
ADMIN_EMAIL=admin@example.com
```

## Admin Credentials (After Seed)

Default (change in production):
- Username: `admin`
- Password: `password123` (or whatever you set via `ADMIN_PASS`)

**IMPORTANT**: Change password and `JWT_SECRET` before deploying to production.

## Image Upload

- Admin can upload product images via file input in dashboard.
- Images are converted to base64 on client, sent via API, and saved to `public/uploads/` with unique timestamp filenames.

## Email (SMTP) Setup Example (Gmail)

1. Enable 2-factor authentication on your Gmail account.
2. Create an app password: https://myaccount.google.com/apppasswords
3. Use app password in `SMTP_PASS`.

## Deployment Notes

- **Frontend**: Host on Vercel, Netlify, or any Node.js host.
- **Database**: Use MongoDB Atlas (cloud) for easy setup.
- **Email**: Gmail app password, SendGrid, AWS SES, or your own SMTP.
- **Images**: For production, consider S3 or Cloudinary instead of `public/uploads/`.

## Security Considerations

- ✅ Admin routes protected by JWT (verified on server).
- ✅ Password hashed with bcryptjs.
- ⚠️ Add CORS, rate-limiting, CSRF protection for production.
- ⚠️ Use HTTPS and secure cookies for deployed site.
- ⚠️ Implement password reset and admin session timeout.

---

**Admin Need?** Customize brand colors in `styles/globals.css`, update company name in components, and deploy!
