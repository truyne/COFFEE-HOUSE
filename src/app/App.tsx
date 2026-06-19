import React, { useState, useEffect, useRef, type ReactNode } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "motion/react";
import {
  Menu,
  X,
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Twitter,
  ChevronRight,
  ChevronUp,
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";

// ─── Palette ─────────────────────────────────────────────────────────────────
const C = {
  brown: "#6F4E37",
  gold: "#D4AF37",
  cream: "#FFFDD0",
  dark: "#2C2C2C",
  white: "#FFFFFF",
  beige: "#D2B48C",
  footer: "#2C2C2C",
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const NAV_LINKS = ["Menu", "About", "Order", "Contact"];

const PRODUCTS = [
  // ── Espresso ──────────────────────────────────────────────────────────────
  {
    id: 1,
    name: "Signature Latte",
    desc: "Sữa hấp mịn màng, double shot espresso",
    price: "65.000₫",
    category: "Latte",
    img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 2,
    name: "Cappuccino Truyền Thống",
    desc: "Espresso đậm đà, phủ lớp bọt sữa mịn",
    price: "55.000₫",
    category: "Espresso",
    img: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 3,
    name: "Double Espresso",
    desc: "Cà phê nguyên chất đậm đặc, nguồn gốc đơn",
    price: "40.000₫",
    category: "Espresso",
    img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 4,
    name: "Flat White",
    desc: "Espresso ristretto, sữa hấp vi bọt mịn như nhung",
    price: "60.000₫",
    category: "Espresso",
    img: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 5,
    name: "Americano",
    desc: "Espresso pha loãng với nước nóng, vị thanh dịu",
    price: "45.000₫",
    category: "Espresso",
    img: "https://images.unsplash.com/photo-1551030173-122aabc4489c?w=600&h=480&fit=crop&auto=format",
  },
  // ── Cold Brew ─────────────────────────────────────────────────────────────
  {
    id: 6,
    name: "Cold Brew Thượng Hạng",
    desc: "Ủ lạnh 12 giờ, vị ngọt tự nhiên, không đắng",
    price: "70.000₫",
    category: "Cold Brew",
    img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 7,
    name: "Nitro Cold Brew",
    desc: "Truyền khí nitơ, ủ 24 giờ, vị mượt mà như kem",
    price: "75.000₫",
    category: "Cold Brew",
    img: "https://images.unsplash.com/photo-1606791405792-1004f1718d0c?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 8,
    name: "Cold Brew Cam Vàng",
    desc: "Cold brew pha nước cam tươi, đá bào, vị tươi mát",
    price: "72.000₫",
    category: "Cold Brew",
    img: "https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=600&h=480&fit=crop&auto=format",
  },
  // ── Latte ─────────────────────────────────────────────────────────────────
  {
    id: 9,
    name: "Latte Mật Ong Oải Hương",
    desc: "Siro oải hương nhà làm, sữa yến mạch, espresso",
    price: "72.000₫",
    category: "Latte",
    img: "https://images.unsplash.com/photo-1533776992670-a72f4c28235e?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 10,
    name: "Latte Hoa Hồng Cardamom",
    desc: "Nước hoa hồng thơm, cardamom, sữa yến mạch hấp",
    price: "72.000₫",
    category: "Latte",
    img: "https://images.unsplash.com/photo-1607278967703-161b7cc497f9?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 11,
    name: "Matcha Latte",
    desc: "Matcha ceremonial grade Nhật Bản, sữa hạnh nhân",
    price: "68.000₫",
    category: "Latte",
    img: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 12,
    name: "Brown Sugar Latte",
    desc: "Đường nâu thắng caramel, cinnamon, sữa tươi",
    price: "68.000₫",
    category: "Latte",
    img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&h=480&fit=crop&auto=format",
  },
  // ── Theo Mùa ──────────────────────────────────────────────────────────────
  {
    id: 13,
    name: "Cortado Bí Đỏ",
    desc: "Hỗn hợp gia vị mùa thu, nhà làm, số lượng có hạn",
    price: "75.000₫",
    category: "Theo Mùa",
    img: "https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 14,
    name: "Taro Latte",
    desc: "Khoai môn Đà Lạt, sữa dừa, espresso nhẹ",
    price: "70.000₫",
    category: "Theo Mùa",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=480&fit=crop&auto=format",
  },
  // ── Bánh ngọt ─────────────────────────────────────────────────────────────
  {
    id: 15,
    name: "Croissant Bơ Pháp",
    desc: "Bơ Président, 72 lớp, nướng tươi mỗi sáng",
    price: "45.000₫",
    category: "Bánh",
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 16,
    name: "Bánh Tiramisu",
    desc: "Mascarpone Ý, espresso ngâm, bột cacao Valrhona",
    price: "65.000₫",
    category: "Bánh",
    img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 17,
    name: "Cheesecake Chanh Leo",
    desc: "Cream cheese New York, chanh leo Tây Nguyên, đế biscuit",
    price: "60.000₫",
    category: "Bánh",
    img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 18,
    name: "Bánh Muffin Việt Quất",
    desc: "Việt quất tươi, bơ nâu, vỏ giòn — nướng buổi sáng",
    price: "40.000₫",
    category: "Bánh",
    img: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 19,
    name: "Bánh Scone Nho Khô",
    desc: "Công thức Anh truyền thống, ăn kèm clotted cream",
    price: "42.000₫",
    category: "Bánh",
    img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 20,
    name: "Bánh Cinnamon Roll",
    desc: "Cuộn quế kiểu Bắc Âu, frosting cream cheese",
    price: "55.000₫",
    category: "Bánh",
    img: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=600&h=480&fit=crop&auto=format",
  },
  // ── Trà & Khác ────────────────────────────────────────────────────────────
  {
    id: 21,
    name: "Hồng Trà Sữa",
    desc: "Ceylon black tea, sữa tươi, đường đen thắng",
    price: "55.000₫",
    category: "Trà & Khác",
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 22,
    name: "Trà Hoa Cúc Mật Ong",
    desc: "Cúc La Mã Ai Cập, mật ong rừng, gừng tươi",
    price: "50.000₫",
    category: "Trà & Khác",
    img: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 23,
    name: "Soda Cà Phê",
    desc: "Espresso, soda lạnh, siro caramel muối",
    price: "58.000₫",
    category: "Trà & Khác",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=480&fit=crop&auto=format",
  },
  {
    id: 24,
    name: "Nước Chanh Bạc Hà",
    desc: "Chanh vàng, bạc hà tươi, đường mía, soda",
    price: "45.000₫",
    category: "Trà & Khác",
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&h=480&fit=crop&auto=format",
  },
];

const FILTERS = ["Tất Cả", "Espresso", "Cold Brew", "Latte", "Theo Mùa", "Bánh", "Trà & Khác"];

const TESTIMONIALS = [
  {
    name: "Nguyễn Thị Lan",
    title: "Blogger Ẩm Thực",
    quote:
      "Cà phê ngon nhất tôi từng thưởng thức. Latte Đặc Trưng thực sự tuyệt vời — mỗi ly là một tác phẩm nhỏ đáng nhớ.",
    stars: 5,
  },
  {
    name: "Trần Minh Khoa",
    title: "Kiến Trúc Sư",
    quote:
      "Coffee House đã trở thành thói quen buổi sáng của tôi. Chất lượng ổn định, không gian ấm cúng và barista thực sự tâm huyết.",
    stars: 5,
  },
  {
    name: "Phạm Thu Hà",
    title: "Nhiếp Ảnh Gia",
    quote:
      "Cold Brew Thượng Hạng không nơi nào sánh được. Cân bằng hoàn hảo giữa vị ngọt và độ đậm — tôi gọi mỗi ngày.",
    stars: 5,
  },
];

// ─── Gradient Divider ─────────────────────────────────────────────────────────
// Dải chuyển màu mượt giữa 2 section, cao 80px
function GradientDivider({ from, to }: { from: string; to: string }) {
  return (
    <div
      style={{
        height: 80,
        background: `linear-gradient(to bottom, ${from}, ${to})`,
        flexShrink: 0,
      }}
    />
  );
}

// ─── Cart Context ─────────────────────────────────────────────────────────────
type CartItem = { product: (typeof PRODUCTS)[0]; qty: number };

// Loyalty: mỗi ly tính 1 điểm, 9 điểm = 1 ly miễn phí
const LOYALTY_TARGET = 9;

const CartContext = React.createContext<{
  items: CartItem[];
  addItem: (p: (typeof PRODUCTS)[0]) => void;
  removeItem: (id: number) => void;
  changeQty: (id: number, delta: number) => void;
  total: number;
  count: number;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  // Loyalty
  loyaltyPoints: number;
  loyaltyFreeItem: boolean;
  claimFreeItem: () => void;
}>({
  items: [], addItem: () => {}, removeItem: () => {}, changeQty: () => {},
  total: 0, count: 0, cartOpen: false, setCartOpen: () => {},
  loyaltyPoints: 0, loyaltyFreeItem: false, claimFreeItem: () => {},
});

function useCart() { return React.useContext(CartContext); }

function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  // Loyalty points lưu localStorage để giữ qua các lần dùng
  const [loyaltyPoints, setLoyaltyPoints] = useState(() => {
    try { return parseInt(localStorage.getItem("ch-loyalty") || "0"); } catch { return 0; }
  });
  const [loyaltyFreeItem, setLoyaltyFreeItem] = useState(false);

  function addItem(p: (typeof PRODUCTS)[0]) {
    setItems(prev => {
      const ex = prev.find(i => i.product.id === p.id);
      if (ex) return prev.map(i => i.product.id === p.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { product: p, qty: 1 }];
    });
    // Tích điểm — chỉ cho đồ uống (không tính bánh)
    const isDrink = !["Bánh"].includes(p.category);
    if (isDrink) {
      setLoyaltyPoints(prev => {
        const next = prev + 1;
        try { localStorage.setItem("ch-loyalty", String(next % LOYALTY_TARGET)); } catch {}
        if (next >= LOYALTY_TARGET) { setLoyaltyFreeItem(true); return 0; }
        return next;
      });
    }
    setCartOpen(true);
  }

  function claimFreeItem() { setLoyaltyFreeItem(false); }
  function removeItem(id: number) { setItems(prev => prev.filter(i => i.product.id !== id)); }
  function changeQty(id: number, delta: number) {
    setItems(prev => prev.map(i => i.product.id === id ? { ...i, qty: i.qty + delta } : i).filter(i => i.qty > 0));
  }

  const total = items.reduce((s, i) => {
    const n = parseFloat(i.product.price.replace(/[^\d]/g, ""));
    return s + (isNaN(n) ? 0 : n) * i.qty;
  }, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, changeQty, total, count, cartOpen, setCartOpen, loyaltyPoints, loyaltyFreeItem, claimFreeItem }}>
      {children}
    </CartContext.Provider>
  );
}

