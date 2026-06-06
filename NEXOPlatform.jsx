'use client'

import { useState, useEffect } from "react";
import {
  ShoppingCart, Heart, Search, Star, Truck, Shield, Clock,
  Phone, Mail, MapPin, ArrowRight, Zap, TrendingUp, Package, Trash2,
  Plus, Minus, BarChart2, Users, DollarSign, ShoppingBag, ChevronRight,
  Settings, Eye, Tag, Bell, MessageCircle, Check, RefreshCw, Filter,
  Home, AlertTriangle, Instagram, Facebook, Twitter, Copy, Lock,
  ChevronLeft, CreditCard, X, Menu, User
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

// ═══════════════════════════════════════════════════════════
//  NEXO · SMART COMMERCE · ANGOLA 2026
// ═══════════════════════════════════════════════════════════
const O  = "#FF6A00";
const BK = "#0A0A0A";
const fmt  = (n) => `Kz\u00A0${Number(n).toLocaleString("pt-AO")}`;
const disc = (p, op) => (op ? Math.round((1 - p / op) * 100) : 0);

const ADMIN_PASSWORD = "nexo2026";
const DELIVERY_FEE   = 1000; // Kz

// ─── DATA ────────────────────────────────────────────────
const CATS = [
  { id:"calcados",         n:"Calçados",          ic:"👟", cnt:48,  clr:"#FF6A00" },
  { id:"roupas",           n:"Roupas",            ic:"👗", cnt:124, clr:"#7C3AED" },
  { id:"cosmeticos",       n:"Cosméticos",        ic:"💄", cnt:67,  clr:"#DB2777" },
  { id:"bijuterias",       n:"Bijuterias",        ic:"💍", cnt:35,  clr:"#D97706" },
  { id:"acessorios",       n:"Acessórios",        ic:"👜", cnt:82,  clr:"#059669" },
  { id:"eletronicos",      n:"Electrónicos",      ic:"📱", cnt:93,  clr:"#0EA5E9" },
  { id:"eletrodomesticos", n:"Electrodomésticos", ic:"🏠", cnt:44,  clr:"#6366F1" },
  { id:"casa",             n:"Para a Casa",       ic:"🛋️", cnt:56,  clr:"#0891B2" },
  { id:"beleza",           n:"Beleza",            ic:"✨", cnt:78,  clr:"#E11D48" },
  { id:"diversos",         n:"Artigos Diversos",  ic:"🎁", cnt:29,  clr:"#8B5CF6" },
];

const PRODS = [
  { id:1,  n:"Samsung Galaxy A55 5G",       cat:"eletronicos",      p:285000, op:340000, r:4.9, rc:124, b:"NOVO",         bg:"linear-gradient(135deg,#0F2027,#2C5364)", em:"📱", sold:342, stk:15 },
  { id:2,  n:"Airbuds Pro Max Wireless",    cat:"eletronicos",      p:95000,  op:130000, r:4.7, rc:188, b:"PROMOÇÃO",     bg:"linear-gradient(135deg,#141E30,#243B55)", em:"🎧", sold:567, stk:28 },
  { id:3,  n:"Smartwatch GT4 Active",       cat:"eletronicos",      p:195000, op:230000, r:4.8, rc:78,  b:"DESTAQUE",     bg:"linear-gradient(135deg,#1a1a1a,#2d2d2d)", em:"⌚", sold:234, stk:9  },
  { id:4,  n:"Ténis Air Max Premium 270",   cat:"calcados",         p:45000,  op:65000,  r:4.8, rc:124, b:"MAIS VENDIDO", bg:"linear-gradient(135deg,#FF6A00,#EE0979)", em:"👟", sold:891, stk:22 },
  { id:5,  n:"Sandálias Comfort Luxury",    cat:"calcados",         p:28000,  op:null,   r:4.5, rc:67,  b:null,          bg:"linear-gradient(135deg,#654ea3,#eaafc8)", em:"👡", sold:234, stk:41 },
  { id:6,  n:"Camisa Social Slim Fit",      cat:"roupas",           p:18500,  op:25000,  r:4.6, rc:156, b:null,          bg:"linear-gradient(135deg,#1D2B64,#F8CDDA)", em:"👔", sold:456, stk:67 },
  { id:7,  n:"Vestido Noite Elegance",      cat:"roupas",           p:42000,  op:60000,  r:4.8, rc:112, b:"MAIS VENDIDO", bg:"linear-gradient(135deg,#4A0080,#9B59B6)", em:"👗", sold:678, stk:12 },
  { id:8,  n:"Perfume La Rose 100ml",       cat:"cosmeticos",       p:85000,  op:120000, r:4.7, rc:67,  b:"PROMOÇÃO",    bg:"linear-gradient(135deg,#FF758C,#FF7EB3)", em:"🌹", sold:345, stk:18 },
  { id:9,  n:"Kit Skincare Luxury Pro",     cat:"beleza",           p:62000,  op:89000,  r:4.9, rc:201, b:"PROMOÇÃO",    bg:"linear-gradient(135deg,#F093FB,#F5576C)", em:"🧴", sold:423, stk:31 },
  { id:10, n:"Colar Ouro 18K Premium",      cat:"bijuterias",       p:150000, op:null,   r:5.0, rc:43,  b:"PREMIUM",     bg:"linear-gradient(135deg,#F7971E,#FFD200)", em:"✨", sold:127, stk:5  },
  { id:11, n:"Carteira Couro Genuíno",      cat:"acessorios",       p:28000,  op:38000,  r:4.5, rc:93,  b:null,          bg:"linear-gradient(135deg,#8B4513,#D2691E)", em:"💼", sold:312, stk:44 },
  { id:12, n:"Máquina Café Expresso Pro",   cat:"eletrodomesticos", p:175000, op:null,   r:4.7, rc:55,  b:"NOVO",        bg:"linear-gradient(135deg,#1B1B1B,#555555)", em:"☕", sold:89,  stk:7  },
  { id:13, n:"Jogo Cama Silk Luxury",       cat:"casa",             p:55000,  op:75000,  r:4.6, rc:67,  b:null,          bg:"linear-gradient(135deg,#2980b9,#6dd5fa)", em:"🛏️", sold:189, stk:23 },
  { id:14, n:"Pulseira Prata Elegance",     cat:"bijuterias",       p:48000,  op:65000,  r:4.6, rc:89,  b:null,          bg:"linear-gradient(135deg,#B8C6DB,#8e9eab)", em:"💫", sold:234, stk:19 },
  { id:15, n:"Mochila Urbana Explorer Pro", cat:"diversos",         p:35000,  op:48000,  r:4.7, rc:134, b:"MAIS VENDIDO", bg:"linear-gradient(135deg,#4facfe,#00f2fe)", em:"🎒", sold:567, stk:38 },
  { id:16, n:"Óculos Sol Premium UV400",    cat:"acessorios",       p:38000,  op:55000,  r:4.7, rc:112, b:"DESTAQUE",    bg:"linear-gradient(135deg,#000428,#004e92)", em:"🕶️", sold:378, stk:27 },
  { id:17, n:"Calças Cargo Urban Style",    cat:"roupas",           p:32000,  op:42000,  r:4.4, rc:78,  b:null,          bg:"linear-gradient(135deg,#485563,#29323c)", em:"👖", sold:289, stk:34 },
  { id:18, n:"Mixer Profissional 1000W",    cat:"eletrodomesticos", p:85000,  op:110000, r:4.6, rc:44,  b:"PROMOÇÃO",    bg:"linear-gradient(135deg,#6a11cb,#2575fc)", em:"🥤", sold:156, stk:12 },
];

const REVIEWS = [
  { nm:"Maria Santos",  city:"Luanda",   r:5, txt:"Excelente serviço! Recebi em 24h. Qualidade incrível. Já é a minha loja favorita em Angola!",  d:"2 dias atrás",  av:"👩" },
  { nm:"João Ferreira", city:"Luanda",   r:5, txt:"Plataforma muito fácil. Pagamento rápido e entrega no prazo. Super recomendo!",                  d:"5 dias atrás",  av:"👨" },
  { nm:"Ana Oliveira",  city:"Benguela", r:5, txt:"Primeiro pedido e adorei. Produtos bem embalados, suporte fantástico. Voltarei sempre!",         d:"1 semana",      av:"👩‍🦰" },
  { nm:"Carlos Mendes", city:"Luanda",   r:5, txt:"A NEXO superou as minhas expectativas. Qualidade premium a preços justos. Nota 10!",             d:"2 semanas",     av:"🧑" },
];

const DEMO_ORDERS = [
  { id:"#NX-0004", cl:"Maria Santos",  phone:"923 456 789", address:"Rua 5, Maianga, Luanda",    it:3, tot:185000, st:"entregue",    dt:"05/06", pm:"Express"  },
  { id:"#NX-0003", cl:"João Ferreira", phone:"912 345 678", address:"Av. Lenin, Luanda",          it:1, tot:285000, st:"enviado",     dt:"05/06", pm:"Cartão"   },
  { id:"#NX-0002", cl:"Ana Oliveira",  phone:"934 567 890", address:"Bairro Talatona, Luanda",    it:2, tot:95000,  st:"processando", dt:"04/06", pm:"Transf."  },
  { id:"#NX-0001", cl:"Carlos Mendes", phone:"926 789 012", address:"Kilamba, Luanda",            it:4, tot:325000, st:"entregue",    dt:"04/06", pm:"Express"  },
];

const REV_DATA = [
  { m:"Jan", r:1.25, o:145 }, { m:"Fev", r:1.85, o:210 },
  { m:"Mar", r:1.42, o:178 }, { m:"Abr", r:2.10, o:267 },
  { m:"Mai", r:2.85, o:334 }, { m:"Jun", r:3.20, o:412 },
];
const PIE_DATA = [
  { name:"Electrónicos", v:35, c:"#0EA5E9" }, { name:"Roupas",  v:22, c:"#FF6A00" },
  { name:"Calçados",     v:18, c:"#10B981" }, { name:"Cosméticos", v:12, c:"#DB2777" },
  { name:"Outros",       v:13, c:"#8B5CF6" },
];

// ─── NEXO OFFICIAL SVG LOGO ──────────────────────────────
const NEXOLogoMark = ({ h = 36 }) => (
  <svg height={h} viewBox="0 0 70 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="23,2 67,2 47,78 3,78" fill="#FF6A00"/>
    <rect x="47" y="2" width="20" height="76" fill="#FF6A00"/>
    <rect x="3"  y="2" width="20" height="76" fill="#0D0D0D"/>
    <rect x="47" y="2" width="20" height="16" fill="#0D0D0D"/>
  </svg>
);
const NEXOLogo = ({ h = 36, dark = true }) => (
  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
    <NEXOLogoMark h={h} />
    <div style={{ fontFamily:"'Arial Black','Helvetica Neue',sans-serif", fontWeight:900,
      fontSize:h * 0.72, letterSpacing:-1, lineHeight:1,
      color: dark ? "#0D0D0D" : "#FFFFFF", userSelect:"none" }}>
      NEXO<span style={{ color:"#FF6A00" }}>.</span>
    </div>
  </div>
);

// ─── MICRO-COMPONENTS ────────────────────────────────────
const Stars = ({ n = 5, size = 11 }) => (
  <div style={{ display:"flex", gap:2 }}>
    {[1,2,3,4,5].map(i => (
      <Star key={i} size={size}
        style={{ fill: i <= Math.round(n) ? O : "none", color: i <= Math.round(n) ? O : "#D1D5DB" }} />
    ))}
  </div>
);
const Bdg = ({ t }) => {
  const m = { NOVO:"#10B981", "PROMOÇÃO":O, DESTAQUE:"#7C3AED", "MAIS VENDIDO":"#EF4444", PREMIUM:"#D97706" };
  return t ? <span style={{ background:m[t]||O, color:"#fff", fontSize:9, fontWeight:700,
    padding:"2px 8px", borderRadius:4, letterSpacing:0.5, fontFamily:"'DM Sans',sans-serif" }}>{t}</span> : null;
};
const StBdg = ({ s }) => {
  const m = {
    entregue:    { bg:"#D1FAE5", c:"#065F46", l:"Entregue"   },
    enviado:     { bg:"#DBEAFE", c:"#1E40AF", l:"Enviado"    },
    processando: { bg:"#FEF3C7", c:"#92400E", l:"Processando"},
    cancelado:   { bg:"#FEE2E2", c:"#991B1B", l:"Cancelado"  },
  };
  const x = m[s] || m.processando;
  return <span style={{ background:x.bg, color:x.c, fontSize:11, fontWeight:600,
    padding:"3px 10px", borderRadius:20, fontFamily:"'DM Sans',sans-serif" }}>{x.l}</span>;
};
const SectionHead = ({ tag, title, sub, light = false }) => (
  <div style={{ textAlign:"center", marginBottom:48 }}>
    <span style={{ background: light ? "rgba(255,106,0,0.15)" : "rgba(255,106,0,0.1)",
      color:O, fontSize:11, fontWeight:700, padding:"4px 14px", borderRadius:20,
      letterSpacing:1, textTransform:"uppercase", fontFamily:"'DM Sans',sans-serif" }}>{tag}</span>
    <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(26px,4vw,40px)", fontWeight:800,
      color: light ? "#fff" : "#0A0A0A", marginTop:12, marginBottom:10, lineHeight:1.2 }}>{title}</h2>
    {sub && <p style={{ color: light ? "rgba(255,255,255,0.6)" : "#888", fontSize:16,
      fontFamily:"'DM Sans',sans-serif", maxWidth:480, margin:"0 auto" }}>{sub}</p>}
  </div>
);

