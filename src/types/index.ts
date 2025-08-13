export interface Filters {
  category: string;
  material: string;
  priceRange: [number, number];
  application: string;
  search?: string;
}
export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  material: 'SS' | 'Brass' | 'Aluminum' | 'Copper'
  application: string
  images: string[]
  specifications: Record<string, string>
  customization_options: CustomizationOption[]
  bulk_pricing: BulkPricing[]
  created_at: string
  updated_at: string
}

export interface CustomizationOption {
  id: string
  name: string
  type: 'text' | 'logo' | 'font' | 'size' | 'color'
  price_adjustment: number
  options?: string[]
}

export interface BulkPricing {
  min_quantity: number
  max_quantity: number
  discount_percentage: number
}

export interface User {
  id: string
  email: string
  full_name: string
  phone: string
  company?: string
  gst_number?: string
  addresses: Address[]
  created_at: string
}

export interface Address {
  id: string
  type: 'billing' | 'shipping'
  street: string
  city: string
  state: string
  postal_code: string
  country: string
  is_default: boolean
}

export interface CartItem {
  id: string
  product: Product
  quantity: number
  customization: Customization
  price: number
}

export interface Customization {
  text?: string
  font?: string
  logo?: string
  size?: string
  color?: string
}

export interface Order {
  id: string
  user_id: string
  items: OrderItem[]
  total_amount: number
  gst_amount: number
  shipping_amount: number
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  payment_status: 'pending' | 'paid' | 'failed'
  payment_method: 'razorpay'
  shipping_address: Address
  billing_address: Address
  tracking_number?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  product: Product
  quantity: number
  customization: Customization
  price: number
}

export interface Category {
  id: string
  name: string
  description: string
  image: string
  slug: string
}

export interface Testimonial {
  id: string
  client_name: string
  company: string
  content: string
  rating: number
  image?: string
}

export interface Coupon {
  id: string
  code: string
  discount_type: 'percentage' | 'fixed'
  discount_value: number
  min_order_amount: number
  max_uses: number
  used_count: number
  valid_from: string
  valid_until: string
  is_active: boolean
}