// ─── Cart Sidebar ─────────────────────────────────────────────────────────────
function CartSidebar() {
  const { items, removeItem, changeQty, total, count, cartOpen, setCartOpen } = useCart();
  const firstFocusRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") setCartOpen(false); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCartOpen]);

  // Focus vào nút đóng khi sidebar mở
  useEffect(() => {
    if (cartOpen) setTimeout(() => firstFocusRef.current?.focus(), 100);
  }, [cartOpen]);

  const fmt = (n: number) => n.toLocaleString("vi-VN") + "₫";

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[9990] bg-black/50"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ backdropFilter: "blur(4px)" }}
            onClick={() => setCartOpen(false)}
            aria-hidden="true"
          />

          {/* Sidebar — full width trên mobile, 380px trên desktop */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Giỏ hàng"
            className="fixed right-0 top-0 bottom-0 z-[9991] flex flex-col"
            style={{
              width: "min(100vw, 380px)",
              backgroundColor: "#1A0F0A",
              boxShadow: "-8px 0 40px rgba(0,0,0,0.4)",
            }}
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b flex-shrink-0" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
              <div className="flex items-center gap-3">
                <ShoppingCart size={20} style={{ color: C.gold }} />
                <h2 className="text-lg font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Giỏ Hàng</h2>
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span key={count} className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: C.gold, color: C.dark }}
                      initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                      transition={{ type: "spring", stiffness: 500 }}>
                      {count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <motion.button
                ref={firstFocusRef}
                onClick={() => setCartOpen(false)}
                aria-label="Đóng giỏ hàng"
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "white" }}
                whileHover={{ backgroundColor: "rgba(255,255,255,0.16)" }} whileTap={{ scale: 0.9 }}>
                <X size={16} />
              </motion.button>
            </div>

            {/* Loyalty points bar */}
            <LoyaltyBar />

            {/* Items */}
            <div className="flex-1 overflow-y-auto py-3 px-5" style={{ scrollbarWidth: "thin" }}>
              <AnimatePresence>
                {items.length === 0 ? (
                  <motion.div className="flex flex-col items-center justify-center h-full py-16 gap-5"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>
                      <span className="text-6xl" role="img" aria-label="Cốc cà phê">☕</span>
                    </motion.div>
                    <div className="text-center">
                      <p className="font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: 18 }}>Giỏ hàng trống</p>
                      <p className="text-sm" style={{ color: "rgba(255,255,255,0.35)", lineHeight: 1.6 }}>
                        Hãy chọn món yêu thích<br />từ thực đơn của chúng tôi
                      </p>
                    </div>
                    <motion.button
                      onClick={() => { setCartOpen(false); document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" }); }}
                      aria-label="Đi đến thực đơn"
                      className="px-6 py-2.5 rounded-full text-sm font-bold"
                      style={{ backgroundColor: C.gold, color: C.dark }}
                      whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      Xem Thực Đơn →
                    </motion.button>
                  </motion.div>
                ) : items.map(item => (
                  <motion.div key={item.product.id}
                    className="flex gap-3 py-3.5 border-b"
                    style={{ borderColor: "rgba(255,255,255,0.06)" }}
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20, height: 0, paddingTop: 0, paddingBottom: 0 }}
                    transition={{ duration: 0.25 }} layout>
                    <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-[#D2B48C]">
                      <img src={item.product.img} alt={item.product.name} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{item.product.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: C.gold }}>{item.product.price}</p>
                      <div className="flex items-center gap-2 mt-1.5" role="group" aria-label={`Số lượng ${item.product.name}`}>
                        <motion.button
                          aria-label={`Giảm số lượng ${item.product.name}`}
                          className="w-6 h-6 rounded flex items-center justify-center"
                          style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "white" }}
                          whileTap={{ scale: 0.85 }} onClick={() => changeQty(item.product.id, -1)}>
                          <Minus size={10} />
                        </motion.button>
                        <motion.span key={item.qty} className="text-sm font-bold text-white w-5 text-center"
                          aria-live="polite" aria-label={`Số lượng: ${item.qty}`}
                          initial={{ scale: 1.3 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400 }}>
                          {item.qty}
                        </motion.span>
                        <motion.button
                          aria-label={`Tăng số lượng ${item.product.name}`}
                          className="w-6 h-6 rounded flex items-center justify-center"
                          style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "white" }}
                          whileTap={{ scale: 0.85 }} onClick={() => changeQty(item.product.id, 1)}>
                          <Plus size={10} />
                        </motion.button>
                      </div>
                    </div>
                    <motion.button
                      onClick={() => removeItem(item.product.id)}
                      aria-label={`Xóa ${item.product.name} khỏi giỏ`}
                      className="self-start mt-1 p-1"
                      style={{ color: "rgba(255,255,255,0.25)" }}
                      whileHover={{ color: "#ef4444" }} whileTap={{ scale: 0.9 }}>
                      <Trash2 size={14} />
                    </motion.button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-5 py-4 border-t flex-shrink-0" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>Tổng cộng</span>
                  <motion.span key={total} className="text-xl font-bold"
                    aria-live="polite"
                    style={{ color: C.gold, fontFamily: "'Playfair Display', serif" }}
                    initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300 }}>
                    {fmt(total)}
                  </motion.span>
                </div>
                <motion.button
                  aria-label={`Thanh toán — tổng cộng ${fmt(total)}`}
                  className="w-full py-3.5 rounded-xl text-sm font-bold uppercase tracking-widest"
                  style={{ backgroundColor: C.gold, color: C.dark }}
                  whileHover={{ scale: 1.02, boxShadow: "0 8px 24px rgba(212,175,55,0.4)" }}
                  whileTap={{ scale: 0.97 }}>
                  Thanh Toán
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Loyalty Bar ──────────────────────────────────────────────────────────────
// Thanh tiến trình "Mua 9 ly tặng 1" hiện trong cart sidebar
function LoyaltyBar() {
  const { loyaltyPoints, loyaltyFreeItem, claimFreeItem } = useCart();
  const { addToast } = useToast();
  const pct = (loyaltyPoints / LOYALTY_TARGET) * 100;

  function handleClaim() {
    claimFreeItem();
    addToast("🎉 Đã nhận 1 ly miễn phí! Báo nhân viên khi đến quán nhé.", "☕");
  }

  return (
    <div className="mx-5 my-3 p-3.5 rounded-xl" style={{ backgroundColor: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)" }}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold uppercase tracking-wide" style={{ color: C.gold }}>
          Tích Điểm Thành Viên
        </span>
        <span className="text-xs font-bold" style={{ color: loyaltyFreeItem ? C.gold : "rgba(255,255,255,0.4)" }}>
          {loyaltyFreeItem ? "🎁 Sẵn sàng nhận!" : `${loyaltyPoints}/${LOYALTY_TARGET} ly`}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 rounded-full overflow-hidden mb-2" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${C.brown}, ${C.gold})` }}
          initial={{ width: 0 }}
          animate={{ width: loyaltyFreeItem ? "100%" : `${pct}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>

      {loyaltyFreeItem ? (
        <motion.button
          className="w-full py-2 rounded-lg text-xs font-bold uppercase tracking-wide"
          style={{ backgroundColor: C.gold, color: C.dark }}
          onClick={handleClaim}
          initial={{ scale: 0.95 }} animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 1.5 }}
          whileTap={{ scale: 0.97 }}
        >
          ☕ Nhận 1 Ly Miễn Phí!
        </motion.button>
      ) : (
        <p className="text-[10px] text-center" style={{ color: "rgba(255,255,255,0.3)" }}>
          Còn {LOYALTY_TARGET - loyaltyPoints} ly nữa được tặng 1 ly miễn phí ☕
        </p>
      )}
    </div>
  );
}

// ─── Product Detail Modal ─────────────────────────────────────────────────────
// Click vào card → modal trang chi tiết thay vì lightbox đơn giản
function ProductDetailModal({
  product,
  onClose,
}: {
  product: (typeof PRODUCTS)[0] | null;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const { addToast } = useToast();
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const [size, setSize] = useState<"S" | "M" | "L">("M");

  useEffect(() => {
    if (product) { setQty(1); setNote(""); setSize("M"); }
  }, [product]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") onClose(); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const sizeExtra: Record<string, number> = { S: -5000, M: 0, L: 10000 };
  const basePrice = product ? parseFloat(product.price.replace(/[^\d]/g, "")) : 0;
  const finalPrice = (basePrice + sizeExtra[size]) * qty;

  function handleAdd() {
    if (!product) return;
    for (let i = 0; i < qty; i++) addItem(product);
    addToast(`${product.name} (${size} × ${qty}) đã thêm vào giỏ!`, "🛒");
    onClose();
  }

  const SIZES = [
    { key: "S", label: "Nhỏ", note: "-5k" },
    { key: "M", label: "Vừa", note: "Mặc định" },
    { key: "L", label: "Lớn", note: "+10k" },
  ] as const;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[9995] flex items-center justify-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(10px)" }} />

          <motion.div
            className="relative z-10 w-full max-w-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row"
            style={{ boxShadow: "0 40px 100px rgba(0,0,0,0.6)", maxHeight: "90vh" }}
            initial={{ scale: 0.88, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Ảnh */}
            <div className="md:w-2/5 h-56 md:h-auto flex-shrink-0 relative overflow-hidden bg-[#D2B48C]">
              <motion.img
                src={product.img.replace("w=600&h=480", "w=800&h=800")}
                alt={product.name}
                className="w-full h-full object-cover"
                initial={{ scale: 1.08 }} animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 50%)" }} />
              <span className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full"
                style={{ backgroundColor: C.brown, color: C.beige }}>
                {product.category}
              </span>
            </div>

            {/* Info */}
            <div className="md:w-3/5 flex flex-col overflow-y-auto" style={{ backgroundColor: "#1A0F0A" }}>
              <div className="p-6 flex-1">
                <h2 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {product.name}
                </h2>
                <p className="text-sm mb-5" style={{ color: C.beige, lineHeight: 1.7 }}>{product.desc}</p>

                {/* Chọn size */}
                {!["Bánh"].includes(product.category) && (
                  <div className="mb-5">
                    <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Kích cỡ</p>
                    <div className="flex gap-2">
                      {SIZES.map(s => (
                        <button key={s.key} onClick={() => setSize(s.key)}
                          className="flex-1 py-2.5 rounded-lg text-sm font-semibold flex flex-col items-center gap-0.5 transition-all"
                          style={{
                            backgroundColor: size === s.key ? C.gold : "rgba(255,255,255,0.06)",
                            color: size === s.key ? C.dark : C.beige,
                            border: `1px solid ${size === s.key ? C.gold : "rgba(255,255,255,0.1)"}`,
                          }}>
                          <span className="font-black">{s.key}</span>
                          <span className="text-[10px] opacity-70">{s.note}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Số lượng */}
                <div className="mb-5">
                  <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Số lượng</p>
                  <div className="flex items-center gap-4">
                    <motion.button onClick={() => setQty(q => Math.max(1, q - 1))}
                      className="w-9 h-9 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "white" }}
                      whileTap={{ scale: 0.85 }}><Minus size={14} /></motion.button>
                    <motion.span key={qty} className="text-2xl font-bold text-white w-8 text-center"
                      initial={{ scale: 1.3 }} animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 400 }}>
                      {qty}
                    </motion.span>
                    <motion.button onClick={() => setQty(q => Math.min(10, q + 1))}
                      className="w-9 h-9 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "white" }}
                      whileTap={{ scale: 0.85 }}><Plus size={14} /></motion.button>
                  </div>
                </div>

                {/* Ghi chú */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Ghi chú</p>
                  <textarea
                    className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                    style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: C.white, resize: "none" }}
                    rows={2} placeholder="Ít đường, nhiều đá, không sữa..."
                    value={note} onChange={e => setNote(e.target.value)}
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="p-5 border-t flex items-center justify-between gap-4" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                <div>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Tổng cộng</p>
                  <motion.p key={finalPrice} className="text-2xl font-bold"
                    style={{ color: C.gold, fontFamily: "'Playfair Display', serif" }}
                    initial={{ scale: 1.1 }} animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300 }}>
                    {finalPrice.toLocaleString("vi-VN")}₫
                  </motion.p>
                </div>
                <motion.button onClick={handleAdd}
                  className="flex-1 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                  style={{ backgroundColor: C.gold, color: C.dark }}
                  whileHover={{ scale: 1.03, boxShadow: "0 8px 24px rgba(212,175,55,0.4)" }}
                  whileTap={{ scale: 0.97 }}>
                  <ShoppingCart size={16} /> Thêm Vào Giỏ
                </motion.button>
              </div>
            </div>

            {/* Nút đóng */}
            <motion.button onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center z-10"
              style={{ backgroundColor: "rgba(0,0,0,0.5)", color: "white" }}
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <X size={16} />
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Chatbot ──────────────────────────────────────────────────────────────────
const BOT_RESPONSES: Record<string, string> = {
  "xin chào": "Xin chào! Tôi là CaféBot ☕ Tôi có thể giúp bạn tìm món, xem giờ mở cửa hoặc hỏi về thực đơn!",
  "hello": "Hello! Bạn muốn biết gì về Coffee House? 😊",
  "hi": "Chào bạn! Hôm nay muốn thưởng thức gì nào? ☕",
  "giờ mở cửa": "☀️ Thứ 2–6: 7:00–20:00\n🌙 Thứ 7–CN: 8:00–21:00",
  "địa chỉ": "📍 371B Phạm Ngũ Lão, Bến Thành, Quận 1, TP. Hồ Chí Minh",
  "menu": "📋 Chúng tôi có: Espresso, Cold Brew, Latte, Theo Mùa, Bánh và Trà & Khác. Bạn muốn xem loại nào?",
  "thực đơn": "📋 Chúng tôi có: Espresso, Cold Brew, Latte, Theo Mùa, Bánh và Trà & Khác. Bạn muốn xem loại nào?",
  "espresso": "☕ Espresso của chúng tôi gồm: Cappuccino (55k), Double Espresso (40k), Flat White (60k), Americano (45k)",
  "latte": "🥛 Các loại Latte: Signature Latte (65k), Latte Mật Ong Oải Hương (72k), Matcha Latte (68k), Brown Sugar Latte (68k)",
  "cold brew": "🧊 Cold Brew: Cold Brew Thượng Hạng (70k), Nitro Cold Brew (75k), Cold Brew Cam Vàng (72k)",
  "bánh": "🥐 Các loại bánh: Croissant (45k), Tiramisu (65k), Cheesecake Chanh Leo (60k), Muffin Việt Quất (40k), Scone (42k), Cinnamon Roll (55k)",
  "giá": "💰 Giá dao động 40k–75k tùy món. Đồ uống từ 40k, bánh từ 40k. Bạn muốn xem món cụ thể nào?",
  "wifi": "📶 Có WiFi miễn phí! Hỏi nhân viên để lấy mật khẩu nhé 😊",
  "đặt bàn": "📞 Để đặt bàn, bạn gọi +84 90 123 4567 hoặc nhắn qua Instagram @coffeehouse nhé!",
  "thanh toán": "💳 Chúng tôi nhận: Tiền mặt, MoMo, chuyển khoản ngân hàng",
  "cảm ơn": "Không có gì! Hẹn gặp lại bạn tại Coffee House nhé ☕❤️",
  "tạm biệt": "Tạm biệt! Chúc bạn một ngày tuyệt vời ☀️",
  "loyalty": "⭐ Mỗi lần mua đồ uống bạn tích 1 điểm. Đủ 9 điểm = 1 ly miễn phí! Điểm hiện tại xem trong giỏ hàng.",
  "điểm": "⭐ Mỗi lần mua đồ uống bạn tích 1 điểm. Đủ 9 điểm = 1 ly miễn phí! Điểm hiện tại xem trong giỏ hàng.",
};

function getBotReply(msg: string): string {
  const lower = msg.toLowerCase().trim();
  for (const [key, val] of Object.entries(BOT_RESPONSES)) {
    if (lower.includes(key)) return val;
  }
  return `Xin lỗi, tôi chưa hiểu câu hỏi đó 😅 Bạn có thể hỏi về: menu, giá, giờ mở cửa, địa chỉ, wifi, đặt bàn, thanh toán, hay loyalty points!`;
}

type ChatMsg = { role: "user" | "bot"; text: string; time: string };

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<ChatMsg[]>([
    { role: "bot", text: "Xin chào! Tôi là CaféBot ☕ Tôi có thể giúp gì cho bạn?", time: now() }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  function now() { return new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }); }

  function send() {
    if (!input.trim()) return;
    const userMsg: ChatMsg = { role: "user", text: input.trim(), time: now() };
    setMsgs(m => [...m, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const reply = getBotReply(userMsg.text);
      setMsgs(m => [...m, { role: "bot", text: reply, time: now() }]);
      setTyping(false);
    }, 700 + Math.random() * 500);
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing]);

  const quickReplies = ["Menu", "Giá", "Giờ mở cửa", "Địa chỉ", "WiFi"];

  return (
    <>
      {/* Nút mở chat */}
      <motion.button
        className="fixed bottom-8 left-6 z-[9989] w-14 h-14 rounded-full flex items-center justify-center text-2xl"
        style={{ backgroundColor: C.brown, boxShadow: "0 8px 24px rgba(0,0,0,0.3)" }}
        whileHover={{ scale: 1.1, backgroundColor: C.gold }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(v => !v)}
        animate={!open ? { y: [0, -4, 0] } : {}}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
      >
        {open ? <X size={22} color={C.white} /> : "☕"}
        {/* Dot indicator */}
        {!open && (
          <motion.span className="absolute top-1 right-1 w-3 h-3 rounded-full"
            style={{ backgroundColor: C.gold }}
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }} />
        )}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed bottom-28 left-6 z-[9989] flex flex-col rounded-2xl overflow-hidden"
            style={{ width: 320, height: 440, backgroundColor: "#1A0F0A", boxShadow: "0 20px 60px rgba(0,0,0,0.4)", border: "1px solid rgba(212,175,55,0.15)" }}
            initial={{ opacity: 0, scale: 0.8, y: 20, originX: 0, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
          >
            {/* Header */}
            <div className="px-4 py-3 flex items-center gap-3 border-b flex-shrink-0"
              style={{ borderColor: "rgba(255,255,255,0.08)", background: `linear-gradient(135deg, ${C.brown}, #4A2E1A)` }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-xl"
                style={{ backgroundColor: C.gold }}>☕</div>
              <div>
                <p className="text-sm font-bold text-white">CaféBot</p>
                <p className="text-[10px]" style={{ color: C.beige }}>Trợ lý Coffee House</p>
              </div>
              <div className="ml-auto flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-[10px] text-green-400">Online</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3" style={{ scrollbarWidth: "none" }}>
              {msgs.map((m, i) => (
                <motion.div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
                  <div className="max-w-[80%]">
                    <div className="px-3 py-2 rounded-2xl text-sm whitespace-pre-line"
                      style={{
                        backgroundColor: m.role === "user" ? C.gold : "rgba(255,255,255,0.08)",
                        color: m.role === "user" ? C.dark : C.white,
                        borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                      }}>
                      {m.text}
                    </div>
                    <p className="text-[9px] mt-1 px-1" style={{ color: "rgba(255,255,255,0.25)", textAlign: m.role === "user" ? "right" : "left" }}>
                      {m.time}
                    </p>
                  </div>
                </motion.div>
              ))}
              {typing && (
                <motion.div className="flex justify-start" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="px-4 py-3 rounded-2xl" style={{ backgroundColor: "rgba(255,255,255,0.08)", borderRadius: "18px 18px 18px 4px" }}>
                    <div className="flex gap-1">
                      {[0, 1, 2].map(i => (
                        <motion.div key={i} className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: C.gold }}
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.5, delay: i * 0.15, repeat: Infinity }} />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies */}
            <div className="px-3 py-2 flex gap-1.5 overflow-x-auto flex-shrink-0" style={{ scrollbarWidth: "none" }}>
              {quickReplies.map(q => (
                <button key={q} onClick={() => { setInput(q); }}
                  className="flex-shrink-0 px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap"
                  style={{ backgroundColor: "rgba(212,175,55,0.12)", color: C.gold, border: "1px solid rgba(212,175,55,0.2)" }}>
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-3 pb-3 flex gap-2 flex-shrink-0">
              <input
                className="flex-1 px-3 py-2.5 rounded-xl text-sm outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", color: C.white }}
                placeholder="Nhập câu hỏi..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && send()}
              />
              <motion.button onClick={send}
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: C.gold, color: C.dark }}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.9 }}>
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Page 404 ─────────────────────────────────────────────────────────────────
function Page404({ onBack }: { onBack: () => void }) {
  return (
    <motion.div className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden"
      style={{ backgroundColor: "#1A0F0A" }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="relative mb-6"
        initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.1 }}>
        <span className="text-[140px] md:text-[200px] font-black leading-none select-none"
          style={{ fontFamily: "'Playfair Display', serif", color: "rgba(212,175,55,0.08)" }}>
          404
        </span>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span className="text-7xl"
            animate={{ rotate: [0, -10, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}>
            ☕
          </motion.span>
        </div>
      </motion.div>
      <motion.h1 className="text-3xl md:text-4xl font-bold text-white mb-3"
        style={{ fontFamily: "'Playfair Display', serif" }}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        Trang Không Tồn Tại
      </motion.h1>
      <motion.p className="text-base max-w-sm mb-8" style={{ color: C.beige, lineHeight: 1.7 }}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
        Có vẻ trang bạn tìm đã bị thất lạc như một ly cà phê nguội lạnh 🥺
      </motion.p>
      <motion.button onClick={onBack}
        className="px-8 py-3.5 rounded-xl text-sm font-bold uppercase tracking-widest"
        style={{ backgroundColor: C.gold, color: C.dark }}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
        whileHover={{ scale: 1.05, boxShadow: "0 8px 24px rgba(212,175,55,0.4)" }}
        whileTap={{ scale: 0.97 }}>
        ← Về Trang Chủ
      </motion.button>
      {[...Array(8)].map((_, i) => (
        <motion.div key={i} className="absolute rounded-full pointer-events-none"
          style={{ width: 3, height: 3, backgroundColor: C.gold, left: `${10 + i * 12}%`, top: `${15 + (i % 4) * 20}%`, opacity: 0.2 }}
          animate={{ opacity: [0.1, 0.4, 0.1], scale: [1, 1.6, 1] }}
          transition={{ duration: 2 + i * 0.4, repeat: Infinity, delay: i * 0.25 }} />
      ))}
    </motion.div>
  );
}

// ─── Scroll Progress Bar ──────────────────────────────────────────────────────
function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[99999] h-[3px] origin-left"
      style={{ scaleX, background: `linear-gradient(90deg, ${C.brown}, ${C.gold})` }}
    />
  );
}

// ─── Floating Cart Button ─────────────────────────────────────────────────────
// Style giống chatbot: nền tối, icon vàng, float + pulse
function FloatingCartBtn() {
  const { count, cartOpen, setCartOpen } = useCart();
  return (
    <motion.button
      className="fixed bottom-8 right-6 z-[9989] w-14 h-14 rounded-full flex items-center justify-center"
      style={{
        backgroundColor: "#1A0F0A",
        boxShadow: "0 8px 28px rgba(0,0,0,0.35)",
        border: `1px solid rgba(212,175,55,0.2)`,
      }}
      whileHover={{ scale: 1.1, backgroundColor: C.brown }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setCartOpen(!cartOpen)}
      aria-label={count > 0 ? `Mở giỏ hàng — ${count} món` : "Mở giỏ hàng"}
      aria-expanded={cartOpen}
      transition={count > 0 ? { duration: 2.5, repeat: Infinity, ease: "easeInOut" } : {}}
    >
      <ShoppingCart size={22} style={{ color: C.gold }} />

      {/* Badge số lượng */}
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black"
            style={{ backgroundColor: C.gold, color: C.dark }}
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 600, damping: 20 }}
          >
            {count > 9 ? "9+" : count}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Pulse ring khi giỏ trống */}
      {count === 0 && (
        <motion.span
          className="absolute inset-0 rounded-full"
          style={{ border: `2px solid ${C.gold}` }}
          animate={{ scale: [1, 1.35, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
    </motion.button>
  );
}


function HeaderCartBtn() {
  const { count, cartOpen, setCartOpen } = useCart();
  return (
    <motion.button
      className="relative w-9 h-9 flex items-center justify-center rounded-full"
      style={{ backgroundColor: count > 0 ? "rgba(212,175,55,0.15)" : "rgba(111,78,55,0.08)" }}
      onClick={() => setCartOpen(!cartOpen)}
      aria-label={count > 0 ? `Giỏ hàng — ${count} món` : "Giỏ hàng trống"}
      aria-expanded={cartOpen}
      whileHover={{ scale: 1.1, backgroundColor: "rgba(212,175,55,0.2)" }}
      whileTap={{ scale: 0.9 }}
    >
      <ShoppingCart size={18} style={{ color: count > 0 ? C.gold : C.brown }} />
      {/* Badge số lượng */}
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black"
            style={{ backgroundColor: C.gold, color: C.dark }}
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 600, damping: 20 }}
          >
            {count > 9 ? "9+" : count}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

// ─── Toast Notification ───────────────────────────────────────────────────────
// Pop lên góc trên phải, tự biến mất sau 2.5s
type Toast = { id: number; message: string; icon?: string };
const ToastContext = React.createContext<{ addToast: (msg: string, icon?: string) => void }>({ addToast: () => {} });
function useToast() { return React.useContext(ToastContext); }

function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  let nextId = useRef(0);

  function addToast(message: string, icon = "✓") {
    const id = nextId.current++;
    setToasts((t) => [...t, { id, message, icon }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2500);
  }

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      {/* Container toast — góc trên phải */}
      <div className="fixed top-20 right-4 z-[99998] flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold pointer-events-auto"
              style={{
                backgroundColor: "#1A0F0A",
                color: C.white,
                boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
                border: `1px solid ${C.gold}33`,
                minWidth: 220,
              }}
              initial={{ opacity: 0, x: 60, scale: 0.85 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.85 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
            >
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center text-base flex-shrink-0"
                style={{ backgroundColor: C.gold, color: C.dark }}
              >
                {t.icon}
              </span>
              <span>{t.message}</span>
              {/* Progress bar tự co lại */}
              <motion.div
                className="absolute bottom-0 left-0 h-[2px] rounded-b-xl origin-left"
                style={{ backgroundColor: C.gold }}
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 2.5, ease: "linear" }}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

// ─── Back To Top Button ───────────────────────────────────────────────────────
// Xuất hiện khi scroll > 400px, click cuộn về đầu trang
function BackToTopBtn() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = document.querySelector(".site-scroll-root") as HTMLElement | null;
    if (!el) return;
    function onScroll() { setVisible(el!.scrollTop > 400); }
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    const el = document.querySelector(".site-scroll-root") as HTMLElement | null;
    el?.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          className="fixed bottom-28 right-8 z-[9988] w-11 h-11 rounded-full flex items-center justify-center"
          style={{ backgroundColor: C.brown, color: C.white, boxShadow: "0 4px 16px rgba(0,0,0,0.25)" }}
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          whileHover={{ scale: 1.12, backgroundColor: C.gold, color: C.dark }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          title="Về đầu trang"
        >
          <ChevronUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ─── Sticky Filter Bar ────────────────────────────────────────────────────────
// Filter pills dính lại ở top khi scroll qua heading "Thực Đơn"
function StickyFilterBar({
  filters,
  active,
  onChange,
}: {
  filters: string[];
  active: string;
  onChange: (f: string) => void;
}) {
  const [sticky, setSticky] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const scrollEl = document.querySelector(".site-scroll-root") as HTMLElement | null;
    if (!scrollEl || !sentinelRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setSticky(!entry.isIntersecting),
      { root: scrollEl, threshold: 0, rootMargin: "-80px 0px 0px 0px" }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, []);

  // Scroll active pill vào giữa khi sticky
  useEffect(() => {
    if (sticky && activeRef.current) {
      activeRef.current.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [sticky, active]);

  const pills = (isStickyBar = false) => (
    <div
      role="group"
      aria-label="Lọc thực đơn"
      className="flex items-center gap-2"
      style={{
        overflowX: "auto",
        scrollbarWidth: "none",
        WebkitOverflowScrolling: "touch",
        padding: isStickyBar ? "0 16px" : "0 4px",
        justifyContent: isStickyBar ? "flex-start" : undefined,
      }}
    >
      {filters.map((f) => (
        <motion.button
          key={f}
          ref={active === f && isStickyBar ? activeRef : undefined}
          onClick={() => onChange(f)}
          aria-pressed={active === f}
          aria-label={`Lọc: ${f}`}
          className="text-[12px] font-bold uppercase tracking-wide px-4 py-1.5 rounded-full border flex-shrink-0 transition-colors"
          style={
            active === f
              ? { backgroundColor: C.brown, color: C.white, borderColor: C.brown }
              : { backgroundColor: C.white, color: C.brown, borderColor: C.beige }
          }
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          layout
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          {f}
        </motion.button>
      ))}
    </div>
  );

  return (
    <>
      <div ref={sentinelRef} />
      {/* Pills inline — wrap trên desktop, scroll ngang trên mobile */}
      <div className="mb-10">
        <div className="hidden sm:flex flex-wrap items-center justify-center gap-2">
          {filters.map((f) => (
            <motion.button
              key={f}
              onClick={() => onChange(f)}
              aria-pressed={active === f}
              aria-label={`Lọc: ${f}`}
              className="text-[12px] font-bold uppercase tracking-wide px-4 py-1.5 rounded-full border transition-colors"
              style={
                active === f
                  ? { backgroundColor: C.brown, color: C.white, borderColor: C.brown }
                  : { backgroundColor: C.white, color: C.brown, borderColor: C.beige }
              }
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              layout
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              {f}
            </motion.button>
          ))}
        </div>
        {/* Mobile: scroll ngang */}
        <div className="sm:hidden" style={{ margin: "0 -24px" }}>
          {pills(false)}
        </div>
      </div>

      {/* Pills dính */}
      <AnimatePresence>
        {sticky && (
          <motion.div
            className="fixed top-[80px] left-0 right-0 z-[48] py-3"
            style={{
              backgroundColor: "rgba(255,253,208,0.94)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              borderBottom: `1px solid rgba(111,78,55,0.12)`,
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            }}
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
          >
            {pills(true)}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── 2. MAGNETIC BUTTON ───────────────────────────────────────────────────────
function MagneticBtn({ children, className = "", style, onClick }: {
  children: ReactNode; className?: string; style?: React.CSSProperties; onClick?: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0); const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  function onMove(e: React.MouseEvent) {
    const rect = ref.current!.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.35);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  }
  function onLeave() { x.set(0); y.set(0); }

  return (
    <motion.button ref={ref} style={{ ...style, x: sx, y: sy }} className={className}
      onMouseMove={onMove} onMouseLeave={onLeave} onClick={onClick}
      whileHover={{ scale: 1.06, boxShadow: "0 8px 28px rgba(212,175,55,0.4)" }}
      whileTap={{ scale: 0.96 }}>
      {children}
    </motion.button>
  );
}

// ─── 3. COUNTER ANIMATION ────────────────────────────────────────────────────
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px 0px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = 16;
    const increment = target / (1200 / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// ─── 4. CARD TILT 3D ─────────────────────────────────────────────────────────
function TiltCard({ children, className = "", style }: {
  children: ReactNode; className?: string; style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rotX = useMotionValue(0); const rotY = useMotionValue(0);
  const sRotX = useSpring(rotX, { stiffness: 200, damping: 20 });
  const sRotY = useSpring(rotY, { stiffness: 200, damping: 20 });
  const transform = useMotionTemplate`perspective(800px) rotateX(${sRotX}deg) rotateY(${sRotY}deg)`;

  function onMove(e: React.MouseEvent) {
    const rect = ref.current!.getBoundingClientRect();
    rotX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 12);
    rotY.set(((e.clientX - rect.left) / rect.width - 0.5) * 12);
  }
  function onLeave() { rotX.set(0); rotY.set(0); }

  return (
    <motion.div ref={ref} style={{ ...style, transform }} className={className}
      onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </motion.div>
  );
}

// ─── 5. PARALLAX SECTION ──────────────────────────────────────────────────────
function ParallaxSection({ children, className = "", style, id, speed = 0.15 }: {
  children: ReactNode; className?: string; style?: React.CSSProperties; id?: string; speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed * -80, speed * 80]);
  return (
    <div ref={ref} id={id} className={`relative overflow-hidden ${className}`} style={style}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

// ─── 6. TEXT SCRAMBLE ─────────────────────────────────────────────────────────
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
function ScrambleText({ text, className = "", style, delay = 0 }: {
  text: string; className?: string; style?: React.CSSProperties; delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [displayed, setDisplayed] = useState(text);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 20;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        frame++;
        setDisplayed(text.split("").map((char, i) => {
          if (char === " " || char === "\n") return char;
          return i < Math.floor((frame / totalFrames) * text.length)
            ? char : CHARS[Math.floor(Math.random() * CHARS.length)];
        }).join(""));
        if (frame >= totalFrames) { setDisplayed(text); clearInterval(interval); }
      }, 40);
    }, delay * 1000);
    return () => clearTimeout(timer);
  }, [inView, text, delay]);

  return <span ref={ref} className={className} style={style}>{displayed}</span>;
}

// ─── Dark Mode context ────────────────────────────────────────────────────────
const DarkModeContext = React.createContext<{ dark: boolean; toggle: () => void }>({ dark: false, toggle: () => {} });
function useDark() { return React.useContext(DarkModeContext); }

function DarkModeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("ch-dark") === "1"; } catch { return false; }
  });
  function toggle() {
    setDark((d) => {
      const next = !d;
      try { localStorage.setItem("ch-dark", next ? "1" : "0"); } catch {}
      return next;
    });
  }
  return <DarkModeContext.Provider value={{ dark, toggle }}>{children}</DarkModeContext.Provider>;
}

// ─── Loading Screen ───────────────────────────────────────────────────────────
function LoadingScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2400);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
      style={{ backgroundColor: "#1A0F0A" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {/* Logo chữ stagger từng ký tự */}
      <div className="flex items-center overflow-hidden">
        {"COFFEE HOUSE".split("").map((char, i) => (
          <motion.span
            key={i}
            className="text-4xl md:text-6xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif", color: C.gold, display: "inline-block", whiteSpace: "pre" }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 + 0.1, duration: 0.55, ease: EASE }}
          >
            {char}
          </motion.span>
        ))}
      </div>

      {/* Tagline */}
      <motion.p
        className="mt-4 text-xs uppercase tracking-[0.4em]"
        style={{ color: C.beige, fontFamily: "Inter, sans-serif" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
      >
        Specialty Coffee & Craft Drinks
      </motion.p>

      {/* Loading bar */}
      <motion.div
        className="mt-10 h-px w-48 origin-left"
        style={{ backgroundColor: C.gold }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.2, duration: 2.0, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

// ─── Image Lightbox ───────────────────────────────────────────────────────────
function Lightbox({ product, onClose }: { product: (typeof PRODUCTS)[0] | null; onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") onClose(); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[9998] flex items-center justify-center p-4 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.88)", backdropFilter: "blur(10px)" }} />

          <motion.div
            className="relative z-10 flex flex-col md:flex-row overflow-hidden rounded-2xl max-w-3xl w-full"
            style={{ boxShadow: "0 40px 100px rgba(0,0,0,0.6)" }}
            initial={{ scale: 0.88, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Ảnh lớn */}
            <div className="md:w-1/2 h-64 md:h-auto flex-shrink-0 bg-[#D2B48C]">
              <img
                src={product.img.replace("w=600&h=480", "w=900&h=900")}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info panel */}
            <div className="md:w-1/2 p-8 flex flex-col justify-between" style={{ backgroundColor: "#1A0F0A" }}>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full" style={{ backgroundColor: C.brown, color: C.beige }}>
                  {product.category}
                </span>
                <h2 className="text-3xl font-bold mt-5 mb-3 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {product.name}
                </h2>
                <p className="text-base leading-relaxed" style={{ color: C.beige }}>{product.desc}</p>
              </div>
              <div className="mt-8 flex items-center justify-between">
                <span className="text-4xl font-bold" style={{ color: C.gold, fontFamily: "'Playfair Display', serif" }}>
                  {product.price}
                </span>
                <motion.button
                  className="px-6 py-3 rounded-md text-sm font-bold uppercase tracking-wide"
                  style={{ backgroundColor: C.gold, color: C.dark }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onClose}
                >
                  Đóng
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Nút X góc trên */}
          <motion.button
            className="absolute top-5 right-5 z-[9999] w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "rgba(255,255,255,0.12)", color: "white" }}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.25)", scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
          >
            <X size={20} />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Animation helpers ────────────────────────────────────────────────────────

/** Wraps children in a div that fades+slides up when scrolled into view */
// Cubic bezier khai báo dạng tuple để khớp type Easing của Framer Motion
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Wraps children in a div that fades+slides up when scrolled into view */
function FadeUp({
  children,
  delay = 0,
  className = "",
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.65, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Fades+slides in from the left */
function FadeLeft({
  children,
  delay = 0,
  className = "",
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, x: -60 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Fades+slides in from the right */
function FadeRight({
  children,
  delay = 0,
  className = "",
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, x: 60 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

// ─── Reusable components ──────────────────────────────────────────────────────

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: i * 0.07 + 0.2, type: "spring", stiffness: 300 }}
        >
          <Star size={16} className="fill-[#D4AF37] text-[#D4AF37]" />
        </motion.span>
      ))}
    </div>
  );
}

function PrimaryBtn({
  children,
  onClick,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest px-8 py-4 rounded-md ${className}`}
      style={{ backgroundColor: C.gold, color: C.dark, fontFamily: "Inter, sans-serif" }}
      whileHover={{ scale: 1.04, boxShadow: "0 8px 24px rgba(212,175,55,0.35)" }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
    >
      {children}
    </motion.button>
  );
}

function OutlineBtn({
  children,
  onClick,
  borderColor = C.gold,
  textColor = C.white,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  borderColor?: string;
  textColor?: string;
  className?: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      className={`inline-flex items-center justify-center text-sm font-bold uppercase tracking-widest px-8 py-4 rounded-md ${className}`}
      style={{
        border: `2px solid ${borderColor}`,
        color: textColor,
        fontFamily: "Inter, sans-serif",
        backgroundColor: "transparent",
      }}
      whileHover={{ scale: 1.04, backgroundColor: "rgba(255,255,255,0.08)" }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
    >
      {children}
    </motion.button>
  );
}

function ProductCard({ product, index, onImageClick, onDetailClick }: { product: (typeof PRODUCTS)[0]; index: number; onImageClick: (p: (typeof PRODUCTS)[0]) => void; onDetailClick: (p: (typeof PRODUCTS)[0]) => void }) {
  const [added, setAdded] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const { addToast } = useToast();
  const { addItem } = useCart();

  function handleAdd() {
    addItem(product);
    setAdded(true);
    addToast(`${product.name} đã thêm vào giỏ!`, "🛒");
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: -10 }}
      transition={{ duration: 0.45, ease: EASE, delay: index * 0.06 }}
      whileHover={{ y: -6, boxShadow: "0 16px 32px rgba(0,0,0,0.14)" }}
      className="group bg-white rounded-xl overflow-hidden flex flex-col"
      style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
    >
      {/* Ảnh — click để mở lightbox */}
      <div
        className="overflow-hidden h-60 bg-[#D2B48C] flex-shrink-0 relative cursor-pointer"
        onClick={() => onImageClick(product)}
        role="button"
        aria-label={`Xem ảnh lớn: ${product.name}`}
        tabIndex={0}
        onKeyDown={e => e.key === "Enter" && onImageClick(product)}
      >
        {/* Skeleton shimmer khi ảnh chưa load */}
        {!imgLoaded && (
          <div className="absolute inset-0 z-10" style={{ backgroundColor: "#D2B48C" }}>
            <motion.div
              className="absolute inset-0"
              style={{ background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.25) 50%, transparent 100%)" }}
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
            />
          </div>
        )}
        <motion.img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover"
          style={{ opacity: imgLoaded ? 1 : 0, transition: "opacity 0.4s ease" }}
          onLoad={() => setImgLoaded(true)}
          whileHover={{ scale: 1.07 }}
          transition={{ duration: 0.55, ease: EASE }}
        />
        {/* Hint overlay khi hover */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ backgroundColor: "rgba(0,0,0,0)" }}
          whileHover={{ backgroundColor: "rgba(0,0,0,0.3)" }}
          transition={{ duration: 0.2 }}
        >
          <motion.span
            className="text-white text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100"
            style={{ transition: "opacity 0.2s" }}
          >
            Xem ảnh lớn
          </motion.span>
        </motion.div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3
          className="text-[18px] font-semibold leading-snug cursor-pointer hover:text-[#D4AF37] transition-colors"
          style={{ fontFamily: "Inter, sans-serif", color: C.dark }}
          onClick={() => onDetailClick(product)}
          role="button"
          tabIndex={0}
          onKeyDown={e => e.key === "Enter" && onDetailClick(product)}
          aria-label={`Xem chi tiết: ${product.name}`}
        >
          {product.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed flex-1" style={{ fontFamily: "Inter, sans-serif", color: C.brown }}>
          {product.desc}
        </p>
        <p className="mt-3 text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: C.gold }}>
          {product.price}
        </p>
        <motion.button
          onClick={handleAdd}
          aria-label={added ? "Đã thêm vào giỏ hàng" : `Thêm ${product.name} vào giỏ hàng`}
          className="mt-4 w-full py-2.5 rounded-md text-sm font-bold uppercase tracking-wide"
          style={{ fontFamily: "Inter, sans-serif", backgroundColor: added ? C.gold : C.brown, color: added ? C.dark : C.white }}
          whileHover={{ opacity: 0.9 }}
          whileTap={{ scale: 0.97 }}
          animate={added ? { scale: [1, 1.06, 1] } : { scale: 1 }}
          transition={added ? { duration: 0.3 } : { type: "spring", stiffness: 400 }}
        >
          {added ? "✓ Đã Thêm!" : "Thêm Vào Giỏ"}
        </motion.button>
      </div>
    </motion.div>
  );
}

// ─── Main Site ────────────────────────────────────────────────────────────────

function CoffeeHouseSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Tất Cả");
  const [scrolled, setScrolled] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [lightboxProduct, setLightboxProduct] = useState<(typeof PRODUCTS)[0] | null>(null);
  const [detailProduct, setDetailProduct] = useState<(typeof PRODUCTS)[0] | null>(null);

  const { dark, toggle: toggleDark } = useDark();

  const heroRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 600], [0, 120]);

  useEffect(() => {
    const el = document.querySelector(".site-scroll-root") as HTMLElement | null;
    if (!el) return;
    function onScroll() {
      setScrolled(el!.scrollTop > 20);
    }
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const filtered =
    activeFilter === "Tất Cả" ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeFilter);

  function scrollTo(id: string) {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }

  // Hero text stagger variants
  const heroContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  };
  const heroItem = {
    hidden: { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
  };

  return (
    <div
      className="site-scroll-root min-h-full overflow-y-auto overflow-x-hidden"
      style={{
        fontFamily: "Inter, sans-serif",
        backgroundColor: dark ? "#120A06" : C.cream,
        scrollbarWidth: "none",
        transition: "background-color 0.4s ease",
      }}
    >
      <style>{`.site-scroll-root::-webkit-scrollbar{display:none}`}</style>
      <ScrollProgressBar />
      <BackToTopBtn />
      <CartSidebar />
      <FloatingCartBtn />
      <Chatbot />
      <ProductDetailModal product={detailProduct} onClose={() => setDetailProduct(null)} />
      <Lightbox product={lightboxProduct} onClose={() => setLightboxProduct(null)} />

      {/* ── HEADER ──────────────────────────────────────────────────────── */}
      <motion.header
        className="sticky top-0 left-0 right-0 z-50"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        style={{
          height: 80,
          backgroundColor: dark ? "#1A0F0A" : C.white,
          boxShadow: scrolled ? "0 2px 8px rgba(0,0,0,0.15)" : `0 1px 0 rgba(0,0,0,0.06)`,
          transition: "background-color 0.4s ease",
        }}
      >
        <div className="max-w-7xl mx-auto h-full px-8 flex items-center justify-between">
          <motion.button
            onClick={() => scrollTo("hero")}
            className="shrink-0"
            style={{ fontFamily: "'Playfair Display', serif" }}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          >
            <div style={{
              backgroundColor: "#1A0F0A",
              border: "1px solid rgba(212,175,55,0.3)",
              borderRadius: 4,
              padding: "8px 22px",
              textAlign: "center",
            }}>
              <div style={{ fontSize: 8, letterSpacing: 5, color: "rgba(212,175,55,0.55)", marginBottom: 3, fontFamily: "'Playfair Display', serif" }}>
                ✦ SINCE 2018 ✦
              </div>
              <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: 5, color: C.gold, display: "block" }}>
                COFFEE HOUSE
              </span>
            </div>
          </motion.button>

          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link}
                onClick={() => scrollTo(link.toLowerCase())}
                className="text-[15px] font-medium relative"
                style={{ color: dark ? C.beige : C.dark }}
                whileHover={{ color: C.gold }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
              >
                {link}
                <motion.span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#D4AF37]" whileHover={{ width: "100%" }} transition={{ duration: 0.25 }} />
              </motion.button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Dark mode toggle */}
            <motion.button
              onClick={toggleDark}
              aria-label={dark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}
              aria-pressed={dark}
              className="w-9 h-9 rounded-full flex items-center justify-center text-lg"
              style={{ backgroundColor: dark ? "rgba(255,255,255,0.08)" : "rgba(111,78,55,0.1)", color: dark ? C.gold : C.brown }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={dark ? "Chế độ sáng" : "Chế độ tối"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={dark ? "sun" : "moon"}
                  initial={{ rotate: -30, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 30, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.25 }}
                >
                  {dark ? "☀️" : "🌙"}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            {/* Cart icon — header */}
            <HeaderCartBtn />

            <motion.button
              onClick={() => scrollTo("order")}
              className="hidden md:block text-sm font-bold uppercase tracking-wide px-6 py-2.5 rounded-md"
              style={{ backgroundColor: C.gold, color: C.dark, fontFamily: "Inter, sans-serif" }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.4 }}
              whileHover={{ scale: 1.05, boxShadow: "0 4px 16px rgba(212,175,55,0.35)" }}
              whileTap={{ scale: 0.96 }}
            >
              Đặt Ngay
            </motion.button>
            <motion.button className="md:hidden p-1" onClick={() => setMenuOpen(!menuOpen)} style={{ color: C.brown }} aria-label="Toggle menu" whileTap={{ scale: 0.9 }}>
              <AnimatePresence mode="wait" initial={false}>
                {menuOpen ? (
                  <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><X size={24} /></motion.span>
                ) : (
                  <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><Menu size={24} /></motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="md:hidden absolute top-full left-0 right-0 bg-white border-t z-50"
              style={{ borderColor: "rgba(111,78,55,0.15)" }}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <div className="flex flex-col py-4 px-6 gap-4">
                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link}
                    onClick={() => scrollTo(link.toLowerCase())}
                    className="text-base font-medium text-left py-1"
                    style={{ color: C.dark }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ color: C.gold, x: 4 }}
                  >
                    {link}
                  </motion.button>
                ))}
                <motion.button
                  onClick={() => { scrollTo("order"); setMenuOpen(false); }}
                  className="mt-2 self-start text-sm font-bold uppercase tracking-wide px-6 py-3 rounded-md"
                  style={{ backgroundColor: C.gold, color: C.dark }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  whileTap={{ scale: 0.96 }}
                >
                  Đặt Ngay
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        id="hero"
        className="relative flex items-center justify-center overflow-hidden"
        style={{ minHeight: 600, height: "calc(100svh - 80px)" }}
      >
        {/* Parallax BG */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1645677020082-721a854c24f2?w=1440&h=800&fit=crop&auto=format')",
            y: heroBgY,
          }}
        />
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.45)" }} />

        {/* Staggered hero content */}
        <motion.div
          className="relative z-10 text-center px-6 max-w-3xl mx-auto"
          variants={heroContainer}
          initial="hidden"
          animate="show"
        >
          <motion.p
            variants={heroItem}
            className="text-xs font-bold uppercase tracking-[0.3em] mb-5"
            style={{ color: C.gold }}
          >
            Specialty Coffee & Craft Drinks
          </motion.p>
          <motion.h1
            variants={heroItem}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight text-white mb-5"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <ScrambleText text="Every Cup" delay={0.4} />
            <br />
            <ScrambleText text="Tells a Story" delay={0.7} />
          </motion.h1>
          <motion.p
            variants={heroItem}
            className="text-lg sm:text-xl mb-10 max-w-xl mx-auto"
            style={{ color: C.beige, fontFamily: "Inter, sans-serif", lineHeight: 1.7 }}
          >
            Freshly roasted specialty coffee, hand-crafted daily
          </motion.p>
          <motion.div
            variants={heroItem}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <MagneticBtn
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest px-8 py-4 rounded-md"
              style={{ backgroundColor: C.gold, color: C.dark, fontFamily: "Inter, sans-serif" }}
              onClick={() => scrollTo("menu")}
            >
              Explore Menu
            </MagneticBtn>
            <MagneticBtn
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest px-8 py-4 rounded-md"
              style={{ border: `2px solid ${C.white}`, color: C.white, fontFamily: "Inter, sans-serif", backgroundColor: "transparent" }}
              onClick={() => scrollTo("order")}
            >
              Order Online
            </MagneticBtn>
          </motion.div>
        </motion.div>

        {/* Animated scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 pointer-events-none">
          <motion.div
            className="w-px bg-white"
            style={{ height: 40 }}
            animate={{ scaleY: [1, 0.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            className="text-white text-[10px] tracking-widest uppercase"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            Scroll
          </motion.span>
        </div>
      </section>

      {/* ── PRODUCT SHOWCASE ──────────────────────────────────────────────── */}
      <section
        id="menu"
        className="py-16 md:py-20 px-6 md:px-10 relative overflow-hidden"
        style={{ backgroundColor: C.cream }}
      >
        {/* Hình nền hạt cà phê mờ */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1400&h=900&fit=crop&auto=format')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.13,
            mixBlendMode: "multiply",
          }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <FadeUp className="text-center mb-10">
            <h2
              className="text-4xl md:text-5xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: C.dark }}
            >
              Thực Đơn Của Chúng Tôi
            </h2>
          </FadeUp>

          {/* Filter pills — dính lại khi scroll qua */}
          <FadeUp delay={0.1}>
            <StickyFilterBar
              filters={FILTERS}
              active={activeFilter}
              onChange={setActiveFilter}
            />
          </FadeUp>

          {/* Animated grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} onImageClick={setLightboxProduct} onDetailClick={setDetailProduct} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <GradientDivider from={C.cream} to={C.white} />

      {/* ── ABOUT US ──────────────────────────────────────────────────────── */}
      <ParallaxSection
        id="about"
        className="py-20 md:py-24 px-6 md:px-10"
        style={{ backgroundColor: C.white }}
        speed={0.1}
      >
        {/* Pattern lá cà phê lặp lại — SVG inline để không cần external request */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%236F4E37' stroke-width='1' opacity='0.12'%3E%3Cellipse cx='40' cy='40' rx='8' ry='18' transform='rotate(-30 40 40)'/%3E%3Cline x1='40' y1='22' x2='40' y2='58' transform='rotate(-30 40 40)'/%3E%3Cline x1='34' y1='36' x2='40' y2='32' transform='rotate(-30 40 40)'/%3E%3Cline x1='34' y1='44' x2='40' y2='40' transform='rotate(-30 40 40)'/%3E%3Cline x1='46' y1='40' x2='40' y2='36' transform='rotate(-30 40 40)'/%3E%3Cellipse cx='15' cy='15' rx='5' ry='11' transform='rotate(20 15 15)'/%3E%3Cline x1='15' y1='4' x2='15' y2='26' transform='rotate(20 15 15)'/%3E%3Cellipse cx='68' cy='65' rx='6' ry='13' transform='rotate(-15 68 65)'/%3E%3Cline x1='68' y1='52' x2='68' y2='78' transform='rotate(-15 68 65)'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "80px 80px",
            backgroundRepeat: "repeat",
          }}
        />
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left — image with float */}
            <FadeLeft className="relative">
              <motion.div
                className="absolute -top-5 -left-5 w-full h-full rounded-2xl opacity-15"
                style={{ backgroundColor: C.gold }}
                animate={{ scale: [1, 1.02, 1], rotate: [0, 0.5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.img
                src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=800&fit=crop&auto=format"
                alt="Hạt cà phê nguyên chất rang tươi"
                className="relative rounded-2xl object-cover w-full"
                style={{ maxHeight: 500 }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
              />
              <motion.div
                className="absolute bottom-6 -right-4 bg-white rounded-xl p-5 hidden md:block"
                style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                whileHover={{ y: -4, boxShadow: "0 16px 32px rgba(0,0,0,0.16)" }}
              >
                <p className="text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: C.brown }}>
                  <AnimatedCounter target={12} suffix="+" />
                </p>
                <p className="text-sm mt-0.5" style={{ color: "#7A6A5A" }}>
                  Nông trại liên kết
                </p>
              </motion.div>
            </FadeLeft>

            {/* Right — copy */}
            <FadeRight delay={0.1} style={{ maxWidth: 540 }}>
              <h2
                className="text-4xl md:text-5xl font-bold leading-tight mb-8"
                style={{ fontFamily: "'Playfair Display', serif", color: C.dark }}
              >
                Chế Tác Với<br />Đam Mê
              </h2>
              <div className="space-y-5" style={{ lineHeight: 1.8 }}>
                <p style={{ color: C.dark, fontSize: 16 }}>
                  Chúng tôi chỉ chọn những{" "}
                  <span style={{ color: C.gold, fontWeight: 600 }}>hạt cà phê nguyên chất</span> từ
                  các nông trại bền vững tại Ethiopia, Colombia và Guatemala.
                </p>
                <p style={{ color: C.dark, fontSize: 16 }}>
                  Mỗi mẻ rang là sự cân bằng tinh tế giữa khoa học và nghệ thuật — các thợ rang bậc thầy mang{" "}
                  <span style={{ color: C.gold, fontWeight: 600 }}>hàng thập kỷ kinh nghiệm</span>{" "}
                  vào từng mẻ nhỏ, rang hai lần mỗi tuần để đạt độ tươi ngon nhất.
                </p>
                <p style={{ color: C.dark, fontSize: 16 }}>
                  Từ hạt đến ly, chúng tôi tin vào{" "}
                  <span style={{ color: C.gold, fontWeight: 600 }}>sự minh bạch, chất lượng</span>{" "}
                  và cộng đồng đứng sau mỗi hạt cà phê.
                </p>
              </div>
              <PrimaryBtn className="mt-10">
                Tìm Hiểu Thêm <ChevronRight size={16} />
              </PrimaryBtn>
            </FadeRight>
          </div>
        </div>
      </ParallaxSection>

      <GradientDivider from={C.white} to="#6F4E37" />

      {/* ── ORDER CTA ──────────────────────────────────────────────────────── */}
      <section
        id="order"
        className="py-20 px-6 text-center overflow-hidden relative"
        style={{ background: "linear-gradient(135deg, #6F4E37 0%, #8B6F47 100%)" }}
      >
        {/* Wipe reveal — màu tối quét từ dưới lên khi section vào viewport */}
        <motion.div
          className="absolute inset-0 origin-bottom pointer-events-none"
          style={{ backgroundColor: "#3A2010" }}
          initial={{ scaleY: 1 }}
          whileInView={{ scaleY: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: EASE }}
        />

        {/* Pattern hình học mờ — diamond grid + dots */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Cg fill='none' stroke='white' stroke-width='0.8' opacity='0.12'%3E%3Crect x='15' y='15' width='30' height='30' transform='rotate(45 30 30)'/%3E%3Ccircle cx='30' cy='30' r='2' fill='white' opacity='0.15'/%3E%3Ccircle cx='0' cy='0' r='1.5' fill='white' opacity='0.1'/%3E%3Ccircle cx='60' cy='0' r='1.5' fill='white' opacity='0.1'/%3E%3Ccircle cx='0' cy='60' r='1.5' fill='white' opacity='0.1'/%3E%3Ccircle cx='60' cy='60' r='1.5' fill='white' opacity='0.1'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
            backgroundRepeat: "repeat",
          }}
        />

        {/* Decorative rings */}
        <motion.div
          className="absolute rounded-full border border-white/10 pointer-events-none"
          style={{ width: 500, height: 500, top: "50%", left: "50%", x: "-50%", y: "-50%" }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.15, 0.4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute rounded-full border border-white/5 pointer-events-none"
          style={{ width: 700, height: 700, top: "50%", left: "50%", x: "-50%", y: "-50%" }}

          animate={{ scale: [1, 1.06, 1], opacity: [0.2, 0.05, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />

        <div className="max-w-3xl mx-auto relative z-10">
          <FadeUp>
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Ready to Order?
            </h2>
          </FadeUp>
          <FadeUp delay={0.12}>
            <p className="text-lg mb-10" style={{ color: C.beige }}>
              Skip the line — order your favorites online for pickup or delivery
            </p>
          </FadeUp>
          <FadeUp delay={0.22}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <PrimaryBtn>Order Online</PrimaryBtn>
              <OutlineBtn
                borderColor={C.white}
                textColor={C.white}
                onClick={() => scrollTo("contact")}
              >
                Visit Us
              </OutlineBtn>
            </div>
          </FadeUp>
        </div>
      </section>

      <GradientDivider from="#8B6F47" to={C.cream} />

      {/* ── TESTIMONIALS ──────────────────────────────────────────────────── */}
      <ParallaxSection
        id="testimonials"
        className="py-20 px-6 md:px-10"
        style={{ backgroundColor: C.cream }}
        speed={0.08}
      >
        {/* Pattern tách cà phê + hạt cà phê mờ lặp lại */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cg fill='none' stroke='%236F4E37' stroke-width='1' opacity='0.10'%3E%3Ccircle cx='30' cy='30' r='18'/%3E%3Ccircle cx='30' cy='30' r='12'/%3E%3Ccircle cx='30' cy='30' r='5'/%3E%3Cpath d='M48 26 Q58 26 58 30 Q58 34 48 34' stroke-width='2'/%3E%3Cpath d='M26 28 Q28 24 30 28 Q32 24 34 28 Q32 34 30 36 Q28 34 26 28Z' opacity='0.5'/%3E%3Ccircle cx='90' cy='90' r='18'/%3E%3Ccircle cx='90' cy='90' r='12'/%3E%3Ccircle cx='90' cy='90' r='5'/%3E%3Cpath d='M108 86 Q118 86 118 90 Q118 94 108 94' stroke-width='2'/%3E%3Cellipse cx='70' cy='20' rx='5' ry='8' transform='rotate(30 70 20)'/%3E%3Cline x1='70' y1='12' x2='70' y2='28' transform='rotate(30 70 20)'/%3E%3Cellipse cx='15' cy='80' rx='4' ry='7' transform='rotate(-20 15 80)'/%3E%3Cline x1='15' y1='73' x2='15' y2='87' transform='rotate(-20 15 80)'/%3E%3Cellipse cx='100' cy='45' rx='4' ry='7' transform='rotate(45 100 45)'/%3E%3Cline x1='100' y1='38' x2='100' y2='52' transform='rotate(45 100 45)'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "120px 120px",
            backgroundRepeat: "repeat",
          }}
        />
        <div className="max-w-7xl mx-auto">
          <FadeUp className="text-center mb-12">
            <h2
              className="text-4xl md:text-5xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: C.dark }}
            >
              Khách Hàng Nói Gì
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <FadeUp key={i} delay={i * 0.13}>
                <TiltCard className="h-full">
                  <motion.div
                    className="bg-white rounded-xl p-7 flex flex-col h-full"
                    style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.07)" }}
                    whileHover={{ boxShadow: "0 20px 50px rgba(0,0,0,0.15)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  >
                  <Stars count={t.stars} />
                  <p
                    className="mt-5 flex-1 italic leading-relaxed text-base"
                    style={{ color: C.dark, lineHeight: 1.75 }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div
                    className="mt-6 pt-5 border-t"
                    style={{ borderColor: "rgba(111,78,55,0.12)" }}
                  >
                    <p className="text-[15px] font-bold" style={{ color: C.brown }}>
                      {t.name}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: C.beige }}>
                      {t.title}
                    </p>
                  </div>
                  </motion.div>
                </TiltCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </ParallaxSection>

      <GradientDivider from={C.cream} to={C.white} />

      {/* ── LOCATION & CONTACT ──────────────────────────────────────────────── */}
      <section
        id="contact"
        className="py-20 px-6 md:px-10 relative overflow-hidden"
        style={{ backgroundColor: C.white }}
      >
        {/* Pattern đường cong steam mờ */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill='none' stroke='%236F4E37' stroke-width='1' opacity='0.08'%3E%3Cpath d='M20 80 Q25 70 20 60 Q15 50 20 40'/%3E%3Cpath d='M35 80 Q40 68 35 56 Q30 44 35 32'/%3E%3Cpath d='M50 80 Q55 70 50 60 Q45 50 50 40'/%3E%3Cpath d='M65 80 Q70 68 65 56 Q60 44 65 32'/%3E%3Cpath d='M80 80 Q85 70 80 60 Q75 50 80 40'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "100px 100px",
            backgroundRepeat: "repeat",
          }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            {/* Map */}
            <FadeLeft>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4745!2d106.6943!3d10.7697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f3e7a0b9c5f%3A0x1234abcd!2s371B%20Ph%E1%BA%A1m%20Ng%C5%A9%20L%C3%A3o%2C%20B%E1%BA%BFn%20Th%C3%A0nh%2C%20Qu%E1%BA%ADn%201%2C%20H%E1%BB%93%20Ch%C3%AD%20Minh!5e0!3m2!1svi!2svn!4v1718400000000!5m2!1svi!2svn"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: 12 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vị trí Coffee House"
              />
            </FadeLeft>

            {/* Contact info */}
            <FadeRight delay={0.1}>
              <h2
                className="text-3xl md:text-4xl font-bold mb-8"
                style={{ fontFamily: "'Playfair Display', serif", color: C.dark }}
              >
                Tìm Chúng Tôi
              </h2>
              <div className="space-y-5">
                {[
                  {
                    Icon: MapPin,
                    content: (
                      <span>
                        371B Phạm Ngũ Lão<br />Bến Thành, Quận 1, TP. Hồ Chí Minh
                      </span>
                    ),
                  },
                  {
                    Icon: Phone,
                    content: (
                      <a href="tel:+84901234567" style={{ color: C.gold }} className="hover:underline">
                        +84 90 123 4567
                      </a>
                    ),
                  },
                  {
                    Icon: Mail,
                    content: (
                      <a href="mailto:xinchaocafe@gmail.com" style={{ color: C.gold }} className="hover:underline">
                        xinchaocafe@gmail.com
                      </a>
                    ),
                  },
                  {
                    Icon: Clock,
                    content: (
                      <span>Thứ 2 – Thứ 6: 7:00 – 20:00 &nbsp;·&nbsp; T7 – CN: 8:00 – 21:00</span>
                    ),
                  },
                ].map(({ Icon, content }, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
                  >
                    <motion.span
                      whileHover={{ rotate: 15, scale: 1.2 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Icon size={20} style={{ color: C.gold, flexShrink: 0, marginTop: 2 }} />
                    </motion.span>
                    <p style={{ color: C.dark, fontSize: 16, lineHeight: 1.6 }}>{content}</p>
                  </motion.div>
                ))}
              </div>

              <p
                className="mt-8 mb-4 text-sm font-bold uppercase tracking-widest"
                style={{ color: C.brown }}
              >
                Theo Dõi Chúng Tôi
              </p>
              <div className="flex items-center gap-4">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <motion.button
                    key={i}
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: C.gold, color: C.dark }}
                    aria-label={["Instagram", "Facebook", "Twitter"][i]}
                    whileHover={{ scale: 1.15, rotate: 8, backgroundColor: C.brown, color: C.white }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.1, type: "spring", stiffness: 300 }}
                  >
                    <Icon size={18} />
                  </motion.button>
                ))}
              </div>
            </FadeRight>
          </div>
        </div>
      </section>

      <GradientDivider from={C.white} to="#2C2C2C" />

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer className="py-14 px-6 md:px-10" style={{ backgroundColor: C.footer }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
            {/* Col 1 — Brand */}
            <FadeUp>
              <motion.p
                className="text-xl font-bold mb-3"
                style={{ fontFamily: "'Playfair Display', serif", color: C.gold }}
                whileHover={{ letterSpacing: "0.08em" }}
                transition={{ duration: 0.3 }}
              >
                COFFEE HOUSE
              </motion.p>
              <p style={{ color: C.beige, fontSize: 14, lineHeight: 1.7 }}>
                Nơi mỗi ly cà phê là một câu chuyện đang chờ được kể.
              </p>
            </FadeUp>

            {/* Col 2 — Liên Kết Nhanh */}
            <FadeUp delay={0.08}>
              <p className="text-sm font-bold uppercase tracking-widest mb-5" style={{ color: C.white }}>
                Liên Kết Nhanh
              </p>
              <ul className="space-y-3">
                {["Thực Đơn", "Về Chúng Tôi", "Đặt Hàng Online", "Liên Hệ"].map((l, i) => (
                  <motion.li key={l} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.07 }}>
                    <motion.button
                      className="text-sm"
                      style={{ color: C.beige }}
                      whileHover={{ color: C.gold, x: 4 }}
                      transition={{ duration: 0.2 }}
                    >
                      {l}
                    </motion.button>
                  </motion.li>
                ))}
              </ul>
            </FadeUp>

            {/* Col 3 — Pháp Lý */}
            <FadeUp delay={0.16}>
              <p className="text-sm font-bold uppercase tracking-widest mb-5" style={{ color: C.white }}>
                Pháp Lý
              </p>
              <ul className="space-y-3">
                {["Chính Sách Bảo Mật", "Điều Khoản Dịch Vụ", "Hỗ Trợ Tiếp Cận"].map((l, i) => (
                  <motion.li key={l} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.07 }}>
                    <motion.button
                      className="text-sm"
                      style={{ color: C.beige }}
                      whileHover={{ color: C.gold, x: 4 }}
                      transition={{ duration: 0.2 }}
                    >
                      {l}
                    </motion.button>
                  </motion.li>
                ))}
              </ul>
            </FadeUp>

            {/* Col 4 — Subscribe */}
            <FadeUp delay={0.24}>
              <p className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: C.white }}>
                Luôn Cập Nhật
              </p>
              <p className="text-[13px] mb-4" style={{ color: C.beige, lineHeight: 1.6 }}>
                Nhận thông tin về các mẻ rang mới và đặc sản theo mùa.
              </p>
              <AnimatePresence mode="wait">
                {subscribed ? (
                  <motion.p
                    key="thanks"
                    className="text-sm font-semibold"
                    style={{ color: C.gold }}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    ✓ Cảm ơn — bạn đã đăng ký!
                  </motion.p>
                ) : (
                  <motion.div
                    key="form"
                    className="flex flex-col gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <input
                      type="email"
                      placeholder="Địa chỉ email của bạn"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-md text-sm outline-none focus:ring-1 focus:ring-[#D4AF37]"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.08)",
                        border: "1px solid rgba(255,255,255,0.2)",
                        color: C.white,
                      }}
                    />
                    <motion.button
                      onClick={() => { if (email) setSubscribed(true); }}
                      className="w-full py-2.5 rounded-md text-sm font-bold uppercase tracking-wide"
                      style={{ backgroundColor: C.gold, color: C.dark }}
                      whileHover={{ scale: 1.03, opacity: 0.9 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Đăng Ký
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </FadeUp>
          </div>

          <div
            className="pt-8 flex flex-col md:flex-row items-center justify-between gap-3 border-t"
            style={{ borderColor: "rgba(255,255,255,0.1)" }}
          >
            <p style={{ color: "#888888", fontSize: 12 }}>
              © 2024 Coffee House. Bảo lưu mọi quyền.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <motion.button
                  key={i}
                  style={{ color: "#888888" }}
                  whileHover={{ color: C.gold, scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Icon size={16} />
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── Artboard wrapper ─────────────────────────────────────────────────────────

type Breakpoint = "desktop" | "tablet" | "mobile";

const BREAKPOINTS: { key: Breakpoint; label: string; width: number; scale: number }[] = [
  { key: "desktop", label: "Desktop · 1440px", width: 1440, scale: 0.42 },
  { key: "tablet", label: "Tablet · 768px", width: 768, scale: 0.55 },
  { key: "mobile", label: "Mobile · 375px", width: 375, scale: 0.7 },
];

function ArtboardFrame({ label, width, scale }: { label: string; width: number; scale: number }) {
  return (
    <motion.div
      className="flex flex-col items-center shrink-0"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: "#888", fontFamily: "Inter, sans-serif" }}>
        {label}
      </p>
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          width: width * scale,
          height: 780,
          border: "2px solid rgba(111,78,55,0.25)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
          position: "relative",
          backgroundColor: "#FFFDD0",
        }}
      >
        <div
          style={{
            width,
            height: 780 / scale,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            pointerEvents: "auto",
          }}
        >
          <CoffeeHouseSite />
        </div>
      </div>
    </motion.div>
  );
}

// ─── App entry ───────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState<"mockup" | "live">("live");
  const [activeArtboard, setActiveArtboard] = useState<Breakpoint>("desktop");
  const [loading, setLoading] = useState(true);
  const [show404, setShow404] = useState(() => {
    const p = window.location.pathname;
    return p !== "/" && p !== "" && p !== "/index.html";
  });

  return (
    <DarkModeProvider>
      <CartProvider>
        <ToastProvider>
          <AnimatePresence mode="wait">
            {show404 ? (
              <Page404 key="404" onBack={() => { setShow404(false); window.history.pushState({}, "", "/"); }} />
            ) : loading ? (
              <LoadingScreen key="loader" onDone={() => setLoading(false)} />
            ) : (
              <motion.div key="app" className="min-h-screen"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                <AppInner view={view} setView={setView} activeArtboard={activeArtboard} setActiveArtboard={setActiveArtboard} />
              </motion.div>
            )}
          </AnimatePresence>
        </ToastProvider>
      </CartProvider>
    </DarkModeProvider>
  );
}

function AppInner({ view, setView, activeArtboard, setActiveArtboard }: {
  view: "mockup" | "live";
  setView: (v: "mockup" | "live") => void;
  activeArtboard: Breakpoint;
  setActiveArtboard: (b: Breakpoint) => void;
}) {
  const { dark } = useDark();
  return (
    <div className="min-h-screen" style={{ backgroundColor: view === "mockup" ? "#1A1614" : dark ? "#120A06" : C.cream, transition: "background-color 0.4s" }}>
      {/* Top control bar */}
      <div
        className="sticky top-0 z-[100] flex items-center justify-between px-6 py-3 border-b"
        style={{
          backgroundColor: view === "mockup" ? "#111" : dark ? "#1A0F0A" : "#FFFDD0",
          borderColor: view === "mockup" ? "rgba(255,255,255,0.08)" : "rgba(111,78,55,0.15)",
          transition: "background-color 0.4s",
        }}
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold uppercase tracking-widest" style={{ fontFamily: "'Playfair Display', serif", color: view === "mockup" ? C.gold : C.brown }}>
            COFFEE HOUSE
          </span>
          <span className="ml-2 text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded" style={{ backgroundColor: view === "mockup" ? "#2A2A2A" : "#F0E8D0", color: "#888" }}>
            Xem Trước Thiết Kế
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex rounded-lg overflow-hidden border" style={{ borderColor: view === "mockup" ? "rgba(255,255,255,0.12)" : "rgba(111,78,55,0.2)" }}>
            {(["live", "mockup"] as const).map((m) => (
              <motion.button
                key={m}
                onClick={() => setView(m)}
                className="px-4 py-1.5 text-xs font-semibold uppercase tracking-wide"
                style={{ fontFamily: "Inter, sans-serif", backgroundColor: view === m ? (m === "mockup" ? C.gold : C.brown) : "transparent", color: view === m ? C.dark : view === "mockup" ? "#888" : C.brown }}
                whileHover={{ opacity: 0.85 }}
                whileTap={{ scale: 0.95 }}
              >
                {m === "live" ? "Live" : "Khung Thiết Kế"}
              </motion.button>
            ))}
          </div>

          <AnimatePresence>
            {view === "mockup" && (
              <motion.div
                className="flex rounded-lg overflow-hidden border"
                style={{ borderColor: "rgba(255,255,255,0.12)" }}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
              >
                {BREAKPOINTS.map(({ key, label }) => (
                  <motion.button
                    key={key}
                    onClick={() => setActiveArtboard(key)}
                    className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide"
                    style={{ fontFamily: "Inter, sans-serif", backgroundColor: activeArtboard === key ? C.gold : "transparent", color: activeArtboard === key ? C.dark : "#888" }}
                    whileHover={{ opacity: 0.85 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {view === "live" ? (
          <motion.div
            key="live"
            className="h-[calc(100vh-52px)] overflow-y-auto"
            style={{ scrollbarWidth: "none" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <style>{`div::-webkit-scrollbar{display:none}`}</style>
            <CoffeeHouseSite />
          </motion.div>
        ) : (
          <motion.div
            key="mockup"
            className="flex gap-16 items-start justify-start overflow-auto p-12"
            style={{ minHeight: "calc(100vh - 52px)", scrollbarWidth: "thin" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {BREAKPOINTS.filter((b) => b.key === activeArtboard).map(({ key, label, width, scale }) => (
              <ArtboardFrame key={key} label={label} width={width} scale={scale} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}