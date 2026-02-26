import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase, type RSVPEntry } from "@/lib/supabase";
import {
  Users,
  UserCheck,
  UserX,
  Heart,
  LogOut,
  Loader2,
  MessageSquareHeart,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<RSVPEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("admin_auth") !== "true") {
      navigate("/admin", { replace: true });
      return;
    }
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    setLoading(true);
    const { data: rows } = await supabase
      .from("rsvp")
      .select("*")
      .order("created_at", { ascending: false });
    setData(rows ?? []);
    setLoading(false);
  };

  const logout = () => {
    sessionStorage.removeItem("admin_auth");
    navigate("/admin");
  };

  /* ── Derived stats ── */
  const attending = data.filter((r) => r.attending);
  const declining = data.filter((r) => !r.attending);
  const totalGuests = attending.reduce((sum, r) => sum + 1 + r.guest_count, 0);
  const totalAdditional = attending.reduce((sum, r) => sum + r.guest_count, 0);
  const wishes = data.filter((r) => r.wish && r.wish.trim().length > 0);

  if (loading) {
    return (
      <main className="pt-16 min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </main>
    );
  }

  return (
    <main className="pt-16 min-h-screen">
      {/* Header */}
      <div className="border-b border-border">
        <div className="container mx-auto max-w-5xl px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl md:text-3xl text-foreground">Wedding Dashboard</h1>
            <p className="text-sm text-muted-foreground font-sans mt-1">March 21, 2026</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={fetchData} className="font-sans text-xs gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh
            </Button>
            <Button variant="ghost" size="sm" onClick={logout} className="font-sans text-xs gap-1.5 text-muted-foreground">
              <LogOut className="w-3.5 h-3.5" />
              Log out
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-5xl px-6 py-8 space-y-8">
        {/* ── Stat Cards ── */}
        <div className="grid grid-cols-3 gap-4">
          <StatCard icon={<Users className="w-5 h-5" />} label="Total RSVPs" value={data.length} />
          <StatCard icon={<UserX className="w-5 h-5" />} label="Declined" value={declining.length} />
          <StatCard icon={<Heart className="w-5 h-5" />} label="Total Guests" value={totalGuests} accent />
        </div>

        {/* ── Tabs ── */}
        <Tabs defaultValue="guests" className="space-y-4">
          <TabsList className="font-sans">
            <TabsTrigger value="guests" className="gap-1.5 text-xs tracking-wide uppercase">
              <UserCheck className="w-3.5 h-3.5" />
              Guest List
            </TabsTrigger>
            <TabsTrigger value="wishes" className="gap-1.5 text-xs tracking-wide uppercase">
              <MessageSquareHeart className="w-3.5 h-3.5" />
              Wishes ({wishes.length})
            </TabsTrigger>
          </TabsList>

          {/* ── Guest List Tab ── */}
          <TabsContent value="guests">
            <div className="rounded-lg border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-sans text-xs uppercase tracking-wide">Name</TableHead>
                    <TableHead className="font-sans text-xs uppercase tracking-wide">Status</TableHead>
                    <TableHead className="font-sans text-xs uppercase tracking-wide text-center">+&nbsp;Guests</TableHead>
                    <TableHead className="font-sans text-xs uppercase tracking-wide text-center">Total</TableHead>
                    <TableHead className="font-sans text-xs uppercase tracking-wide">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-muted-foreground font-sans py-12">
                        No RSVPs yet
                      </TableCell>
                    </TableRow>
                  ) : (
                    data.map((r) => (
                      <TableRow key={r.id}>
                        <TableCell className="font-sans font-medium">{r.name}</TableCell>
                        <TableCell>
                          <span
                            className={[
                              "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-sans font-medium",
                              r.attending
                                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400"
                                : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
                            ].join(" ")}
                          >
                            {r.attending ? "Attending" : "Declined"}
                          </span>
                        </TableCell>
                        <TableCell className="text-center font-sans">{r.attending ? r.guest_count : "—"}</TableCell>
                        <TableCell className="text-center font-sans font-medium">
                          {r.attending ? 1 + r.guest_count : "—"}
                        </TableCell>
                        <TableCell className="text-muted-foreground font-sans text-sm">
                          {r.created_at ? new Date(r.created_at).toLocaleDateString() : "—"}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* ── Wishes Tab ── */}
          <TabsContent value="wishes">
            {wishes.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground font-sans">
                <MessageSquareHeart className="w-10 h-10 mx-auto mb-3 opacity-40" />
                <p>No wishes yet</p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {wishes.map((r) => (
                  <div key={r.id} className="rounded-lg border border-border p-5 space-y-3">
                    <p className="font-sans text-foreground leading-relaxed">{r.wish}</p>
                    <div className="flex items-center justify-between">
                      <p className="font-sans text-sm text-muted-foreground">— {r.name}</p>
                      <p className="text-xs text-muted-foreground font-sans">
                        {r.created_at ? new Date(r.created_at).toLocaleDateString() : ""}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
};

/* ── Small stat card component ── */
const StatCard = ({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  accent?: boolean;
}) => (
  <div className="rounded-lg border border-border p-4 space-y-2">
    <div className="flex items-center gap-2 text-muted-foreground">{icon}<span className="font-sans text-xs uppercase tracking-wide">{label}</span></div>
    <p className={`font-serif text-3xl ${accent ? "text-foreground" : "text-muted-foreground"}`}>{value}</p>
  </div>
);

export default AdminDashboard;
