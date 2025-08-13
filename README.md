# National Labels - E-commerce Website

A modern, responsive e-commerce website for National Labels — a premium manufacturer of customized metal designs, industrial labels, name plates, and 3D embossed signs since 1983.

## 🚀 Features

### Core Features
- **Modern Homepage** with hero banner, category cards, and testimonials
- **Product Catalog** with advanced filtering and search
- **Shopping Cart** with real-time updates and quantity management
- **User Authentication** via Supabase
- **Product Customization Tool** (priority feature)
- **Responsive Design** optimized for all devices
- **SEO Optimized** with proper meta tags and structure

### Technical Features
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Supabase** for backend and authentication
- **Razorpay** integration for payments
- **Mobile-first** responsive design

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Animations**: Framer Motion
- **Backend**: Supabase (PostgreSQL + Auth)
- **Payments**: Razorpay
- **Hosting**: Vercel (Frontend), Supabase Edge Functions (Backend)
- **Icons**: Lucide React
- **State Management**: React Context + Hooks

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── cart/             # Shopping cart page
│   ├── products/         # Product catalog page
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Homepage
├── components/            # Reusable components
│   ├── Navigation.tsx    # Main navigation
│   ├── Footer.tsx        # Site footer
│   ├── HeroSection.tsx   # Homepage hero
│   ├── ProductCard.tsx   # Product display card
│   ├── ProductFilters.tsx # Product filtering
│   └── ...               # Other components
├── hooks/                 # Custom React hooks
│   ├── useAuth.ts        # Authentication hook
│   └── useCart.ts        # Shopping cart hook
├── lib/                   # Utility libraries
│   └── supabase.ts       # Supabase client
└── types/                 # TypeScript type definitions
    └── index.ts          # Main types
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account
- Razorpay account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nationallabs.in
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
   ```

4. **Supabase Setup**
   - Create a new Supabase project
   - Set up the following tables:
     - `products` - Product catalog
     - `users` - User profiles
     - `orders` - Order management
     - `cart_items` - Shopping cart
     - `categories` - Product categories

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄️ Database Schema

### Products Table
```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  category VARCHAR NOT NULL,
  material VARCHAR NOT NULL,
  application VARCHAR,
  images TEXT[],
  specifications JSONB,
  customization_options JSONB,
  bulk_pricing JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR UNIQUE NOT NULL,
  full_name VARCHAR NOT NULL,
  phone VARCHAR,
  company VARCHAR,
  gst_number VARCHAR,
  addresses JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Orders Table
```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  items JSONB NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  gst_amount DECIMAL(10,2) NOT NULL,
  shipping_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR NOT NULL DEFAULT 'pending',
  payment_status VARCHAR NOT NULL DEFAULT 'pending',
  shipping_address JSONB,
  billing_address JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 🎨 Customization

### Colors
The website uses a custom color palette defined in `tailwind.config.ts`:
- **Primary**: Orange/Red tones (#f2751a)
- **Metallic**: Grey tones (#64748b)
- **Brass**: Gold/Yellow tones (#eab308)
- **Accent**: Red tones (#ef4444)

### Fonts
- **Inter** for body text
- **Poppins** for headings and display text

### Components
All components are built with Tailwind CSS and can be easily customized by modifying the classes or extending the configuration.

## 📱 Responsive Design

The website is built with a mobile-first approach and includes:
- Responsive navigation with mobile menu
- Adaptive product grids
- Mobile-optimized forms
- Touch-friendly interactions
- Optimized images for different screen sizes

## 🔐 Authentication

User authentication is handled by Supabase Auth with:
- Email/password signup and signin
- Password reset functionality
- Protected routes
- User profile management
- Session persistence

## 🛒 Shopping Cart

The shopping cart features:
- Local storage persistence
- Real-time quantity updates
- Customization support
- Bulk pricing calculations
- GST calculations
- Secure checkout flow

## 💳 Payment Integration

Razorpay integration includes:
- One-time payments
- GST-ready invoicing
- Multiple payment methods
- Secure transaction handling
- Order confirmation

## 🚀 Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Supabase Edge Functions
1. Install Supabase CLI
2. Deploy functions for backend logic
3. Configure function endpoints

## 📊 Performance Optimization

- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based splitting
- **Lazy Loading**: Components and images
- **Bundle Analysis**: Built-in Next.js analyzer
- **SEO**: Meta tags, structured data, sitemap

## 🔍 SEO Features

- Meta tags for all pages
- Open Graph and Twitter cards
- Structured data markup
- Sitemap generation
- Robots.txt configuration
- Canonical URLs

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Email: info@nationallabels.in
- Phone: +91 98765 43210
- Website: [nationallabs.in](https://nationallabs.in)

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ Basic e-commerce functionality
- ✅ User authentication
- ✅ Product catalog
- ✅ Shopping cart
- ✅ Responsive design

### Phase 2 (Next)
- 🔄 Product customization tool
- 🔄 Advanced filtering
- 🔄 Wishlist functionality
- 🔄 Product reviews
- 🔄 Bulk order management

### Phase 3 (Future)
- 📋 AI-powered product recommendations
- 📋 Advanced analytics dashboard
- 📋 Multi-language support
- 📋 Mobile app development
- 📋 Integration with ERP systems

## 🤝 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Supabase for the backend infrastructure
- Framer Motion for smooth animations
- Lucide for beautiful icons

---

**Built with ❤️ for National Labels**
