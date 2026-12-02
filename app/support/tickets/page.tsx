// app/support/tickets/page.tsx
"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useFeedback } from "@/context/FeedbackContext";
import Link from "next/link";
import {
  MessageSquare,
  Send,
  ArrowLeft,
  Plus,
  ShieldCheck,
  User,
  Headphones,
  Lock,
} from "lucide-react";
import {
  parseTicketThread,
  appendTicketMessage,
  getLatestMessagePreview,
} from "@/lib/support-chat";

const supabase = createClient();

interface SupportTicket {
  id: number;
  name: string;
  email: string;
  order_id: string | null;
  category: string;
  message: string;
  status: string;
  attachment_url: string | null;
  created_at: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  general: "General Hardware Inquiry",
  order_issue: "Order & Build Status",
  byop: "Bring Your Own Parts (BYOP)",
  warranty: "Warranty & RMA Claim",
};

function statusBadge(status: string) {
  switch (status) {
    case "open":
      return "border-red-500/40 bg-red-950/40 text-red-400";
    case "in_progress":
      return "border-amber-500/40 bg-amber-950/40 text-amber-300";
    case "closed":
      return "border-emerald-500/40 bg-emerald-950/40 text-emerald-400";
    default:
      return "border-zinc-700 bg-zinc-900 text-zinc-300";
  }
}

