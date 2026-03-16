import { fmt, addDays } from "../utils/dateUtils";

const today = new Date();

// image: null means no photo uploaded yet — the card will show a placeholder
export const INIT_DRESSES = [
  { id: "CC001", name: "Bandhani Lehenga",      size: "M",  color: "Deep Red",     category: "Navratri", price: 1200, deposit: 3000, status: "Available", image: null },
  { id: "CC002", name: "Gota Patti Chaniya",    size: "L",  color: "Forest Green", category: "Garba",    price: 1500, deposit: 4000, status: "Rented",    image: null },
  { id: "CC003", name: "Mirror Work Choli",     size: "S",  color: "Royal Blue",   category: "Wedding",  price: 2000, deposit: 5000, status: "Available", image: null },
  { id: "CC004", name: "Kutchi Embroidery Set", size: "XL", color: "Saffron",      category: "Party",    price: 1800, deposit: 4500, status: "Available", image: null },
  { id: "CC005", name: "Silk Patola Chaniya",   size: "M",  color: "Violet",       category: "Wedding",  price: 2500, deposit: 6000, status: "Rented",    image: null },
  { id: "CC006", name: "Rajasthani Lehenga",    size: "L",  color: "Magenta",      category: "Navratri", price: 1600, deposit: 3500, status: "Available", image: null },
  { id: "CC007", name: "Zari Border Choli",     size: "S",  color: "Turmeric",     category: "Garba",    price: 1100, deposit: 2800, status: "Available", image: null },
  { id: "CC008", name: "Peacock Design Set",    size: "M",  color: "Teal",         category: "Party",    price: 1900, deposit: 4200, status: "Rented",    image: null },
];

export const INIT_CUSTOMERS = [
  { id: "C001", name: "Priya Patel",    phone: "9876543210", address: "123 MG Road, Ahmedabad",     idProof: "Aadhar" },
  { id: "C002", name: "Meera Shah",     phone: "9876543211", address: "45 CG Road, Surat",          idProof: "PAN" },
  { id: "C003", name: "Anita Desai",    phone: "9876543212", address: "78 Ring Road, Vadodara",     idProof: "Driving License" },
  { id: "C004", name: "Kavita Joshi",   phone: "9876543213", address: "12 Satellite, Ahmedabad",    idProof: "Aadhar" },
  { id: "C005", name: "Seema Trivedi",  phone: "9876543214", address: "56 Paldi, Ahmedabad",        idProof: "Voter ID" },
];

export const INIT_BOOKINGS = [
  { id: "B001", customerId: "C001", dressId: "CC002", customerName: "Priya Patel",   phone: "9876543210", rentalDate: fmt(addDays(today, -5)),  returnDate: fmt(addDays(today, 2)),   rent: 1500, deposit: 4000, status: "Booked",   payment: "UPI" },
  { id: "B002", customerId: "C002", dressId: "CC008", customerName: "Meera Shah",    phone: "9876543211", rentalDate: fmt(addDays(today, -8)),  returnDate: fmt(addDays(today, -1)),  rent: 1900, deposit: 4200, status: "Late",     payment: "Cash" },
  { id: "B003", customerId: "C001", dressId: "CC005", customerName: "Priya Patel",   phone: "9876543210", rentalDate: fmt(today),               returnDate: fmt(addDays(today, 3)),   rent: 2500, deposit: 6000, status: "Booked",   payment: "Card" },
  { id: "B004", customerId: "C004", dressId: "CC001", customerName: "Kavita Joshi",  phone: "9876543213", rentalDate: fmt(addDays(today, -20)), returnDate: fmt(addDays(today, -15)), rent: 1200, deposit: 3000, status: "Returned", payment: "UPI" },
  { id: "B005", customerId: "C005", dressId: "CC006", customerName: "Seema Trivedi", phone: "9876543214", rentalDate: fmt(addDays(today, 1)),   returnDate: fmt(addDays(today, 4)),   rent: 1600, deposit: 3500, status: "Booked",   payment: "Cash" },
];

export const REVENUE_DATA = [
  { m: "Aug", rev: 18500 }, { m: "Sep", rev: 24000 }, { m: "Oct", rev: 42000 }, { m: "Nov", rev: 31000 },
  { m: "Dec", rev: 28000 }, { m: "Jan", rev: 22000 }, { m: "Feb", rev: 19000 }, { m: "Mar", rev: 35000 },
];

export const CATEGORY_DATA = [
  { n: "Navratri", v: 35 }, { n: "Wedding", v: 28 }, { n: "Garba", v: 22 }, { n: "Party", v: 15 },
];

export const PIE_COLORS = ["#C2410C", "#D97706", "#16A34A", "#2563EB"];

// Gradient swatches used as placeholder background when no image is uploaded
export const CATEGORY_GRADIENTS = {
  Garba:    "linear-gradient(135deg,#FEF3C7,#FDE68A)",
  Wedding:  "linear-gradient(135deg,#FCE7F3,#FBCFE8)",
  Navratri: "linear-gradient(135deg,#EDE9FE,#DDD6FE)",
  Party:    "linear-gradient(135deg,#D1FAE5,#A7F3D0)",
};

export const SIZES      = ["S", "M", "L", "XL"];
export const CATEGORIES = ["Garba", "Wedding", "Navratri", "Party"];
export const ID_PROOFS  = ["Aadhar", "PAN", "Driving License", "Voter ID", "Passport"];
export const PAYMENTS   = ["Cash", "UPI", "Card"];
export const NAV_ITEMS  = [
  { id: "dashboard", label: "Dashboard", icon: "⊞" },
  { id: "inventory",  label: "Inventory",  icon: "👗" },
  { id: "bookings",   label: "Bookings",   icon: "📋" },
  { id: "customers",  label: "Customers",  icon: "👥" },
  { id: "payments",   label: "Payments",   icon: "💳" },
  { id: "reports",    label: "Reports",    icon: "📊" },
  { id: "settings",   label: "Settings",   icon: "⚙️" },
];
