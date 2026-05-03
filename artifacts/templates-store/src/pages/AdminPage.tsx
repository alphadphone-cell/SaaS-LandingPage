import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowLeft, RefreshCw, TrendingUp, ShoppingBag, Users, DollarSign,
  Clock, Mail, Package, AlertCircle, Loader2, Layers, Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";

function downloadCsv(filename: string, rows: string[][]) {
  const csv = rows.map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

interface Stats {
  totalOrders: number;
  totalRevenue: number;
  avgOrderValue: number;
  waitlistCount: number;
}

interface OrderItem {
  id: number;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  email: string;
  total: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
}

interface WaitlistEntry {
  id: number;
  email: string;
  name: string | null;
  source: string | null;
  createdAt: string;
}

interface AdminOverview {
  stats: Stats;
  recentOrders: Order[];
  recentWaitlist: WaitlistEntry[];
}

function useAdminOverview() {
  return useQuery<AdminOverview>({
    queryKey: ["admin", "overview"],
    queryFn: async () => {
      const res = await fetch("/api/admin/overview");
      if (!res.ok) throw new Error("Failed to load admin data");
      return res.json();
    },
    refetchInterval: 30_000,
  });
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
  }).format(new Date(iso));
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

const SOURCE_LABELS: Record<string, string> = {
  hero: "Hero",
  navbar: "Navbar",
  "navbar-mobile": "Mobile Nav",
  "cta-section": "CTA",
  "smoke-test": "Test",
};