export default function CustomerSupportChatPage() {
  const { user, loading: authLoading, signInWithGoogle } = useAuth();
  const { showToast } = useFeedback();
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    if (!user?.email) {
      Promise.resolve().then(() => setLoading(false));
      return;
    }

    async function fetchMyTickets() {
      setLoading(true);
      const { data, error } = await supabase
        .from("support_tickets")
        .select("*")
        .eq("email", user!.email!)
        .order("created_at", { ascending: false });

      if (!error && data) {
        const rows = data as SupportTicket[];
        setTickets(rows);
        if (rows.length > 0) {
          setSelectedId((prev) => prev ?? rows[0].id);
        }
      }
      setLoading(false);
    }

    fetchMyTickets();
  }, [user, authLoading]);

  const activeTicket = tickets.find((t) => t.id === selectedId) ?? tickets[0] ?? null;

  async function handleSendReply() {
    if (!user || !activeTicket || !replyText.trim()) return;
    if (activeTicket.status === "closed") {
      showToast("This ticket is closed. Please open a new support ticket if you need further help.", "info");
      return;
    }
    setSending(true);

    const updatedRaw = appendTicketMessage(
      activeTicket.message,
      activeTicket.name,
      activeTicket.created_at,
      {
        sender: "customer",
        author: activeTicket.name || user.email || "Customer",
        text: replyText.trim(),
      }
    );

    const { error } = await supabase
      .from("support_tickets")
      .update({
        message: updatedRaw,
      })
      .eq("id", activeTicket.id);

    setSending(false);

    if (error) {
      showToast("Could not send reply: " + error.message, "error");
      return;
    }

    setTickets((prev) =>
      prev.map((t) =>
        t.id === activeTicket.id
          ? {
              ...t,
              message: updatedRaw,
            }
          : t
      )
    );
    setReplyText("");
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />

      <section className="border-b border-zinc-800/80 bg-zinc-950/80 px-6 py-5 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/support"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Support Center</span>
            </Link>
            <h1 className="mt-1.5 text-2xl font-black text-white sm:text-3xl">
              My Support <span className="text-red-500">Ticket Chat</span>
            </h1>
          </div>

          <Link
            href="/support"
            className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-700"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Raise New Ticket</span>
          </Link>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-6 lg:px-8">
        {authLoading || loading ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-12 text-center text-xs text-zinc-400">
            Loading your support conversations...
          </div>
        ) : !user ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-12 text-center">
            <MessageSquare className="mx-auto h-10 w-10 text-red-500 mb-3" />
            <h2 className="text-lg font-bold text-white">Sign In to View Your Support Chat</h2>
            <p className="mt-1 text-xs text-zinc-400">
              Sign in with the email you used when submitting your support ticket.
            </p>
            <button
              type="button"
              onClick={signInWithGoogle}
              className="mt-5 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-700"
            >
              Sign In with Google
            </button>
          </div>
        ) : tickets.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-12 text-center">
            <Headphones className="mx-auto h-10 w-10 text-zinc-600 mb-3" />
            <h2 className="text-lg font-bold text-white">No Support Tickets Yet</h2>
            <p className="mt-1 text-xs text-zinc-400">
              Need help with an order, warranty, or BYOP build? Raise a ticket and chat directly with our engineers.
            </p>
            <Link
              href="/support"
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-700"
            >
              <Plus className="h-4 w-4" />
              <span>Raise a Support Ticket</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Sidebar: All Tickets */}
            <div className="space-y-2.5 lg:col-span-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 px-1">
                Your Tickets ({tickets.length})
              </div>
              <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
                {tickets.map((t) => {
                  const isActive = activeTicket?.id === t.id;
                  const preview = getLatestMessagePreview(t.message, t.name, t.created_at);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedId(t.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition ${
                        isActive
                          ? "border-red-600 bg-red-600/10"
                          : "border-zinc-800 bg-zinc-950 hover:border-zinc-700"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">
                          Ticket #{t.id}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${statusBadge(
                            t.status
                          )}`}
                        >
                          {t.status.replace("_", " ")}
                        </span>
                      </div>
                      <span className="mt-1 block text-[11px] font-semibold text-zinc-400">
                        {CATEGORY_LABELS[t.category] ?? t.category}
                        {t.order_id ? ` • Order #${t.order_id}` : ""}
                      </span>
                      <p className="mt-1.5 truncate text-xs text-zinc-300">
                        {preview}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Pane: Proper Chat Box */}
            {activeTicket && (
              <div className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-950 lg:col-span-8 h-[560px] overflow-hidden">
                {/* Chat Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 px-5 py-4 bg-zinc-900/50">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-bold text-white">
                        Ticket #{activeTicket.id} — {CATEGORY_LABELS[activeTicket.category] ?? activeTicket.category}
                      </h2>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusBadge(
                          activeTicket.status
                        )}`}
                      >
                        {activeTicket.status.replace("_", " ")}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-zinc-400">
                      Opened on {new Date(activeTicket.created_at).toLocaleString("en-IN")}
                      {activeTicket.order_id ? ` • Order #${activeTicket.order_id}` : ""}
                    </p>
                  </div>

                  {activeTicket.attachment_url && (
                    <a
                      href={activeTicket.attachment_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-[11px] font-semibold text-zinc-300 hover:border-red-500 hover:text-white"
                    >
                      View Attachment
                    </a>
                  )}
                </div>

                {/* Chat Messages Stream */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {parseTicketThread(
                    activeTicket.message,
                    activeTicket.name,
                    activeTicket.created_at
                  ).map((msg, idx) => {
                    const isCustomer = msg.sender === "customer";
                    return (
                      <div
                        key={idx}
                        className={`flex flex-col ${isCustomer ? "items-end" : "items-start"}`}
                      >
                        <div className="mb-1 flex items-center gap-1.5 text-[10px] text-zinc-500">
                          {isCustomer ? (
                            <>
                              <span>You</span>
                              <User className="h-3 w-3 text-zinc-400" />
                            </>
                          ) : (
                            <>
                              <ShieldCheck className="h-3 w-3 text-red-400" />
                              <span className="font-bold text-red-400">
                                {msg.author || "Zen PCs Support"}
                              </span>
                            </>
                          )}
                          <span>•</span>
                          <span>
                            {new Date(msg.timestamp).toLocaleTimeString("en-IN", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <div
                          className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                            isCustomer
                              ? "bg-red-600 text-white rounded-tr-sm"
                              : "border border-zinc-800 bg-zinc-900 text-zinc-200 rounded-tl-sm"
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Message Input Bar (Locked when ticket is closed) */}
                {activeTicket.status === "closed" ? (
                  <div className="border-t border-zinc-800 bg-zinc-900/50 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <Lock className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>
                        This ticket has been <strong className="text-white">closed</strong> by Zen PCs support. Replies from customers are disabled.
                      </span>
                    </div>
                    <Link
                      href="/support"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-700"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      New Ticket
                    </Link>
                  </div>
                ) : (
                  <div className="border-t border-zinc-800 bg-zinc-900/40 p-4">
                    <div className="flex gap-2.5">
                      <input
                        type="text"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSendReply();
                          }
                        }}
                        placeholder="Type a message to Zen PCs support..."
                        className="flex-1 rounded-xl border border-zinc-800 bg-black px-4 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-red-500"
                      />
                      <button
                        type="button"
                        disabled={sending || !replyText.trim()}
                        onClick={handleSendReply}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>{sending ? "Sending..." : "Send"}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