// Product card
const PCard = ({ prod, onAdd, isWished, onWish }) => {
  const [hov, setHov] = useState(false);
  const d = disc(prod.p, prod.op);
  const catName = CATS.find(c => c.id === prod.cat)?.n || "";
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background:"#fff", borderRadius:16, overflow:"hidden", cursor:"pointer",
        transform: hov ? "translateY(-6px)" : "none",
        boxShadow: hov ? "0 20px 60px rgba(0,0,0,0.13)" : "0 4px 20px rgba(0,0,0,0.07)",
        transition:"all 0.3s ease", fontFamily:"'DM Sans',sans-serif" }}>
      <div style={{ height:190, background:prod.bg, position:"relative",
        display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden" }}>
        <span style={{ fontSize:62, filter:"drop-shadow(0 4px 12px rgba(0,0,0,0.3))" }}>{prod.em}</span>
        <div style={{ position:"absolute", top:10, left:10 }}><Bdg t={prod.b} /></div>
        {d > 0 && <div style={{ position:"absolute", top:10, right:10, background:"#EF4444",
          color:"#fff", fontSize:10, fontWeight:700, padding:"3px 8px", borderRadius:6 }}>-{d}%</div>}
        <button onClick={e => { e.stopPropagation(); onWish(prod.id); }}
          style={{ position:"absolute", bottom:10, right:10,
            background: isWished ? "#FEE2E2" : "rgba(255,255,255,0.9)",
            border:"none", borderRadius:"50%", width:34, height:34,
            display:"flex", alignItems:"center", justifyContent:"center",
            cursor:"pointer", transition:"all 0.3s", boxShadow:"0 2px 8px rgba(0,0,0,0.2)" }}>
          <Heart size={15} style={{ fill: isWished ? "#EF4444":"none", color: isWished ? "#EF4444":"#555" }} />
        </button>
        <div style={{ position:"absolute", bottom:0, left:0, right:0,
          background:"linear-gradient(to top,rgba(0,0,0,0.85),transparent)",
          padding:"30px 12px 12px",
          opacity: hov ? 1 : 0, transform: hov ? "translateY(0)" : "translateY(12px)",
          transition:"all 0.3s ease" }}>
          <button onClick={e => { e.stopPropagation(); onAdd(prod); }}
            style={{ width:"100%", background:O, color:"#fff", border:"none", borderRadius:8,
              padding:"9px 0", fontWeight:600, cursor:"pointer", fontSize:13,
              fontFamily:"'DM Sans',sans-serif" }}>
            🛒 Adicionar ao Carrinho
          </button>
        </div>
      </div>
      <div style={{ padding:"14px 14px 16px" }}>
        <p style={{ fontSize:11, color:"#888", marginBottom:3, textTransform:"uppercase", letterSpacing:0.5 }}>{catName}</p>
        <h4 style={{ fontSize:14, fontWeight:600, color:"#111", marginBottom:7, lineHeight:1.35, minHeight:38 }}>{prod.n}</h4>
        <div style={{ display:"flex", alignItems:"center", gap:5, marginBottom:8 }}>
          <Stars n={prod.r} /><span style={{ fontSize:11, color:"#888" }}>{prod.r} ({prod.rc})</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5 }}>
          <span style={{ fontSize:17, fontWeight:700, color:O, fontFamily:"'Syne',sans-serif" }}>{fmt(prod.p)}</span>
          {prod.op && <span style={{ fontSize:12, color:"#bbb", textDecoration:"line-through" }}>{fmt(prod.op)}</span>}
        </div>
        <p style={{ fontSize:11, color: prod.stk<=10 ? "#EF4444":"#888" }}>
          {prod.stk<=10 ? `⚠️ Apenas ${prod.stk} em stock!` : `${prod.sold.toLocaleString()} vendidos`}
        </p>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