export default function AdminPage() {
  const { data, isLoading, isError, refetch, isFetching, dataUpdatedAt } = useAdminOverview();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              <span className="text-sm font-medium hidden sm:inline">Back to site</span>
            </Link>
            <span className="text-border/50">|</span>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                <Layers className="w-4 h-4 text-primary" />
              </div>
              <span className="font-bold text-base">Flowkit Admin</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {dataUpdatedAt > 0 && (
              <span className="text-xs text-muted-foreground/60 hidden sm:block">
                Updated {timeAgo(new Date(dataUpdatedAt).toISOString())}
              </span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              disabled={isFetching}
              className="rounded-xl gap-2 h-9"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8">

        {/* Loading */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center gap-3 py-32 text-muted-foreground"
            >
              <Loader2 className="w-6 h-6 animate-spin" />
              <span>Loading dashboard…</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error */}
        {isError && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center gap-4 py-32 text-muted-foreground"
          >
            <AlertCircle className="w-10 h-10 text-destructive/60" />
            <p>Failed to load admin data.</p>
            <Button variant="outline" onClick={() => refetch()} className="rounded-xl gap-2">
              <RefreshCw className="w-4 h-4" /> Try again
            </Button>
          </motion.div>
        )}

        {data && (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            {/* Page title */}
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
              <p className="text-muted-foreground text-sm mt-0.5">Real-time store overview — auto-refreshes every 30s</p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: "Total Revenue",
                  value: `$${data.stats.totalRevenue.toLocaleString()}`,
                  icon: <DollarSign className="w-5 h-5" />,
                  color: "text-emerald-500",
                  bg: "bg-emerald-500/10",
                  sub: "All time",
                },
                {
                  label: "Orders",
                  value: data.stats.totalOrders,
                  icon: <ShoppingBag className="w-5 h-5" />,
                  color: "text-violet-500",
                  bg: "bg-violet-500/10",
                  sub: "Completed",
                },
                {
                  label: "Waitlist",
                  value: data.stats.waitlistCount,
                  icon: <Users className="w-5 h-5" />,
                  color: "text-amber-500",
                  bg: "bg-amber-500/10",
                  sub: "Signups",
                },
                {
                  label: "Avg Order",
                  value: `$${data.stats.avgOrderValue}`,
                  icon: <TrendingUp className="w-5 h-5" />,
                  color: "text-blue-500",
                  bg: "bg-blue-500/10",
                  sub: "Per order",
                },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, type: "spring", stiffness: 260, damping: 28 }}
                  className="p-5 rounded-2xl border border-border/50 bg-card hover:border-border transition-colors"
                >
                  <div className={`w-9 h-9 rounded-xl ${stat.bg} flex items-center justify-center mb-4 ${stat.color}`}>
                    {stat.icon}
                  </div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">{stat.label}</p>
                  <p className="text-3xl font-black tracking-tight">{stat.value}</p>
                  <p className="text-xs text-muted-foreground/60 mt-1">{stat.sub}</p>
                </motion.div>
              ))}
            </div>

            {/* Two-column tables */}
            <div className="grid lg:grid-cols-2 gap-6">

              {/* Orders table */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="rounded-2xl border border-border/50 bg-card overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-border/50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-violet-500" />
                    <h2 className="font-semibold">Recent Orders</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 px-2 gap-1 text-xs text-muted-foreground hover:text-foreground"
                      onClick={() => {
                        const rows = [
                          ["Order ID", "Email", "Total ($)", "Status", "Items", "Date"],
                          ...data.recentOrders.map(o => [
                            o.id,
                            o.email,
                            String(o.total),
                            o.status,
                            o.items.map(i => `${i.productId}×${i.quantity}`).join("; "),
                            new Date(o.createdAt).toISOString(),
                          ]),
                        ];
                        downloadCsv("orders.csv", rows);
                      }}
                    >
                      <Download className="w-3 h-3" /> Export
                    </Button>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                      {data.recentOrders.length} total
                    </span>
                  </div>
                </div>

                {data.recentOrders.length === 0 ? (
                  <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted-foreground/50">
                    <Package className="w-8 h-8" />
                    <p className="text-sm">No orders yet</p>
                  </div>
                ) : (
                  <div className="divide-y divide-border/40 max-h-[520px] overflow-y-auto">
                    {data.recentOrders.map((order, i) => (
                      <motion.div
                        key={order.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.35 + i * 0.04 }}
                        className="px-6 py-4 hover:bg-muted/30 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-medium text-sm truncate">{order.email}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-muted-foreground">
                                {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                              </span>
                              <span className="text-muted-foreground/40">·</span>
                              <span className="inline-flex items-center gap-1 text-xs text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full font-medium">
                                {order.status}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {order.items.map(item => (
                                <span key={item.id} className="text-[10px] bg-muted text-muted-foreground px-1.5 py-0.5 rounded font-mono">
                                  {item.productId} ×{item.quantity}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-bold text-lg">${order.total}</p>
                            <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1 justify-end">
                              <Clock className="w-3 h-3" /> {timeAgo(order.createdAt)}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* Waitlist table */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="rounded-2xl border border-border/50 bg-card overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-border/50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-amber-500" />
                    <h2 className="font-semibold">Waitlist Signups</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 px-2 gap-1 text-xs text-muted-foreground hover:text-foreground"
                      onClick={() => {
                        const rows = [
                          ["ID", "Name", "Email", "Source", "Date"],
                          ...data.recentWaitlist.map(w => [
                            String(w.id),
                            w.name ?? "",
                            w.email,
                            w.source ?? "",
                            new Date(w.createdAt).toISOString(),
                          ]),
                        ];
                        downloadCsv("waitlist.csv", rows);
                      }}
                    >
                      <Download className="w-3 h-3" /> Export
                    </Button>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                      {data.recentWaitlist.length} total
                    </span>
                  </div>
                </div>

                {data.recentWaitlist.length === 0 ? (
                  <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted-foreground/50">
                    <Mail className="w-8 h-8" />
                    <p className="text-sm">No signups yet</p>
                  </div>
                ) : (
                  <div className="divide-y divide-border/40 max-h-[520px] overflow-y-auto">
                    {data.recentWaitlist.map((entry, i) => (
                      <motion.div
                        key={entry.id}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + i * 0.03 }}
                        className="px-6 py-4 hover:bg-muted/30 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 min-w-0">
                              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                                {(entry.name ?? entry.email)[0].toUpperCase()}
                              </div>
                              <div className="min-w-0">
                                {entry.name && (
                                  <p className="font-medium text-sm leading-none mb-0.5 truncate">{entry.name}</p>
                                )}
                                <p className={`text-muted-foreground truncate ${entry.name ? "text-xs" : "text-sm font-medium"}`}>
                                  {entry.email}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            {entry.source && (
                              <span className="text-[10px] font-semibold uppercase tracking-wider bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
                                {SOURCE_LABELS[entry.source] ?? entry.source}
                              </span>
                            )}
                            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1 justify-end">
                              <Clock className="w-3 h-3" /> {timeAgo(entry.createdAt)}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