//  MAIN COMPONENT
// ═══════════════════════════════════════════════════════════
export default function NEXOPlatform() {

  // ── Core state ──
  const [view,       setView]       = useState("home");
  const [cart,       setCart]       = useState([]);
  const [wishlist,   setWishlist]   = useState([]);
  const [cartOpen,   setCartOpen]   = useState(false);
  const [filterCat,  setFilterCat]  = useState("all");
  const [sortBy,     setSortBy]     = useState("destaque");
  const [toast,      setToast]      = useState(null);
  const [time,       setTime]       = useState({ h:3, m:47, s:22 });
  const [adminTab,   setAdminTab]   = useState("dashboard");
  const [newsletter, setNewsletter] = useState("");
  const [nlDone,     setNlDone]     = useState(false);
  const [searchQ,    setSearchQ]    = useState("");

  // ── Checkout state (guest – sem conta) ──
  const [ckStep,  setCkStep]  = useState(1);  // 1=info 2=pagamento 3=resumo
  const [guest,   setGuest]   = useState({ name:"", phone:"", street:"", neighborhood:"", notes:"" });
  const [payMth,  setPayMth]  = useState("EXPRESS");
  const [lastOrder, setLastOrder] = useState(null);

  // ── Admin state ──
  const [adminOk,  setAdminOk]  = useState(false);
  const [adminPwd, setAdminPwd] = useState("");
  const [adminErr, setAdminErr] = useState("");
  const [orders,   setOrders]   = useState(DEMO_ORDERS);

  // ── Share / links ──
  const [copied, setCopied] = useState(null);

  // ── Effects ──
  useEffect(() => {
    const l = document.createElement("link");
    l.href = "https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap";
    l.rel = "stylesheet"; document.head.appendChild(l);
    return () => { try { document.head.removeChild(l); } catch{} };
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setTime(p => {
        let { h, m, s } = p;
        if (--s < 0) { s = 59; if (--m < 0) { m = 59; if (--h < 0) h = 23; } }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  // Load saved orders from storage
  useEffect(() => {
    (async () => {
      try {
        const _raw = localStorage.getItem("nexo_orders");
        if (_raw) {
          const parsed = JSON.parse(_raw);
          setOrders([...parsed, ...DEMO_ORDERS]);
        }
      } catch {}
    })();
  }, []);

  // Hash-based routing: URL#admin → ir directo para admin
  useEffect(() => {
    try {
      if (window.location.hash === "#admin") {
        setView("admin");
        setAdminPwd(""); setAdminErr("");
      }
    } catch {}
  }, []);

  // ── Cart helpers ──
  const showToast = (msg, type = "success") => {
    setToast({ msg, type }); setTimeout(() => setToast(null), 3200);
  };
  const addCart = prod => {
    setCart(c => {
      const ex = c.find(x => x.id === prod.id);
      return ex ? c.map(x => x.id === prod.id ? { ...x, qty: x.qty + 1 } : x)
                : [...c, { ...prod, qty: 1 }];
    });
    showToast(`${prod.n} adicionado ao carrinho! 🛒`);
  };
  const removeCart  = id => setCart(c => c.filter(x => x.id !== id));
  const updateQty   = (id, d) => setCart(c => c.map(x => x.id === id ? { ...x, qty: Math.max(1, x.qty + d) } : x));
  const toggleWish  = id => {
    const was = wishlist.includes(id);
    setWishlist(w => was ? w.filter(x => x !== id) : [...w, id]);
    showToast(was ? "Removido dos favoritos" : "Adicionado aos favoritos ❤️");
  };
  const cartTotal = cart.reduce((a, x) => a + x.p * x.qty, 0);
  const cartCount = cart.reduce((a, x) => a + x.qty, 0);

  // ── Checkout helpers ──
  const startCheckout = () => {
    if (!cart.length) return;
    setCartOpen(false); setCkStep(1);
    setGuest({ name:"", phone:"", street:"", neighborhood:"", notes:"" });
    setView("checkout");
  };

  const placeOrder = () => {
    const num = `#NX-${String(orders.length + 1).padStart(4, "0")}`;
    const total = cartTotal + DELIVERY_FEE;
    const o = {
      id:      num,
      cl:      guest.name,
      phone:   guest.phone,
      address: `${guest.street}, ${guest.neighborhood}, Luanda`,
      it:      cart.length,
      tot:     total,
      st:      "processando",
      dt:      new Date().toLocaleDateString("pt-AO").slice(0,5),
      pm:      payMth === "EXPRESS" ? "Express" : payMth === "BANCO" ? "Transf." : "Cartão",
      items:   cart.map(x => ({ name: x.n, qty: x.qty, price: x.p })),
    };
    try {
      try {
        const prev = localStorage.getItem("nexo_orders");
        const arr = prev ? JSON.parse(prev) : [];
        arr.unshift(o);
        localStorage.setItem("nexo_orders", JSON.stringify(arr));
      } catch {}
    setOrders(prev => [o, ...prev]);
    setLastOrder(o);
    setCart([]);
    setView("success");
  };

  // ── Admin login ──
  const tryAdmin = () => {
    if (adminPwd === ADMIN_PASSWORD) {
      setAdminOk(true); setAdminErr(""); setAdminTab("dashboard");
    } else {
      setAdminErr("Palavra-passe incorrecta. Tente novamente.");
    }
  };

  // ── Share / copy link ──
  const copyLink = (type) => {
    try {
      const base = window.location.href.split("#")[0].split("?")[0];
      const storeUrl = base;
      const adminUrl = base + "#admin";

      if (type === "store") {
        navigator.clipboard?.writeText(storeUrl).catch(() => {});
        setCopied("store");
        showToast("Link da loja copiado! Partilha com os teus clientes 🔗");
      } else {
        const txt = adminUrl + "\nSenha de acesso ao painel: nexo2026";
        navigator.clipboard?.writeText(txt).catch(() => {});
        setCopied("admin");
        showToast("Link do admin copiado! Senha: nexo2026 🔐");
      }
    } catch {
      setCopied(type);
      showToast(type === "store" ? "Link da loja copiado! 🔗" : "Link do admin copiado! 🔐");
    }
    setTimeout(() => setCopied(null), 3000);
  };

  // ── Shop filters ──
  const filtered = PRODS.filter(p => {
    if (filterCat !== "all" && p.cat !== filterCat) return false;
    if (searchQ && !p.n.toLowerCase().includes(searchQ.toLowerCase())) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === "preco-asc")  return a.p - b.p;
    if (sortBy === "preco-desc") return b.p - a.p;
    if (sortBy === "avaliacao")  return b.r - a.r;
    if (sortBy === "vendidos")   return b.sold - a.sold;
    return 0;
  });

  // ──────────────────────────────────────────
  //  LINKS BAR (barra de acesso rápido)
  // ──────────────────────────────────────────
  const LinksBar = () => {
    const base = (() => {
      try { return window.location.href.split("#")[0].replace(/\/$/, ""); }
      catch { return "nexo.ao"; }
    })();
    const storeUrl = base;
    const adminUrl = base + "#admin";
    return (
      <div style={{ background:"#0A0A0A", borderBottom:`3px solid ${O}`,
        fontFamily:"'DM Sans',sans-serif" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"8px 20px",
          display:"flex", alignItems:"stretch", gap:0, flexWrap:"wrap" }}>

          {/* ── LOJA (clientes) ── */}
          <div style={{ display:"flex", alignItems:"center", gap:10, flex:1,
            padding:"8px 16px 8px 0", borderRight:"1px solid rgba(255,255,255,0.07)" }}>
            <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
              <div style={{ width:7, height:7, borderRadius:"50%", background:"#10B981",
                boxShadow:"0 0 8px rgba(16,185,129,0.8)" }} />
              <span style={{ color:"#10B981", fontSize:10, fontWeight:700,
                textTransform:"uppercase", letterSpacing:1 }}>Loja — Clientes</span>
            </div>
            <div style={{ flex:1, background:"rgba(255,255,255,0.05)",
              border:"1px solid rgba(255,255,255,0.08)", borderRadius:7,
              padding:"5px 11px", overflow:"hidden" }}>
              <span style={{ color:"rgba(255,255,255,0.65)", fontSize:11,
                fontFamily:"monospace", display:"block",
                overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                {storeUrl}
              </span>
            </div>
            <button onClick={() => copyLink("store")}
              style={{ flexShrink:0, display:"flex", alignItems:"center", gap:5,
                background: copied==="store" ? "rgba(16,185,129,0.25)" : "rgba(16,185,129,0.12)",
                border:"1px solid rgba(16,185,129,0.35)", borderRadius:7,
                padding:"6px 13px", color:"#10B981", fontSize:11, fontWeight:700,
                cursor:"pointer", transition:"all 0.2s", whiteSpace:"nowrap" }}
              onMouseEnter={e => e.currentTarget.style.background="rgba(16,185,129,0.25)"}
              onMouseLeave={e => e.currentTarget.style.background= copied==="store" ? "rgba(16,185,129,0.25)" : "rgba(16,185,129,0.12)"}>
              {copied === "store"
                ? <><Check size={11}/> Copiado!</>
                : <><Copy size={11}/> Copiar</>}
            </button>
          </div>

          {/* ── ADMIN ── */}
          <div style={{ display:"flex", alignItems:"center", gap:10, flex:1, padding:"8px 0 8px 16px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
              <Lock size={10} color={O} />
              <span style={{ color:O, fontSize:10, fontWeight:700,
                textTransform:"uppercase", letterSpacing:1 }}>Admin</span>
            </div>
            <div style={{ flex:1, background:"rgba(255,255,255,0.05)",
              border:`1px solid rgba(255,106,0,0.2)`, borderRadius:7,
              padding:"5px 11px", overflow:"hidden" }}>
              <span style={{ color:"rgba(255,255,255,0.55)", fontSize:11,
                fontFamily:"monospace", display:"block",
                overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                {storeUrl}<span style={{ color:O, fontWeight:700 }}>#admin</span>
              </span>
            </div>
            <button onClick={() => copyLink("admin")}
              style={{ flexShrink:0, display:"flex", alignItems:"center", gap:5,
                background: copied==="admin" ? "rgba(255,106,0,0.25)" : "rgba(255,106,0,0.1)",
                border:`1px solid rgba(255,106,0,0.35)`, borderRadius:7,
                padding:"6px 13px", color:O, fontSize:11, fontWeight:700,
                cursor:"pointer", transition:"all 0.2s", whiteSpace:"nowrap" }}
              onMouseEnter={e => e.currentTarget.style.background="rgba(255,106,0,0.25)"}
              onMouseLeave={e => e.currentTarget.style.background= copied==="admin" ? "rgba(255,106,0,0.25)" : "rgba(255,106,0,0.1)"}>
              {copied === "admin"
                ? <><Check size={11}/> Copiado!</>
                : <><Copy size={11}/> Copiar</>}
            </button>
            <div style={{ flexShrink:0, display:"flex", alignItems:"center", gap:5,
              background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.07)",
              borderRadius:7, padding:"5px 11px" }}>
              <span style={{ fontSize:10, color:"rgba(255,255,255,0.3)" }}>Senha:</span>
              <span style={{ fontSize:12, fontWeight:800, color:O,
                fontFamily:"monospace", letterSpacing:1 }}>nexo2026</span>
            </div>
          </div>

        </div>
      </div>
    );
  };

  // ──────────────────────────────────────────
  //  TOP BAR
  // ──────────────────────────────────────────
  const TopBar = () => (
    <div style={{ background:"#000", color:"rgba(255,255,255,0.75)", fontSize:12,
      padding:"7px 0", fontFamily:"'DM Sans',sans-serif" }}>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 20px",
        display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:6 }}>
        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
          <Truck size={12} color={O} />
          <span>🇦🇴 Entrega ao domicílio em Luanda · Seg–Dom · 08:00–17:00 · <strong style={{ color:O }}>Sem necessidade de conta</strong></span>
        </div>
        <div style={{ display:"flex", gap:14, alignItems:"center" }}>
          <a href="tel:+244936218625" style={{ color:"rgba(255,255,255,0.75)", textDecoration:"none", display:"flex", gap:4, alignItems:"center" }}>
            <Phone size={11} /> +244 936 218 625
          </a>
          <a href="https://wa.me/244936218625" style={{ color:"#25D366", textDecoration:"none", display:"flex", gap:4, alignItems:"center" }}>
            <MessageCircle size={11} /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );

  // ──────────────────────────────────────────
  //  NAVBAR
  // ──────────────────────────────────────────
  const Navbar = () => (
    <nav style={{ background:"#fff", boxShadow:"0 2px 24px rgba(0,0,0,0.08)",
      position:"sticky", top:0, zIndex:30, fontFamily:"'DM Sans',sans-serif" }}>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 20px",
        display:"flex", alignItems:"center", gap:14, height:66 }}>
        <button onClick={() => setView("home")}
          style={{ background:"none", border:"none", cursor:"pointer", flexShrink:0, padding:0 }}>
          <NEXOLogo h={34} dark={true} />
        </button>

        {/* Nav links */}
        <div style={{ display:"flex", gap:2, marginLeft:6 }}>
          {[["Início","home"],["Loja","shop"],["Promoções","shop"],["Contacto","home"]].map(([l,v]) => (
            <button key={l} onClick={() => setView(v)}
              style={{ background:"none", border:"none", cursor:"pointer", fontSize:14, fontWeight:500,
                color: view === v ? O : "#444", padding:"8px 11px", borderRadius:8, transition:"all 0.2s",
                borderBottom: view === v ? `2px solid ${O}` : "2px solid transparent" }}>{l}</button>
          ))}
        </div>

        {/* Search */}
        <div style={{ flex:1, maxWidth:340, position:"relative" }}>
          <input value={searchQ} onChange={e => setSearchQ(e.target.value)}
            onKeyDown={e => e.key === "Enter" && setView("shop")}
            placeholder="Pesquisar produtos..."
            style={{ width:"100%", padding:"9px 16px 9px 36px", borderRadius:24,
              border:"2px solid #F0F0F0", fontSize:13, fontFamily:"'DM Sans',sans-serif",
              outline:"none", background:"#FAFAFA", boxSizing:"border-box", transition:"border 0.2s" }}
            onFocus={e => { e.target.style.borderColor = O; e.target.style.background = "#fff"; }}
            onBlur={e =>  { e.target.style.borderColor = "#F0F0F0"; e.target.style.background = "#FAFAFA"; }}
          />
          <Search size={14} style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#aaa" }} />
        </div>

        {/* Icons */}
        <div style={{ display:"flex", alignItems:"center", gap:6, marginLeft:"auto", flexShrink:0 }}>
          <button title="Favoritos"
            style={{ background:"none", border:"none", cursor:"pointer", position:"relative",
              padding:8, borderRadius:"50%", transition:"background 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.background = "#FFF0E5"}
            onMouseLeave={e => e.currentTarget.style.background = "none"}>
            <Heart size={20} color="#444" />
            {wishlist.length > 0 && <span style={{ position:"absolute", top:2, right:2, background:"#EF4444",
              color:"#fff", fontSize:9, fontWeight:700, width:15, height:15, borderRadius:"50%",
              display:"flex", alignItems:"center", justifyContent:"center" }}>{wishlist.length}</span>}
          </button>
          <button onClick={() => setCartOpen(true)} title="Carrinho"
            style={{ background:"none", border:"none", cursor:"pointer", position:"relative",
              padding:8, borderRadius:"50%", transition:"background 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.background = "#FFF0E5"}
            onMouseLeave={e => e.currentTarget.style.background = "none"}>
            <ShoppingCart size={20} color="#444" />
            {cartCount > 0 && <span style={{ position:"absolute", top:2, right:2, background:O,
              color:"#fff", fontSize:9, fontWeight:700, minWidth:15, height:15, borderRadius:"50%",
              display:"flex", alignItems:"center", justifyContent:"center", padding:"0 3px" }}>{cartCount}</span>}
          </button>
          <button onClick={() => { setView("admin"); if (!adminOk) { setAdminPwd(""); setAdminErr(""); } }}
            style={{ background: view==="admin" ? O : BK, color:"#fff",
              border:"none", cursor:"pointer", padding:"7px 14px", borderRadius:8,
              fontSize:12, fontWeight:600, fontFamily:"'DM Sans',sans-serif",
              transition:"all 0.2s", display:"flex", alignItems:"center", gap:5 }}>
            <Lock size={13} /> Admin
          </button>
        </div>
      </div>
    </nav>
  );

  // ──────────────────────────────────────────
  //  CART SIDEBAR
  // ──────────────────────────────────────────
  const CartSidebar = () => (
    <>
      {cartOpen && <div onClick={() => setCartOpen(false)}
        style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", zIndex:40 }} />}
      <div style={{ position:"fixed", right:0, top:0, height:"100vh", width:420, maxWidth:"100vw",
        background:"#fff", zIndex:50, boxShadow:"-20px 0 80px rgba(0,0,0,0.18)",
        transform: cartOpen ? "translateX(0)" : "translateX(100%)",
        transition:"transform 0.4s cubic-bezier(0.4,0,0.2,1)",
        display:"flex", flexDirection:"column", fontFamily:"'DM Sans',sans-serif" }}>
        <div style={{ padding:"20px 24px", borderBottom:"1px solid #F0F0F0",
          display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:20, fontWeight:700, color:"#0A0A0A" }}>Carrinho</h3>
            <p style={{ fontSize:13, color:"#888", marginTop:2 }}>{cartCount} produto{cartCount!==1?"s":""}</p>
          </div>
          <button onClick={() => setCartOpen(false)}
            style={{ background:"#F5F5F5", border:"none", cursor:"pointer", width:36, height:36,
              borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <X size={16} color="#555" />
          </button>
        </div>
        <div style={{ flex:1, overflowY:"auto", padding:"16px 24px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign:"center", padding:"60px 0", color:"#aaa" }}>
              <ShoppingCart size={48} color="#e0e0e0" style={{ margin:"0 auto 16px" }} />
              <p style={{ fontSize:15, fontWeight:500 }}>Carrinho vazio</p>
              <button onClick={() => { setCartOpen(false); setView("shop"); }}
                style={{ marginTop:20, background:O, color:"#fff", border:"none",
                  padding:"10px 24px", borderRadius:8, cursor:"pointer", fontWeight:600, fontSize:14 }}>
                Ir para a Loja
              </button>
            </div>
          ) : cart.map(item => (
            <div key={item.id} style={{ display:"flex", gap:12, marginBottom:14, padding:12,
              background:"#FAFAFA", borderRadius:12, alignItems:"center" }}>
              <div style={{ width:52, height:52, borderRadius:10, background:item.bg,
                display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, fontSize:22 }}>{item.em}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <p style={{ fontSize:13, fontWeight:600, color:"#111", marginBottom:3,
                  overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{item.n}</p>
                <p style={{ fontSize:14, fontWeight:700, color:O }}>{fmt(item.p)}</p>
              </div>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:5 }}>
                <div style={{ display:"flex", alignItems:"center", gap:5, background:"#fff",
                  borderRadius:8, padding:"3px 7px", border:"1px solid #E5E7EB" }}>
                  <button onClick={() => updateQty(item.id, -1)}
                    style={{ background:"none", border:"none", cursor:"pointer", padding:2, color:"#666", display:"flex" }}>
                    <Minus size={13} />
                  </button>
                  <span style={{ fontSize:14, fontWeight:600, minWidth:18, textAlign:"center" }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)}
                    style={{ background:"none", border:"none", cursor:"pointer", padding:2, color:"#666", display:"flex" }}>
                    <Plus size={13} />
                  </button>
                </div>
                <button onClick={() => removeCart(item.id)}
                  style={{ background:"none", border:"none", cursor:"pointer", color:"#EF4444", display:"flex" }}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div style={{ padding:"20px 24px", borderTop:"1px solid #F0F0F0" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
              <span style={{ color:"#888", fontSize:14 }}>Subtotal</span>
              <span style={{ fontWeight:600 }}>{fmt(cartTotal)}</span>
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
              <span style={{ color:"#888", fontSize:14 }}>Entrega (Luanda)</span>
              <span style={{ fontWeight:600, color:"#555" }}>{fmt(DELIVERY_FEE)}</span>
            </div>
            <div style={{ height:1, background:"#F0F0F0", margin:"10px 0" }} />
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
              <span style={{ fontWeight:700, fontSize:16 }}>Total</span>
              <span style={{ fontWeight:800, fontSize:18, color:O, fontFamily:"'Syne',sans-serif" }}>{fmt(cartTotal + DELIVERY_FEE)}</span>
            </div>
            <div style={{ background:"#F0FFF4", border:"1px solid #D1FAE5", borderRadius:10,
              padding:"8px 12px", marginBottom:12, fontSize:12, color:"#065F46", display:"flex", gap:6, alignItems:"center" }}>
              <Check size={13} color="#10B981" />
              <strong>Sem necessidade de conta!</strong> Apenas preenche os teus dados na entrega.
            </div>
            <button onClick={startCheckout}
              style={{ width:"100%", background:O, color:"#fff", border:"none", borderRadius:12,
                padding:"15px 0", fontWeight:700, cursor:"pointer", fontSize:16,
                fontFamily:"'Syne',sans-serif", marginBottom:8, transition:"all 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = "#e55a00"}
              onMouseLeave={e => e.currentTarget.style.background = O}>
              Finalizar Compra 🚀
            </button>
            <button onClick={() => setCartOpen(false)}
              style={{ width:"100%", background:"transparent", color:"#555", border:"2px solid #E5E7EB",
                borderRadius:12, padding:"11px 0", fontWeight:600, cursor:"pointer", fontSize:14 }}>
              Continuar a Comprar
            </button>
          </div>
        )}
      </div>
    </>
  );

  // ──────────────────────────────────────────
  //  TOAST
  // ──────────────────────────────────────────
  const Toast = () => !toast ? null : (
    <div style={{ position:"fixed", bottom:24, left:"50%", transform:"translateX(-50%)",
      background:"#111", color:"#fff", padding:"13px 24px", borderRadius:12, fontSize:14,
      fontWeight:500, zIndex:100, boxShadow:"0 8px 32px rgba(0,0,0,0.25)",
      display:"flex", alignItems:"center", gap:10, fontFamily:"'DM Sans',sans-serif",
      whiteSpace:"nowrap", animation:"slideUp 0.3s ease" }}>
      <Check size={15} color="#10B981" />{toast.msg}
    </div>
  );

  // ══════════════════════════════════════════
  //  CHECKOUT VIEW (sem conta necessária)
  // ══════════════════════════════════════════
  const CheckoutView = () => {
    const stepLabels = ["Entrega", "Pagamento", "Confirmação"];
    const total = cartTotal + DELIVERY_FEE;

    const payMethods = [
      {
        id:"EXPRESS", icon:"💸", title:"Transferência Express",
        badge:"Recomendado", badgeClr:"#10B981",
        desc:"Envie para o número 936 218 625",
        detail: (
          <div style={{ background:"#F0FFF4", border:"1px solid #D1FAE5", borderRadius:10, padding:"14px 16px", marginTop:8 }}>
            <p style={{ fontSize:13, fontWeight:700, color:"#065F46", marginBottom:6 }}>Dados para transferência Express:</p>
            <div style={{ fontSize:14 }}>
              <p style={{ marginBottom:3 }}>📱 <strong>Número:</strong> <span style={{ fontFamily:"monospace", fontSize:16, fontWeight:700, color:O }}>936 218 625</span></p>
              <p style={{ marginBottom:3 }}>👤 <strong>Nome:</strong> NEXO</p>
              <p style={{ marginBottom:3 }}>💰 <strong>Valor:</strong> <span style={{ fontWeight:700, color:O }}>{fmt(total)}</span></p>
              <p style={{ marginBottom:0, color:"#065F46", fontSize:12, marginTop:6 }}>
                ✅ Após pagar, envia o comprovativo via WhatsApp: <strong>+244 936 218 625</strong>
              </p>
            </div>
          </div>
        ),
      },
      {
        id:"BANCO", icon:"🏦", title:"Transferência Bancária",
        badge:null, badgeClr:null,
        desc:"IBAN: 0051 0000 63428188101 80",
        detail: (
          <div style={{ background:"#EFF6FF", border:"1px solid #BFDBFE", borderRadius:10, padding:"14px 16px", marginTop:8 }}>
            <p style={{ fontSize:13, fontWeight:700, color:"#1E40AF", marginBottom:6 }}>Dados bancários NEXO:</p>
            <div style={{ fontSize:13 }}>
              <p style={{ marginBottom:3 }}>🏦 <strong>Banco:</strong> BAI (Banco Angolano de Investimentos)</p>
              <p style={{ marginBottom:3 }}>🔢 <strong>IBAN:</strong> <span style={{ fontFamily:"monospace", fontWeight:700 }}>0051 0000 63428188101 80</span></p>
              <p style={{ marginBottom:3 }}>👤 <strong>Titular:</strong> NEXO – Comércio Digital</p>
              <p style={{ marginBottom:0 }}>💰 <strong>Valor:</strong> <span style={{ fontWeight:700, color:O }}>{fmt(total)}</span></p>
              <p style={{ color:"#1E40AF", fontSize:12, marginTop:6 }}>
                ✅ Envie o comprovativo para nexo.shop.ao@gmail.com ou WhatsApp +244 936 218 625
              </p>
            </div>
          </div>
        ),
      },
      {
        id:"CARTAO", icon:"💳", title:"Cartão Bancário / Stripe",
        badge:"Em breve", badgeClr:"#888",
        desc:"Visa, Mastercard, American Express",
        detail: (
          <div style={{ background:"#F9FAFB", border:"1px solid #E5E7EB", borderRadius:10, padding:"12px 16px", marginTop:8 }}>
            <p style={{ fontSize:12, color:"#888" }}>Pagamento por cartão disponível em breve. Por agora, utilize a Transferência Express ou Bancária.</p>
          </div>
        ),
      },
    ];

    return (
      <div style={{ background:"#F5F5F5", minHeight:"100vh", fontFamily:"'DM Sans',sans-serif" }}>
        <div style={{ maxWidth:860, margin:"0 auto", padding:"32px 24px" }}>

          {/* Back */}
          <button onClick={() => setView("shop")}
            style={{ display:"flex", alignItems:"center", gap:6, background:"none", border:"none",
              cursor:"pointer", color:"#888", fontSize:13, marginBottom:20, fontFamily:"'DM Sans',sans-serif" }}>
            <ChevronLeft size={16} /> Voltar à Loja
          </button>

          {/* Título + Badge sem conta */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:24, flexWrap:"wrap", gap:12 }}>
            <div>
              <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:800, color:"#0A0A0A", marginBottom:4 }}>
                Finalizar Compra
              </h1>
              <p style={{ color:"#888", fontSize:14 }}>{cartCount} produto{cartCount!==1?"s":""} · {fmt(cartTotal + DELIVERY_FEE)} total</p>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:6, background:"#F0FFF4",
              border:"1px solid #D1FAE5", borderRadius:24, padding:"8px 16px" }}>
              <Check size={14} color="#10B981" />
              <span style={{ fontSize:13, fontWeight:600, color:"#065F46" }}>Sem necessidade de criar conta</span>
            </div>
          </div>

          {/* Progress steps */}
          <div style={{ display:"flex", alignItems:"center", marginBottom:32, background:"#fff",
            borderRadius:14, padding:"16px 24px", boxShadow:"0 2px 16px rgba(0,0,0,0.06)" }}>
            {stepLabels.map((lbl, i) => {
              const n = i + 1;
              const done = ckStep > n;
              const active = ckStep === n;
              return (
                <div key={lbl} style={{ display:"flex", alignItems:"center", flex: i < 2 ? 1 : 0 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ width:32, height:32, borderRadius:"50%", display:"flex",
                      alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700,
                      background: done ? "#D1FAE5" : active ? O : "#F0F0F0",
                      color: done ? "#065F46" : active ? "#fff" : "#aaa",
                      transition:"all 0.3s" }}>
                      {done ? <Check size={14} /> : n}
                    </div>
                    <span style={{ fontSize:13, fontWeight: active ? 700 : 500,
                      color: active ? "#0A0A0A" : done ? "#10B981" : "#aaa" }}>{lbl}</span>
                  </div>
                  {i < 2 && <div style={{ flex:1, height:2, background: done ? "#D1FAE5" : "#F0F0F0",
                    margin:"0 12px", borderRadius:2 }} />}
                </div>
              );
            })}
          </div>

          {/* ── STEP 1: Delivery info ── */}
          {ckStep === 1 && (
            <div style={{ background:"#fff", borderRadius:16, padding:"28px",
              boxShadow:"0 2px 16px rgba(0,0,0,0.06)" }}>
              <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:20, fontWeight:700,
                color:"#0A0A0A", marginBottom:20, display:"flex", alignItems:"center", gap:8 }}>
                <Truck size={20} color={O} /> Dados de Entrega
              </h2>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                {[
                  { label:"Nome completo *", key:"name", placeholder:"Ex: Maria Santos", type:"text", col:"1/-1" },
                  { label:"Telefone *",      key:"phone", placeholder:"Ex: 923 456 789", type:"tel" },
                  { label:"Bairro *",        key:"neighborhood", placeholder:"Ex: Maianga, Talatona, Viana...", type:"text" },
                  { label:"Rua / Endereço *", key:"street", placeholder:"Ex: Rua 5, Nº 12", type:"text", col:"1/-1" },
                  { label:"Observações (opcional)", key:"notes", placeholder:"Referências, andar, etc.", type:"text", col:"1/-1" },
                ].map(f => (
                  <div key={f.key} style={{ gridColumn: f.col || "auto" }}>
                    <label style={{ display:"block", fontSize:13, fontWeight:600, color:"#444",
                      marginBottom:6 }}>{f.label}</label>
                    <input
                      type={f.type} value={guest[f.key]}
                      onChange={e => setGuest(g => ({ ...g, [f.key]: e.target.value }))}
                      placeholder={f.placeholder}
                      style={{ width:"100%", padding:"11px 14px", borderRadius:10, boxSizing:"border-box",
                        border:"2px solid #E5E7EB", fontSize:14, fontFamily:"'DM Sans',sans-serif",
                        outline:"none", transition:"border 0.2s" }}
                      onFocus={e => e.target.style.borderColor = O}
                      onBlur={e =>  e.target.style.borderColor = "#E5E7EB"}
                    />
                  </div>
                ))}
              </div>
              <div style={{ marginTop:24, display:"flex", justifyContent:"flex-end" }}>
                <button
                  onClick={() => {
                    if (!guest.name || !guest.phone || !guest.neighborhood || !guest.street) {
                      showToast("Por favor preenche todos os campos obrigatórios (*)", "error"); return;
                    }
                    setCkStep(2);
                  }}
                  style={{ background:O, color:"#fff", border:"none", borderRadius:12,
                    padding:"14px 36px", fontWeight:700, cursor:"pointer", fontSize:16,
                    fontFamily:"'Syne',sans-serif", display:"flex", alignItems:"center", gap:8,
                    transition:"all 0.2s", boxShadow:`0 6px 24px rgba(255,106,0,0.3)` }}>
                  Continuar <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* ── STEP 2: Payment ── */}
          {ckStep === 2 && (
            <div style={{ background:"#fff", borderRadius:16, padding:"28px",
              boxShadow:"0 2px 16px rgba(0,0,0,0.06)" }}>
              <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:20, fontWeight:700,
                color:"#0A0A0A", marginBottom:20, display:"flex", alignItems:"center", gap:8 }}>
                <CreditCard size={20} color={O} /> Método de Pagamento
              </h2>
              {payMethods.map(m => (
                <div key={m.id} onClick={() => setPayMth(m.id)}
                  style={{ border:`2px solid ${payMth === m.id ? O : "#E5E7EB"}`,
                    borderRadius:14, padding:"16px 18px", marginBottom:12, cursor:"pointer",
                    background: payMth === m.id ? "#FFF8F0" : "#fff", transition:"all 0.2s" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                    <div style={{ width:42, height:42, borderRadius:"50%", background:"#F5F5F5",
                      display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>
                      {m.icon}
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <span style={{ fontWeight:700, fontSize:15, color:"#111" }}>{m.title}</span>
                        {m.badge && <span style={{ background:m.badgeClr, color:"#fff",
                          fontSize:9, fontWeight:700, padding:"2px 7px", borderRadius:4 }}>{m.badge}</span>}
                      </div>
                      <p style={{ fontSize:12, color:"#888", marginTop:2 }}>{m.desc}</p>
                    </div>
                    <div style={{ width:20, height:20, borderRadius:"50%",
                      border:`2px solid ${payMth === m.id ? O : "#D1D5DB"}`,
                      background: payMth === m.id ? O : "transparent",
                      display:"flex", alignItems:"center", justifyContent:"center" }}>
                      {payMth === m.id && <div style={{ width:8, height:8, borderRadius:"50%", background:"#fff" }} />}
                    </div>
                  </div>
                  {payMth === m.id && m.detail}
                </div>
              ))}
              <div style={{ marginTop:24, display:"flex", gap:12, justifyContent:"space-between" }}>
                <button onClick={() => setCkStep(1)}
                  style={{ background:"#F5F5F5", color:"#555", border:"none", borderRadius:12,
                    padding:"13px 24px", fontWeight:600, cursor:"pointer", fontSize:15,
                    display:"flex", alignItems:"center", gap:6 }}>
                  <ChevronLeft size={16} /> Voltar
                </button>
                <button onClick={() => setCkStep(3)}
                  style={{ background:O, color:"#fff", border:"none", borderRadius:12,
                    padding:"14px 36px", fontWeight:700, cursor:"pointer", fontSize:16,
                    fontFamily:"'Syne',sans-serif", display:"flex", alignItems:"center", gap:8,
                    boxShadow:`0 6px 24px rgba(255,106,0,0.3)` }}>
                  Continuar <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* ── STEP 3: Review & Confirm ── */}
          {ckStep === 3 && (
            <div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:20 }}>
                {/* Left: summary */}
                <div>
                  {/* Cart items */}
                  <div style={{ background:"#fff", borderRadius:16, padding:"20px",
                    boxShadow:"0 2px 16px rgba(0,0,0,0.06)", marginBottom:16 }}>
                    <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:700,
                      color:"#111", marginBottom:16 }}>Produtos ({cartCount})</h3>
                    {cart.map(item => (
                      <div key={item.id} style={{ display:"flex", gap:12, marginBottom:12,
                        paddingBottom:12, borderBottom:"1px solid #F5F5F5" }}>
                        <div style={{ width:48, height:48, borderRadius:8, background:item.bg,
                          display:"flex", alignItems:"center", justifyContent:"center",
                          flexShrink:0, fontSize:20 }}>{item.em}</div>
                        <div style={{ flex:1 }}>
                          <p style={{ fontSize:13, fontWeight:600, color:"#111" }}>{item.n}</p>
                          <p style={{ fontSize:12, color:"#888" }}>Qtd: {item.qty}</p>
                        </div>
                        <p style={{ fontWeight:700, color:O, fontSize:14 }}>{fmt(item.p * item.qty)}</p>
                      </div>
                    ))}
                  </div>
                  {/* Delivery info */}
                  <div style={{ background:"#fff", borderRadius:16, padding:"20px",
                    boxShadow:"0 2px 16px rgba(0,0,0,0.06)", marginBottom:16 }}>
                    <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:700, color:"#111", marginBottom:12 }}>
                      <Truck size={15} style={{ verticalAlign:"middle", color:O, marginRight:6 }} />Entrega
                    </h3>
                    <p style={{ fontSize:14, color:"#444", marginBottom:3 }}><strong>{guest.name}</strong> · {guest.phone}</p>
                    <p style={{ fontSize:13, color:"#888" }}>{guest.street}, {guest.neighborhood}, Luanda</p>
                    {guest.notes && <p style={{ fontSize:12, color:"#aaa", marginTop:4 }}>Obs: {guest.notes}</p>}
                  </div>
                  {/* Payment method */}
                  <div style={{ background:"#fff", borderRadius:16, padding:"20px",
                    boxShadow:"0 2px 16px rgba(0,0,0,0.06)" }}>
                    <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:700, color:"#111", marginBottom:8 }}>
                      <CreditCard size={15} style={{ verticalAlign:"middle", color:O, marginRight:6 }} />Pagamento
                    </h3>
                    <p style={{ fontSize:14, color:"#444" }}>
                      {payMth === "EXPRESS" ? "💸 Transferência Express · 936 218 625" :
                       payMth === "BANCO"   ? "🏦 Transferência Bancária · IBAN BAI"   :
                                             "💳 Cartão Bancário / Stripe"}
                    </p>
                  </div>
                </div>
                {/* Right: total + CTA */}
                <div style={{ position:"sticky", top:80 }}>
                  <div style={{ background:"#fff", borderRadius:16, padding:"24px",
                    boxShadow:"0 2px 16px rgba(0,0,0,0.06)" }}>
                    <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:700,
                      color:"#111", marginBottom:16 }}>Resumo</h3>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                      <span style={{ color:"#888", fontSize:14 }}>Subtotal</span>
                      <span style={{ fontWeight:600 }}>{fmt(cartTotal)}</span>
                    </div>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                      <span style={{ color:"#888", fontSize:14 }}>Entrega</span>
                      <span style={{ fontWeight:600 }}>{fmt(DELIVERY_FEE)}</span>
                    </div>
                    <div style={{ height:1, background:"#F0F0F0", margin:"12px 0" }} />
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:20 }}>
                      <span style={{ fontWeight:700, fontSize:16 }}>Total</span>
                      <span style={{ fontWeight:800, fontSize:20, color:O, fontFamily:"'Syne',sans-serif" }}>{fmt(cartTotal + DELIVERY_FEE)}</span>
                    </div>
                    <button onClick={placeOrder}
                      style={{ width:"100%", background:O, color:"#fff", border:"none",
                        borderRadius:12, padding:"16px 0", fontWeight:800, cursor:"pointer",
                        fontSize:17, fontFamily:"'Syne',sans-serif", marginBottom:10,
                        boxShadow:`0 8px 32px rgba(255,106,0,0.35)`, transition:"all 0.2s" }}>
                      ✅ Confirmar Encomenda
                    </button>
                    <button onClick={() => setCkStep(2)}
                      style={{ width:"100%", background:"transparent", color:"#888",
                        border:"none", cursor:"pointer", fontSize:13,
                        fontFamily:"'DM Sans',sans-serif", display:"flex", alignItems:"center",
                        justifyContent:"center", gap:4 }}>
                      <ChevronLeft size={14} /> Alterar pagamento
                    </button>
                    <p style={{ fontSize:11, color:"#aaa", textAlign:"center", marginTop:12, lineHeight:1.5 }}>
                      🔒 Ao confirmar aceitas os <u>Termos de Serviço</u>.<br/>
                      Os teus dados são protegidos.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ══════════════════════════════════════════
  //  SUCCESS VIEW
  // ══════════════════════════════════════════
  const SuccessView = () => (
    <div style={{ background:"#F5F5F5", minHeight:"80vh", display:"flex", alignItems:"center",
      justifyContent:"center", fontFamily:"'DM Sans',sans-serif", padding:"40px 24px" }}>
      <div style={{ background:"#fff", borderRadius:24, padding:"48px 40px", maxWidth:520, width:"100%",
        textAlign:"center", boxShadow:"0 20px 80px rgba(0,0,0,0.1)" }}>
        <div style={{ width:80, height:80, borderRadius:"50%", background:"linear-gradient(135deg,#D1FAE5,#A7F3D0)",
          display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px", fontSize:36 }}>
          ✅
        </div>
        <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:800,
          color:"#0A0A0A", marginBottom:8 }}>Encomenda Confirmada!</h1>
        <p style={{ color:"#888", fontSize:15, marginBottom:24, lineHeight:1.6 }}>
          Obrigado, <strong style={{ color:"#111" }}>{lastOrder?.cl}</strong>!<br/>
          A tua encomenda foi recebida com sucesso.
        </p>
        {/* Order number */}
        <div style={{ background:"#FFF8F0", border:`1px solid rgba(255,106,0,0.2)`,
          borderRadius:14, padding:"16px", marginBottom:24 }}>
          <p style={{ fontSize:11, color:"#888", letterSpacing:1, textTransform:"uppercase", marginBottom:4 }}>
            Número da Encomenda
          </p>
          <p style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:800, color:O }}>
            {lastOrder?.id}
          </p>
          <p style={{ fontSize:13, color:"#888", marginTop:4 }}>
            Total: <strong style={{ color:"#111" }}>{fmt(lastOrder?.tot || 0)}</strong> · {lastOrder?.pm}
          </p>
        </div>
        {/* Próximos passos */}
        <div style={{ background:"#F8F8F8", borderRadius:12, padding:"16px", marginBottom:24,
          textAlign:"left" }}>
          <p style={{ fontWeight:700, fontSize:14, color:"#111", marginBottom:10 }}>Próximos passos:</p>
          {[
            "💸 Efectua o pagamento do valor indicado",
            "📸 Envia o comprovativo via WhatsApp",
            "✅ Confirmamos e enviamos a encomenda",
            "🚚 Recebes em casa (1–2 dias em Luanda)",
          ].map((s, i) => (
            <p key={i} style={{ fontSize:13, color:"#555", marginBottom:6, display:"flex", gap:4 }}>
              {s}
            </p>
          ))}
        </div>
        {/* CTAs */}
        <a href={`https://wa.me/244936218625?text=Olá NEXO! Encomenda ${lastOrder?.id} de ${lastOrder?.cl}. Adjunto o comprovativo.`}
          style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8,
            background:"#25D366", color:"#fff", textDecoration:"none",
            padding:"14px 24px", borderRadius:12, fontWeight:700, fontSize:15,
            marginBottom:10, transition:"all 0.2s" }}>
          <MessageCircle size={18} /> Enviar Comprovativo via WhatsApp
        </a>
        <button onClick={() => { setView("home"); setLastOrder(null); }}
          style={{ width:"100%", background:O, color:"#fff", border:"none", borderRadius:12,
            padding:"13px 0", fontWeight:700, cursor:"pointer", fontSize:15,
            fontFamily:"'Syne',sans-serif" }}>
          Continuar a Comprar
        </button>
      </div>
    </div>
  );

  // ══════════════════════════════════════════
  //  ADMIN LOGIN GATE
  // ══════════════════════════════════════════
  const AdminLoginView = () => (
    <div style={{ background:"#0A0A0A", minHeight:"calc(100vh - 112px)", display:"flex",
      alignItems:"center", justifyContent:"center", fontFamily:"'DM Sans',sans-serif", padding:24 }}>
      <div style={{ background:"#141414", border:"1px solid rgba(255,255,255,0.08)",
        borderRadius:24, padding:"48px 40px", maxWidth:420, width:"100%", textAlign:"center" }}>
        <div style={{ marginBottom:28 }}>
          <NEXOLogo h={40} dark={false} />
          <p style={{ color:"rgba(255,255,255,0.4)", fontSize:12, marginTop:10,
            letterSpacing:1, textTransform:"uppercase" }}>Painel de Administração</p>
        </div>
        <div style={{ width:56, height:56, borderRadius:"50%", background:"rgba(255,106,0,0.15)",
          border:`1px solid rgba(255,106,0,0.3)`,
          display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px" }}>
          <Lock size={24} color={O} />
        </div>
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:800,
          color:"#fff", marginBottom:6 }}>Acesso Restrito</h2>
        <p style={{ color:"rgba(255,255,255,0.45)", fontSize:14, marginBottom:28 }}>
          Introduz a palavra-passe de administrador para continuar.
        </p>
        <input
          type="password" value={adminPwd}
          onChange={e => { setAdminPwd(e.target.value); setAdminErr(""); }}
          onKeyDown={e => e.key === "Enter" && tryAdmin()}
          placeholder="••••••••"
          style={{ width:"100%", padding:"13px 18px", borderRadius:12, boxSizing:"border-box",
            border:`2px solid ${adminErr ? "#EF4444" : "rgba(255,255,255,0.1)"}`,
            background:"rgba(255,255,255,0.05)", color:"#fff", fontSize:16,
            fontFamily:"'DM Sans',sans-serif", outline:"none", marginBottom:8, textAlign:"center",
            letterSpacing:4 }}
          onFocus={e => e.target.style.borderColor = O}
          onBlur={e =>  e.target.style.borderColor = adminErr ? "#EF4444" : "rgba(255,255,255,0.1)"}
        />
        {adminErr && <p style={{ color:"#EF4444", fontSize:13, marginBottom:12 }}>{adminErr}</p>}
        <button onClick={tryAdmin}
          style={{ width:"100%", background:O, color:"#fff", border:"none", borderRadius:12,
            padding:"14px 0", fontWeight:700, cursor:"pointer", fontSize:16,
            fontFamily:"'Syne',sans-serif", marginBottom:24, marginTop:8,
            boxShadow:`0 6px 24px rgba(255,106,0,0.35)`, transition:"all 0.2s" }}>
          Entrar no Painel →
        </button>
        <div style={{ background:"rgba(255,255,255,0.04)", borderRadius:10, padding:"12px 16px",
          border:"1px solid rgba(255,255,255,0.06)" }}>
          <p style={{ color:"rgba(255,255,255,0.3)", fontSize:11 }}>
            Para obter acesso, contacte:<br/>
            <span style={{ color:O }}>nexo.shop.ao@gmail.com</span>
          </p>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════════
  //  HOME VIEW
  // ══════════════════════════════════════════
  const HomeView = () => (
    <>
      {/* ── HERO ── */}
      <section style={{ background:"#080808", minHeight:580, position:"relative",
        overflow:"hidden", display:"flex", alignItems:"center" }}>
        <div style={{ position:"absolute", right:-100, top:-100, width:700, height:700,
          background:"radial-gradient(circle,rgba(255,106,0,0.18) 0%,transparent 65%)", pointerEvents:"none" }} />
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"80px 24px",
          display:"grid", gridTemplateColumns:"1fr auto", gap:48, alignItems:"center", width:"100%" }}>
          <div>
            <div style={{ marginBottom:24 }}><NEXOLogo h={44} dark={false} /></div>
            <div style={{ display:"inline-flex", alignItems:"center", gap:8,
              background:"rgba(255,106,0,0.15)", border:"1px solid rgba(255,106,0,0.3)",
              borderRadius:24, padding:"6px 16px", marginBottom:20 }}>
              <Zap size={12} color={O} fill={O} />
              <span style={{ color:O, fontSize:12, fontWeight:600, letterSpacing:0.5 }}>
                NOVA PLATAFORMA 2026 · ANGOLA
              </span>
            </div>
            <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(36px,5.5vw,68px)",
              fontWeight:800, lineHeight:1.05, color:"#fff", marginBottom:18 }}>
              Tudo o que precisas<br />
              <span style={{ color:O }}>num só lugar.</span>
            </h1>
            <p style={{ color:"rgba(255,255,255,0.6)", fontSize:17, marginBottom:32,
              maxWidth:480, lineHeight:1.7 }}>
              Qualidade, confiança e os melhores produtos para o teu dia a dia.
              Entrega ao domicílio · Sem necessidade de conta.
            </p>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:32 }}>
              <button onClick={() => setView("shop")}
                style={{ background:O, color:"#fff", border:"none", borderRadius:12,
                  padding:"15px 32px", fontSize:16, fontWeight:700, cursor:"pointer",
                  display:"flex", alignItems:"center", gap:8,
                  boxShadow:`0 8px 32px rgba(255,106,0,0.35)`, transition:"all 0.3s" }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "none"}>
                Comprar Agora <ArrowRight size={18} />
              </button>
              <button onClick={() => setView("shop")}
                style={{ background:"transparent", color:"#fff",
                  border:"2px solid rgba(255,255,255,0.2)", borderRadius:12,
                  padding:"13px 32px", fontSize:16, fontWeight:600, cursor:"pointer", transition:"all 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=O; e.currentTarget.style.color=O; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.2)"; e.currentTarget.style.color="#fff"; }}>
                🏷️ Ver Promoções
              </button>
            </div>
            <div style={{ display:"flex", gap:24, flexWrap:"wrap" }}>
              {[["4.200+","Produtos"],["52k+","Clientes"],["99%","Satisfação"],["24h","Entrega"]].map(([n,l]) => (
                <div key={l} style={{ textAlign:"center" }}>
                  <div style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:800, color:O }}>{n}</div>
                  <div style={{ fontSize:12, color:"rgba(255,255,255,0.45)" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Floating product cards */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, flexShrink:0 }}>
            {PRODS.slice(0, 4).map(p => (
              <div key={p.id} onClick={() => addCart(p)}
                style={{ background:"rgba(255,255,255,0.07)", backdropFilter:"blur(12px)",
                  border:"1px solid rgba(255,255,255,0.1)", borderRadius:14, padding:"14px 12px",
                  cursor:"pointer", transition:"all 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.background="rgba(255,106,0,0.15)"; e.currentTarget.style.borderColor=O; }}
                onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.07)"; e.currentTarget.style.borderColor="rgba(255,255,255,0.1)"; }}>
                <div style={{ fontSize:30, marginBottom:6, textAlign:"center" }}>{p.em}</div>
                <p style={{ fontSize:11, color:"rgba(255,255,255,0.65)", marginBottom:3, textAlign:"center",
                  overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{p.n}</p>
                <p style={{ fontSize:13, fontWeight:700, color:O, fontFamily:"'Syne',sans-serif", textAlign:"center" }}>{fmt(p.p)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section style={{ background:"#F5F5F5", padding:"70px 0" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px" }}>
          <SectionHead tag="Navegar" title="Todas as Categorias"
            sub="10 categorias · 656 produtos disponíveis" />
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))", gap:14 }}>
            {CATS.map(cat => (
              <button key={cat.id} onClick={() => { setFilterCat(cat.id); setView("shop"); }}
                style={{ background:"#fff", border:"none", borderRadius:14, padding:"22px 14px",
                  cursor:"pointer", textAlign:"center", transition:"all 0.3s",
                  boxShadow:"0 2px 14px rgba(0,0,0,0.05)" }}
                onMouseEnter={e => { e.currentTarget.style.transform="translateY(-4px)";
                  e.currentTarget.style.boxShadow=`0 12px 40px rgba(0,0,0,0.12)`;
                  e.currentTarget.style.borderBottom=`3px solid ${cat.clr}`; }}
                onMouseLeave={e => { e.currentTarget.style.transform="none";
                  e.currentTarget.style.boxShadow="0 2px 14px rgba(0,0,0,0.05)";
                  e.currentTarget.style.borderBottom="none"; }}>
                <div style={{ fontSize:34, marginBottom:8 }}>{cat.ic}</div>
                <p style={{ fontSize:13, fontWeight:700, color:"#111", marginBottom:3 }}>{cat.n}</p>
                <p style={{ fontSize:11, color:"#999" }}>{cat.cnt} produtos</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section style={{ background:"#fff", padding:"70px 0" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px" }}>
          <SectionHead tag="Destaque" title="Produtos em Destaque"
            sub="Os mais populares escolhidos pelos nossos clientes angolanos." />
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))", gap:18 }}>
            {PRODS.slice(0, 8).map(p => (
              <PCard key={p.id} prod={p} onAdd={addCart}
                isWished={wishlist.includes(p.id)} onWish={toggleWish} />
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:36 }}>
            <button onClick={() => setView("shop")}
              style={{ background:O, color:"#fff", border:"none", borderRadius:12,
                padding:"14px 40px", fontWeight:700, fontSize:15, cursor:"pointer",
                display:"inline-flex", alignItems:"center", gap:8,
                boxShadow:`0 6px 24px rgba(255,106,0,0.3)`, transition:"all 0.3s" }}>
              Ver Todos os Produtos <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ── FLASH SALE ── */}
      <section style={{ background:`linear-gradient(135deg,#0A0A0A 0%,#1a0800 100%)`, padding:"70px 0" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
            flexWrap:"wrap", gap:20, marginBottom:36 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                <Zap size={18} color={O} fill={O} />
                <span style={{ color:O, fontSize:11, fontWeight:700, letterSpacing:1.5, textTransform:"uppercase" }}>Promoção Relâmpago</span>
              </div>
              <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(26px,4vw,42px)",
                fontWeight:800, color:"#fff", lineHeight:1.1 }}>Ofertas da Semana</h2>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:6 }}>
              <span style={{ color:"rgba(255,255,255,0.5)", fontSize:13 }}>Termina em:</span>
              {[{ v:String(time.h).padStart(2,"0"), l:"Horas" },
                { v:String(time.m).padStart(2,"0"), l:"Min"   },
                { v:String(time.s).padStart(2,"0"), l:"Seg"   }].map((t, i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:4 }}>
                  {i > 0 && <span style={{ color:O, fontSize:22, fontWeight:700 }}>:</span>}
                  <div style={{ background:"rgba(255,106,0,0.15)", border:`1px solid rgba(255,106,0,0.3)`,
                    borderRadius:10, padding:"8px 12px", textAlign:"center", minWidth:52 }}>
                    <div style={{ fontFamily:"'Syne',sans-serif", fontSize:26, fontWeight:800, color:O, lineHeight:1 }}>{t.v}</div>
                    <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:2 }}>{t.l}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))", gap:14 }}>
            {PRODS.filter(p => p.op).slice(0, 6).map(p => {
              const d = disc(p.p, p.op);
              return (
                <div key={p.id} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.08)",
                  borderRadius:14, overflow:"hidden", cursor:"pointer", transition:"all 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.background="rgba(255,106,0,0.1)"; e.currentTarget.style.borderColor=O; e.currentTarget.style.transform="scale(1.02)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor="rgba(255,255,255,0.08)"; e.currentTarget.style.transform="scale(1)"; }}>
                  <div style={{ height:110, background:p.bg, display:"flex", alignItems:"center",
                    justifyContent:"center", position:"relative" }}>
                    <span style={{ fontSize:42 }}>{p.em}</span>
                    <div style={{ position:"absolute", top:8, right:8, background:"#EF4444",
                      color:"#fff", fontSize:12, fontWeight:800, padding:"3px 9px", borderRadius:6 }}>-{d}%</div>
                  </div>
                  <div style={{ padding:"12px 14px" }}>
                    <p style={{ fontSize:12, color:"rgba(255,255,255,0.8)", marginBottom:5, lineHeight:1.3 }}>{p.n}</p>
                    <div style={{ display:"flex", alignItems:"baseline", gap:7 }}>
                      <span style={{ fontSize:15, fontWeight:800, color:O, fontFamily:"'Syne',sans-serif" }}>{fmt(p.p)}</span>
                      <span style={{ fontSize:11, color:"rgba(255,255,255,0.3)", textDecoration:"line-through" }}>{fmt(p.op)}</span>
                    </div>
                    <button onClick={() => addCart(p)}
                      style={{ marginTop:8, width:"100%", background:O, color:"#fff", border:"none",
                        borderRadius:8, padding:"7px 0", fontSize:12, fontWeight:700, cursor:"pointer" }}>
                      Adicionar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── DELIVERY ── */}
      <section style={{ background:`linear-gradient(135deg,${O} 0%,#EE0979 100%)`, padding:"70px 0" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:56, alignItems:"center" }}>
            <div>
              <span style={{ background:"rgba(255,255,255,0.2)", color:"#fff", fontSize:11,
                fontWeight:700, padding:"4px 14px", borderRadius:20, letterSpacing:1, textTransform:"uppercase" }}>
                Entrega ao Domicílio
              </span>
              <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(26px,4vw,42px)",
                fontWeight:800, color:"#fff", margin:"14px 0 12px", lineHeight:1.1 }}>
                Recebe os teus produtos no conforto da tua casa.
              </h2>
              <p style={{ color:"rgba(255,255,255,0.85)", fontSize:16, lineHeight:1.7, marginBottom:24 }}>
                Entregamos em toda a Luanda. Sem necessidade de criar conta —
                apenas preenche os teus dados na encomenda.
              </p>
              <button onClick={() => setView("shop")}
                style={{ background:"#fff", color:O, border:"none", borderRadius:12,
                  padding:"14px 32px", fontWeight:700, fontSize:15, cursor:"pointer",
                  display:"inline-flex", alignItems:"center", gap:8 }}>
                Encomendar Agora <ArrowRight size={17} />
              </button>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              {[
                { ic:<Truck size={20} />,    t:"Entrega Rápida",   d:"24–48h em Luanda" },
                { ic:<Eye size={20} />,       t:"Rastreamento",    d:"Em tempo real" },
                { ic:<Shield size={20} />,    t:"Entrega Segura",  d:"Produtos protegidos" },
                { ic:<Check size={20} />,     t:"Confirmação",     d:"No acto da entrega" },
                { ic:<Clock size={20} />,     t:"7 Dias/Semana",   d:"08:00–17:00" },
                { ic:<RefreshCw size={20} />, t:"Trocas Fáceis",   d:"Processo simples" },
              ].map(f => (
                <div key={f.t} style={{ background:"rgba(255,255,255,0.15)", backdropFilter:"blur(10px)",
                  borderRadius:14, padding:"16px", border:"1px solid rgba(255,255,255,0.2)" }}>
                  <div style={{ color:"#fff", marginBottom:6 }}>{f.ic}</div>
                  <p style={{ fontSize:13, fontWeight:700, color:"#fff", marginBottom:2 }}>{f.t}</p>
                  <p style={{ fontSize:11, color:"rgba(255,255,255,0.75)" }}>{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section style={{ background:"#fff", padding:"70px 0" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px" }}>
          <SectionHead tag="Clientes" title="O que dizem os nossos clientes"
            sub="Mais de 52.000 clientes satisfeitos em toda Angola." />
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:18 }}>
            {REVIEWS.map((r, i) => (
              <div key={i} style={{ background:"#FAFAFA", borderRadius:16, padding:"22px",
                border:"1px solid #F0F0F0", transition:"all 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow="0 12px 40px rgba(0,0,0,0.09)"; e.currentTarget.style.transform="translateY(-4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow="none"; e.currentTarget.style.transform="none"; }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:42, height:42, borderRadius:"50%", background:`linear-gradient(135deg,${O},#EE0979)`,
                      display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{r.av}</div>
                    <div>
                      <p style={{ fontWeight:700, fontSize:14, color:"#111" }}>{r.nm}</p>
                      <p style={{ fontSize:11, color:"#999" }}>{r.city} · {r.d}</p>
                    </div>
                  </div>
                  <Stars n={r.r} />
                </div>
                <p style={{ fontSize:13, color:"#555", lineHeight:1.65, fontStyle:"italic" }}>"{r.txt}"</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop:36, textAlign:"center" }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:10,
              background:"#FFF8F0", border:`1px solid rgba(255,106,0,0.2)`,
              borderRadius:20, padding:"12px 28px" }}>
              <Stars n={5} size={16} />
              <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:20, color:"#0A0A0A" }}>4.9/5</span>
              <span style={{ color:"#888", fontSize:13 }}>em 12.847 avaliações</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section style={{ background:`linear-gradient(135deg,#0A0A0A,#1A0800)`, padding:"70px 0" }}>
        <div style={{ maxWidth:560, margin:"0 auto", padding:"0 24px", textAlign:"center" }}>
          <SectionHead tag="Newsletter" title="Faz parte da família NEXO"
            sub="Recebe as melhores ofertas directamente no teu email." light />
          {nlDone ? (
            <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8,
              background:"rgba(16,185,129,0.15)", borderRadius:12, padding:"16px 24px",
              border:"1px solid rgba(16,185,129,0.3)" }}>
              <Check size={18} color="#10B981" />
              <span style={{ color:"#10B981", fontWeight:600 }}>Subscrito! Bem-vindo à família NEXO 🎉</span>
            </div>
          ) : (
            <div style={{ display:"flex", gap:10 }}>
              <input value={newsletter} onChange={e => setNewsletter(e.target.value)}
                placeholder="O teu email..."
                style={{ flex:1, padding:"13px 18px", borderRadius:12,
                  border:"2px solid rgba(255,255,255,0.1)", background:"rgba(255,255,255,0.08)",
                  color:"#fff", fontSize:14, outline:"none" }}
                onFocus={e => e.target.style.borderColor = O}
                onBlur={e =>  e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
              <button onClick={() => newsletter && setNlDone(true)}
                style={{ background:O, color:"#fff", border:"none", borderRadius:12,
                  padding:"13px 22px", fontWeight:700, cursor:"pointer", fontSize:14, whiteSpace:"nowrap",
                  boxShadow:`0 6px 24px rgba(255,106,0,0.3)` }}>
                Subscrever
              </button>
            </div>
          )}
          <p style={{ color:"rgba(255,255,255,0.3)", fontSize:11, marginTop:12 }}>
            🔒 Sem spam. Cancelável a qualquer momento.
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background:"#0A0A0A", color:"rgba(255,255,255,0.65)", padding:"56px 0 24px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))", gap:36, marginBottom:44 }}>
            <div>
              <div style={{ marginBottom:14 }}><NEXOLogo h={32} dark={false} /></div>
              <p style={{ fontSize:13, lineHeight:1.7, marginBottom:16 }}>
                A plataforma de comércio premium de Angola. Qualidade, confiança e inovação.
              </p>
              <div style={{ display:"flex", gap:8 }}>
                {[{ ic:<Instagram size={15} />, c:"#E1306C" },{ ic:<Facebook size={15} />, c:"#1877F2" },
                  { ic:<Twitter size={15} />, c:"#1DA1F2" },{ ic:<MessageCircle size={15} />, c:"#25D366" }].map((s,i) => (
                  <button key={i} style={{ width:34, height:34, borderRadius:"50%",
                    background:"rgba(255,255,255,0.08)", border:"none", cursor:"pointer",
                    display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,0.65)",
                    transition:"all 0.3s" }}
                    onMouseEnter={e => { e.currentTarget.style.background=s.c; e.currentTarget.style.color="#fff"; }}
                    onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.08)"; e.currentTarget.style.color="rgba(255,255,255,0.65)"; }}>
                    {s.ic}
                  </button>
                ))}
              </div>
            </div>
            {[
              { t:"Loja",    ls:["Todos os Produtos","Promoções","Novidades","Mais Vendidos"] },
              { t:"Empresa", ls:["Sobre a NEXO","Blog","Parcerias","Carreiras"] },
              { t:"Suporte", ls:["Centro de Ajuda","Rastrear Pedido","Trocas","FAQ"] },
            ].map(col => (
              <div key={col.t}>
                <h5 style={{ color:"#fff", fontWeight:700, marginBottom:14, fontSize:14 }}>{col.t}</h5>
                {col.ls.map(l => (
                  <button key={l} style={{ display:"block", background:"none", border:"none",
                    cursor:"pointer", color:"rgba(255,255,255,0.55)", fontSize:13, marginBottom:9,
                    textAlign:"left", transition:"color 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.color=O}
                    onMouseLeave={e => e.currentTarget.style.color="rgba(255,255,255,0.55)"}>{l}
                  </button>
                ))}
              </div>
            ))}
            <div>
              <h5 style={{ color:"#fff", fontWeight:700, marginBottom:14, fontSize:14 }}>Contacto</h5>
              {[{ ic:<MapPin size={13} />, t:"Maianga, Luanda, Angola" },
                { ic:<Phone size={13} />,  t:"+244 936 218 625" },
                { ic:<Mail size={13} />,   t:"nexo.shop.ao@gmail.com" },
                { ic:<Clock size={13} />,  t:"Seg–Dom, 08:00–17:00" }].map(c => (
                <div key={c.t} style={{ display:"flex", alignItems:"flex-start", gap:8, marginBottom:9 }}>
                  <span style={{ color:O, flexShrink:0, marginTop:1 }}>{c.ic}</span>
                  <span style={{ fontSize:13, lineHeight:1.4 }}>{c.t}</span>
                </div>
              ))}
              <a href="https://wa.me/244936218625"
                style={{ display:"inline-flex", alignItems:"center", gap:7, background:"#25D366",
                  color:"#fff", padding:"9px 16px", borderRadius:10, fontSize:13, fontWeight:600,
                  textDecoration:"none", marginTop:8 }}>
                <MessageCircle size={14} /> WhatsApp
              </a>
            </div>
          </div>
          <div style={{ borderTop:"1px solid rgba(255,255,255,0.07)", paddingTop:18,
            display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
            <p style={{ fontSize:12 }}>© 2026 NEXO · Todos os direitos reservados · Luanda, Angola</p>
            <div style={{ display:"flex", gap:14 }}>
              {["Privacidade","Termos","Cookies"].map(l => (
                <button key={l} style={{ background:"none", border:"none", cursor:"pointer",
                  color:"rgba(255,255,255,0.4)", fontSize:12, transition:"color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color=O}
                  onMouseLeave={e => e.currentTarget.style.color="rgba(255,255,255,0.4)"}>{l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );

  // ══════════════════════════════════════════
  //  SHOP VIEW
  // ══════════════════════════════════════════
  const ShopView = () => (
    <div style={{ maxWidth:1280, margin:"0 auto", padding:"28px 24px", fontFamily:"'DM Sans',sans-serif" }}>
      <div style={{ marginBottom:20 }}>
        <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:30, fontWeight:800, color:"#0A0A0A", marginBottom:3 }}>
          Loja NEXO
        </h1>
        <p style={{ color:"#888" }}>{filtered.length} produtos encontrados</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"210px 1fr", gap:22 }}>
        <div style={{ background:"#fff", borderRadius:16, padding:"18px",
          boxShadow:"0 2px 14px rgba(0,0,0,0.06)", position:"sticky", top:76, height:"fit-content" }}>
          <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:15, fontWeight:700, color:"#111",
            marginBottom:14, display:"flex", alignItems:"center", gap:6 }}>
            <Filter size={14} color={O} /> Filtros
          </h3>
          <div style={{ position:"relative", marginBottom:16 }}>
            <input value={searchQ} onChange={e => setSearchQ(e.target.value)}
              placeholder="Pesquisar..."
              style={{ width:"100%", padding:"8px 10px 8px 28px", borderRadius:8,
                border:"1px solid #E5E7EB", fontSize:12, outline:"none", boxSizing:"border-box" }} />
            <Search size={12} style={{ position:"absolute", left:9, top:"50%", transform:"translateY(-50%)", color:"#aaa" }} />
          </div>
          <p style={{ fontSize:10, fontWeight:700, color:"#888", letterSpacing:0.8,
            textTransform:"uppercase", marginBottom:8 }}>Categoria</p>
          {[{ id:"all", n:"Todas", ic:"🌟" }, ...CATS].map(c => (
            <button key={c.id} onClick={() => setFilterCat(c.id)}
              style={{ display:"flex", alignItems:"center", gap:7, width:"100%", background:"none",
                border:"none", cursor:"pointer", padding:"6px 8px", borderRadius:7, marginBottom:2,
                background: filterCat===c.id ? "rgba(255,106,0,0.08)" : "transparent",
                color: filterCat===c.id ? O : "#555", textAlign:"left", fontSize:12,
                fontWeight: filterCat===c.id ? 700 : 400, transition:"all 0.2s" }}>
              <span style={{ fontSize:14 }}>{c.ic}</span> {c.n}
            </button>
          ))}
          <div style={{ height:1, background:"#F0F0F0", margin:"12px 0" }} />
          <p style={{ fontSize:10, fontWeight:700, color:"#888", letterSpacing:0.8,
            textTransform:"uppercase", marginBottom:8 }}>Ordenar</p>
          {[["destaque","Destaque"],["preco-asc","Menor Preço"],["preco-desc","Maior Preço"],["avaliacao","Melhor Avaliação"],["vendidos","Mais Vendidos"]].map(([v,l]) => (
            <button key={v} onClick={() => setSortBy(v)}
              style={{ display:"flex", alignItems:"center", gap:7, width:"100%", background:"none",
                border:"none", cursor:"pointer", padding:"6px 8px", borderRadius:7, marginBottom:2,
                background: sortBy===v ? "rgba(255,106,0,0.08)" : "transparent",
                color: sortBy===v ? O : "#555", fontSize:12, fontWeight: sortBy===v ? 700 : 400,
                transition:"all 0.2s" }}>
              {sortBy===v ? <Check size={11} color={O} /> : <div style={{ width:11 }} />} {l}
            </button>
          ))}
          <div style={{ marginTop:16, background:"#F8F8F8", borderRadius:10, padding:"10px 12px" }}>
            {[["🔒","Pagamento Seguro"],["🚚","Entrega ao Domicílio"],["✅","Sem Conta Necessária"],["⭐","4.9/5 Avaliação"]].map(([ic,t]) => (
              <div key={t} style={{ display:"flex", alignItems:"center", gap:7, fontSize:11,
                color:"#555", marginBottom:5 }}>
                <span>{ic}</span><span>{t}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          {filtered.length === 0 ? (
            <div style={{ textAlign:"center", padding:"70px 0" }}>
              <Package size={44} color="#e0e0e0" style={{ margin:"0 auto 14px" }} />
              <p style={{ fontSize:17, fontWeight:600, color:"#888" }}>Nenhum produto encontrado</p>
              <button onClick={() => { setFilterCat("all"); setSearchQ(""); }}
                style={{ marginTop:14, background:O, color:"#fff", border:"none",
                  padding:"10px 22px", borderRadius:8, cursor:"pointer", fontWeight:600 }}>
                Limpar Filtros
              </button>
            </div>
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))", gap:16 }}>
              {filtered.map(p => (
                <PCard key={p.id} prod={p} onAdd={addCart}
                  isWished={wishlist.includes(p.id)} onWish={toggleWish} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════════
  //  ADMIN DASHBOARD
  // ══════════════════════════════════════════
  const AdminView = () => {
    const kpis = [
      { ic:<DollarSign size={22}/>, label:"Receita Total (Jun)", val:"Kz\u00A03.200.000", delta:"+12.4%", up:true,  clr:"#10B981" },
      { ic:<ShoppingBag size={22}/>,label:"Encomendas",          val:String(orders.length + 412), delta:"+8.9%", up:true,  clr:"#0EA5E9" },
      { ic:<Users size={22}/>,      label:"Clientes Ativos",    val:"5.847",             delta:"+5.2%", up:true,  clr:"#7C3AED" },
      { ic:<TrendingUp size={22}/>, label:"Conversão",          val:"3.8%",              delta:"-0.3%", up:false, clr:"#EF4444" },
    ];
    const nav = [
      { ic:<BarChart2 size={16}/>,  l:"Dashboard",  v:"dashboard" },
      { ic:<ShoppingBag size={16}/>,l:"Encomendas", v:"orders"    },
      { ic:<Package size={16}/>,    l:"Produtos",   v:"products"  },
      { ic:<Users size={16}/>,      l:"Clientes",   v:"clients"   },
      { ic:<Tag size={16}/>,        l:"Promoções",  v:"promo"     },
      { ic:<Settings size={16}/>,   l:"Definições", v:"settings"  },
    ];
    return (
      <div style={{ display:"flex", minHeight:"calc(100vh - 112px)", fontFamily:"'DM Sans',sans-serif" }}>
        {/* Sidebar */}
        <div style={{ width:220, background:BK, flexShrink:0, padding:"24px 0",
          display:"flex", flexDirection:"column" }}>
          <div style={{ padding:"0 16px 18px", borderBottom:"1px solid rgba(255,255,255,0.08)" }}>
            <NEXOLogo h={28} dark={false} />
            <p style={{ color:"rgba(255,255,255,0.3)", fontSize:10, marginTop:8,
              letterSpacing:0.8, textTransform:"uppercase" }}>Painel de Administração</p>
          </div>
          <div style={{ padding:"14px 10px", flex:1 }}>
            {nav.map(n => (
              <button key={n.v} onClick={() => setAdminTab(n.v)}
                style={{ display:"flex", alignItems:"center", gap:9, width:"100%",
                  background: adminTab===n.v ? "rgba(255,106,0,0.15)" : "transparent",
                  border: adminTab===n.v ? "1px solid rgba(255,106,0,0.3)" : "1px solid transparent",
                  borderRadius:10, padding:"10px 11px", marginBottom:3, cursor:"pointer",
                  color: adminTab===n.v ? O : "rgba(255,255,255,0.6)",
                  fontSize:13, fontWeight: adminTab===n.v ? 600 : 400,
                  transition:"all 0.2s", textAlign:"left" }}>
                {n.ic} {n.l}
              </button>
            ))}
          </div>
          <div style={{ padding:"14px 10px", borderTop:"1px solid rgba(255,255,255,0.07)" }}>
            <button onClick={() => { setAdminOk(false); setView("home"); }}
              style={{ display:"flex", alignItems:"center", gap:8, width:"100%", background:"none",
                border:"none", cursor:"pointer", color:"rgba(255,255,255,0.4)",
                fontSize:13, padding:"8px 11px" }}>
              <Home size={14} /> Voltar à Loja
            </button>
            <button onClick={() => setAdminOk(false)}
              style={{ display:"flex", alignItems:"center", gap:8, width:"100%", background:"none",
                border:"none", cursor:"pointer", color:"rgba(255,255,255,0.3)",
                fontSize:12, padding:"6px 11px" }}>
              <Lock size={13} /> Terminar Sessão
            </button>
          </div>
        </div>

        {/* Main */}
        <div style={{ flex:1, background:"#F5F5F5", padding:"26px", overflowY:"auto" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:22 }}>
            <div>
              <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:800, color:"#0A0A0A" }}>
                {adminTab==="dashboard"?"Dashboard Executivo":adminTab==="orders"?"Gestão de Encomendas":
                 adminTab==="products"?"Gestão de Produtos":adminTab==="clients"?"Gestão de Clientes":
                 adminTab==="promo"?"Promoções & Cupões":"Definições"}
              </h1>
              <p style={{ color:"#888", fontSize:12, marginTop:2 }}>Sábado, 6 de Junho de 2026 · Luanda</p>
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <button style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:9,
                padding:"8px 14px", fontSize:12, fontWeight:600, cursor:"pointer",
                display:"flex", alignItems:"center", gap:5, color:"#444" }}>
                <Bell size={13} /> Notificações
                <span style={{ background:"#EF4444", color:"#fff", fontSize:9, fontWeight:700,
                  width:14, height:14, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  {orders.filter(o=>o.st==="processando").length}
                </span>
              </button>
              <button style={{ background:O, color:"#fff", border:"none", borderRadius:9,
                padding:"8px 16px", fontSize:12, fontWeight:700, cursor:"pointer" }}>
                + Novo Produto
              </button>
            </div>
          </div>

          {adminTab === "dashboard" && (
            <>
              {/* KPIs */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))", gap:14, marginBottom:20 }}>
                {kpis.map((k, i) => (
                  <div key={i} style={{ background:"#fff", borderRadius:14, padding:"18px",
                    boxShadow:"0 2px 14px rgba(0,0,0,0.06)" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                      <div style={{ width:42, height:42, borderRadius:11,
                        background:`${k.clr}18`, display:"flex", alignItems:"center",
                        justifyContent:"center", color:k.clr }}>{k.ic}</div>
                      <span style={{ fontSize:11, fontWeight:700, color: k.up?"#10B981":"#EF4444",
                        background: k.up?"#D1FAE5":"#FEE2E2", padding:"3px 8px", borderRadius:20 }}>
                        {k.delta}
                      </span>
                    </div>
                    <div style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:800, color:"#0A0A0A", marginBottom:3 }}>{k.val}</div>
                    <div style={{ fontSize:12, color:"#888" }}>{k.label}</div>
                  </div>
                ))}
              </div>

              {/* Charts row */}
              <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:14, marginBottom:20 }}>
                <div style={{ background:"#fff", borderRadius:14, padding:"20px", boxShadow:"0 2px 14px rgba(0,0,0,0.06)" }}>
                  <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:15, fontWeight:700, color:"#111", marginBottom:16 }}>
                    Receita · Jan–Jun 2026
                  </h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={REV_DATA} margin={{ top:5,right:5,bottom:0,left:0 }}>
                      <defs>
                        <linearGradient id="gR" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%"  stopColor={O}       stopOpacity={0.3}/>
                          <stop offset="95%" stopColor={O}       stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0"/>
                      <XAxis dataKey="m" tick={{ fontSize:11,fill:"#888" }} axisLine={false} tickLine={false}/>
                      <YAxis tick={{ fontSize:11,fill:"#888" }} axisLine={false} tickLine={false}/>
                      <Tooltip contentStyle={{ borderRadius:8,border:"none",boxShadow:"0 4px 20px rgba(0,0,0,0.1)",fontSize:11 }}
                        formatter={v=>`Kz ${(v*1e6).toLocaleString("pt-AO")}`}/>
                      <Area type="monotone" dataKey="r" stroke={O} strokeWidth={2.5} fill="url(#gR)" name="Receita (M Kz)"/>
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ background:"#fff", borderRadius:14, padding:"20px", boxShadow:"0 2px 14px rgba(0,0,0,0.06)" }}>
                  <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:15, fontWeight:700, color:"#111", marginBottom:4 }}>
                    Por Categoria
                  </h3>
                  <p style={{ fontSize:11, color:"#888", marginBottom:12 }}>Junho 2026</p>
                  <ResponsiveContainer width="100%" height={150}>
                    <PieChart>
                      <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={42} outerRadius={70}
                        dataKey="v" paddingAngle={3}>
                        {PIE_DATA.map((e,i) => <Cell key={i} fill={e.c}/>)}
                      </Pie>
                      <Tooltip formatter={v=>`${v}%`} contentStyle={{ borderRadius:8,fontSize:11 }}/>
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ marginTop:6 }}>
                    {PIE_DATA.map(d => (
                      <div key={d.name} style={{ display:"flex", justifyContent:"space-between",
                        alignItems:"center", marginBottom:4 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                          <div style={{ width:8,height:8,borderRadius:2,background:d.c }}/>
                          <span style={{ fontSize:11,color:"#555" }}>{d.name}</span>
                        </div>
                        <span style={{ fontSize:11,fontWeight:700,color:"#111" }}>{d.v}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent orders */}
              <div style={{ background:"#fff", borderRadius:14, padding:"20px", boxShadow:"0 2px 14px rgba(0,0,0,0.06)" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                  <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:15, fontWeight:700, color:"#111" }}>
                    Encomendas Recentes
                  </h3>
                  <button onClick={() => setAdminTab("orders")}
                    style={{ background:"none", border:"1px solid #E5E7EB", borderRadius:7,
                      padding:"5px 12px", fontSize:11, cursor:"pointer", color:"#555" }}>
                    Ver Todas
                  </button>
                </div>
                <div style={{ overflowX:"auto" }}>
                  <table style={{ width:"100%", fontSize:12, borderCollapse:"collapse" }}>
                    <thead>
                      <tr style={{ borderBottom:"2px solid #F5F5F5" }}>
                        {["ID","Cliente","Itens","Total","Estado","Data","Pagamento"].map(h => (
                          <th key={h} style={{ padding:"7px 10px", textAlign:"left", color:"#888",
                            fontWeight:600, fontSize:10, letterSpacing:0.5, textTransform:"uppercase" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0,6).map(o => (
                        <tr key={o.id} style={{ borderBottom:"1px solid #F8F8F8" }}
                          onMouseEnter={e => e.currentTarget.style.background="#FAFAFA"}
                          onMouseLeave={e => e.currentTarget.style.background="transparent"}>
                          <td style={{ padding:"10px", fontWeight:700, color:O }}>{o.id}</td>
                          <td style={{ padding:"10px", fontWeight:500, color:"#111" }}>
                            <div>{o.cl}</div>
                            {o.phone && <div style={{ fontSize:10, color:"#aaa" }}>{o.phone}</div>}
                          </td>
                          <td style={{ padding:"10px", color:"#888", textAlign:"center" }}>{o.it}</td>
                          <td style={{ padding:"10px", fontWeight:700, fontFamily:"'Syne',sans-serif" }}>{fmt(o.tot)}</td>
                          <td style={{ padding:"10px" }}><StBdg s={o.st}/></td>
                          <td style={{ padding:"10px", color:"#888" }}>{o.dt}</td>
                          <td style={{ padding:"10px", color:"#666" }}>{o.pm}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {adminTab === "orders" && (
            <div style={{ background:"#fff", borderRadius:14, padding:"20px", boxShadow:"0 2px 14px rgba(0,0,0,0.06)" }}>
              <div style={{ display:"flex", gap:8, marginBottom:16, flexWrap:"wrap" }}>
                {["Todas","Processando","Enviado","Entregue","Cancelado"].map(f => (
                  <button key={f} style={{ background: f==="Todas"?O:"#F5F5F5",
                    color: f==="Todas"?"#fff":"#555", border:"none", borderRadius:7,
                    padding:"6px 14px", fontSize:11, fontWeight:600, cursor:"pointer" }}>{f}</button>
                ))}
                <div style={{ marginLeft:"auto", background:"rgba(16,185,129,0.1)", borderRadius:7,
                  padding:"6px 14px", fontSize:11, fontWeight:700, color:"#065F46",
                  display:"flex", alignItems:"center", gap:4 }}>
                  <Check size={12}/> {orders.filter(o=>o.st==="entregue").length} entregues
                </div>
              </div>
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", fontSize:12, borderCollapse:"collapse" }}>
                  <thead>
                    <tr style={{ borderBottom:"2px solid #F5F5F5" }}>
                      {["ID","Cliente","Telefone","Endereço","Itens","Total","Estado","Data","Método"].map(h => (
                        <th key={h} style={{ padding:"8px 10px", textAlign:"left", color:"#888",
                          fontWeight:600, fontSize:10, letterSpacing:0.5, textTransform:"uppercase" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(o => (
                      <tr key={o.id} style={{ borderBottom:"1px solid #F8F8F8" }}>
                        <td style={{ padding:"10px", fontWeight:700, color:O, whiteSpace:"nowrap" }}>{o.id}</td>
                        <td style={{ padding:"10px", fontWeight:500, color:"#111", whiteSpace:"nowrap" }}>{o.cl}</td>
                        <td style={{ padding:"10px", color:"#666" }}>{o.phone||"—"}</td>
                        <td style={{ padding:"10px", color:"#666", fontSize:11, maxWidth:160,
                          overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{o.address||"—"}</td>
                        <td style={{ padding:"10px", color:"#888", textAlign:"center" }}>{o.it}</td>
                        <td style={{ padding:"10px", fontWeight:700 }}>{fmt(o.tot)}</td>
                        <td style={{ padding:"10px" }}><StBdg s={o.st}/></td>
                        <td style={{ padding:"10px", color:"#888", whiteSpace:"nowrap" }}>{o.dt}</td>
                        <td style={{ padding:"10px", color:"#666" }}>{o.pm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {adminTab === "products" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
                <div style={{ position:"relative" }}>
                  <input placeholder="Pesquisar produto..." style={{ padding:"8px 10px 8px 28px",
                    borderRadius:9, border:"1px solid #E5E7EB", fontSize:12, width:260,
                    outline:"none" }}/>
                  <Search size={12} style={{ position:"absolute", left:9, top:"50%", transform:"translateY(-50%)", color:"#aaa" }}/>
                </div>
                <button style={{ background:O, color:"#fff", border:"none", borderRadius:9,
                  padding:"8px 16px", fontSize:12, fontWeight:700, cursor:"pointer",
                  display:"flex", alignItems:"center", gap:5 }}>
                  <Plus size={13} /> Novo Produto
                </button>
              </div>
              <div style={{ background:"#fff", borderRadius:14, boxShadow:"0 2px 14px rgba(0,0,0,0.06)", overflowX:"auto" }}>
                <table style={{ width:"100%", fontSize:12, borderCollapse:"collapse" }}>
                  <thead>
                    <tr style={{ borderBottom:"2px solid #F5F5F5" }}>
                      {["Produto","Categoria","Preço","Stock","Vendidos","Avaliação","Ações"].map(h => (
                        <th key={h} style={{ padding:"11px 14px", textAlign:"left", color:"#888",
                          fontWeight:600, fontSize:10, textTransform:"uppercase", letterSpacing:0.5 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {PRODS.map(p => (
                      <tr key={p.id} style={{ borderBottom:"1px solid #F8F8F8" }}
                        onMouseEnter={e => e.currentTarget.style.background="#FAFAFA"}
                        onMouseLeave={e => e.currentTarget.style.background="transparent"}>
                        <td style={{ padding:"10px 14px" }}>
                          <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                            <div style={{ width:38,height:38,borderRadius:8,background:p.bg,
                              display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0 }}>{p.em}</div>
                            <span style={{ fontWeight:600, color:"#111" }}>{p.n}</span>
                          </div>
                        </td>
                        <td style={{ padding:"10px 14px", color:"#888" }}>{CATS.find(c=>c.id===p.cat)?.n}</td>
                        <td style={{ padding:"10px 14px", fontWeight:700, color:O }}>{fmt(p.p)}</td>
                        <td style={{ padding:"10px 14px" }}>
                          <span style={{ color:p.stk<=10?"#EF4444":"#10B981", fontWeight:700 }}>{p.stk}</span>
                          {p.stk<=10 && <AlertTriangle size={11} color="#EF4444" style={{ marginLeft:3,verticalAlign:"middle" }}/>}
                        </td>
                        <td style={{ padding:"10px 14px", color:"#555" }}>{p.sold.toLocaleString()}</td>
                        <td style={{ padding:"10px 14px" }}>
                          <div style={{ display:"flex",alignItems:"center",gap:3 }}>
                            <Star size={10} fill={O} color={O}/><span style={{ fontWeight:600 }}>{p.r}</span>
                          </div>
                        </td>
                        <td style={{ padding:"10px 14px" }}>
                          <div style={{ display:"flex",gap:5 }}>
                            <button style={{ background:"#F5F5F5",border:"none",borderRadius:6,
                              padding:"4px 9px",fontSize:10,cursor:"pointer",color:"#555" }}>Editar</button>
                            <button style={{ background:"#FEE2E2",border:"none",borderRadius:6,
                              padding:"4px 9px",fontSize:10,cursor:"pointer",color:"#EF4444" }}>Rem.</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {["clients","promo","settings"].includes(adminTab) && (
            <div style={{ background:"#fff", borderRadius:14, padding:"48px",
              textAlign:"center", boxShadow:"0 2px 14px rgba(0,0,0,0.06)" }}>
              <div style={{ width:72, height:72, borderRadius:18, background:"rgba(255,106,0,0.1)",
                display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 18px" }}>
                {adminTab==="clients"?<Users size={32} color={O}/>:adminTab==="promo"?<Tag size={32} color={O}/>:<Settings size={32} color={O}/>}
              </div>
              <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:700, color:"#111", marginBottom:8 }}>
                {adminTab==="clients"?"Gestão de Clientes":adminTab==="promo"?"Promoções & Cupões (NEXO10, PROMO20, DESCONTO25...)":"Definições da Plataforma"}
              </h3>
              <p style={{ color:"#888", fontSize:14 }}>Módulo disponível na versão de produção completa (Next.js + PostgreSQL).</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ══════════════════════════════════════════
  //  RENDER
  // ══════════════════════════════════════════
  return (
    <div style={{ fontFamily:"'DM Sans',sans-serif", background:"#F5F5F5", minHeight:"100vh" }}>
      <style>{`
        @keyframes slideUp { from{opacity:0;transform:translateX(-50%) translateY(16px);}to{opacity:1;transform:translateX(-50%) translateY(0);} }
        *{box-sizing:border-box;}
        ::-webkit-scrollbar{width:5px;height:5px;}
        ::-webkit-scrollbar-thumb{background:${O};border-radius:4px;}
        ::-webkit-scrollbar-track{background:#f1f1f1;}
      `}</style>

      <LinksBar />
      <TopBar />
      <Navbar />
      <CartSidebar />
      <Toast />

      {/* Main views */}
      {view === "home"     && <HomeView />}
      {view === "shop"     && <ShopView />}
      {view === "checkout" && <CheckoutView />}
      {view === "success"  && <SuccessView />}
      {view === "admin"    && (adminOk ? <AdminView /> : <AdminLoginView />)}

      {/* WhatsApp floating */}
      <a href="https://wa.me/244936218625"
        style={{ position:"fixed", bottom:26, right:26, zIndex:20,
          width:54, height:54, borderRadius:"50%", background:"#25D366",
          display:"flex", alignItems:"center", justifyContent:"center",
          boxShadow:"0 6px 24px rgba(37,211,102,0.5)", textDecoration:"none",
          transition:"all 0.3s" }}
        onMouseEnter={e => e.currentTarget.style.transform="scale(1.12)"}
        onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}>
        <MessageCircle size={26} color="#fff" fill="#fff" />
      </a>
    </div>
  );
}
