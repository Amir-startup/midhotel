"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ShieldCheck,
  UserCheck,
  Users,
  DollarSign,
  Calendar,
  Phone,
  Database,
  LogOut,
  Plus,
} from "lucide-react";
import { MANAGERS_DATA, type ManagerItem } from "@/lib/data";
import { useBookingsStore } from "@/lib/store";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

type StaffRole = "admin" | "manager";

interface StaffSession {
  name: string;
  email: string;
  role: StaffRole;
  phone: string;
}

export default function AdminPortalPage() {
  const {
    bookings,
    totalGuestsCount,
    totalAdultsCount,
    totalChildrenCount,
    totalRevenue,
    updateBookingStatus,
  } = useBookingsStore();

  const [session, setSession] = useState<StaffSession | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(() =>
    Boolean(getSupabaseClient() && isSupabaseConfigured)
  );
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [selectedRole, setSelectedRole] = useState<StaffRole>("admin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");

  const [staffList, setStaffList] = useState<ManagerItem[]>(MANAGERS_DATA);
  const [newStaffName, setNewStaffName] = useState("");
  const [newStaffPhone, setNewStaffPhone] = useState("");
  const [newStaffRole, setNewStaffRole] = useState<StaffRole>("manager");

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase || !isSupabaseConfigured) {
      return;
    }

    const syncSession = async () => {
      const { data } = await supabase.auth.getSession();
      const user = data.session?.user;
      if (user) {
        const meta = user.user_metadata ?? {};
        setSession({
          name: String(meta.full_name || user.email || "Staff"),
          email: user.email ?? "",
          role: meta.role === "manager" ? "manager" : "admin",
          phone: String(meta.phone || "+998 90 123-45-67"),
        });
      }
      setAuthLoading(false);
    };

    void syncSession();

    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      const user = nextSession?.user;
      if (user) {
        const meta = user.user_metadata ?? {};
        setSession({
          name: String(meta.full_name || user.email || "Staff"),
          email: user.email ?? "",
          role: meta.role === "manager" ? "manager" : "admin",
          phone: String(meta.phone || "+998 90 123-45-67"),
        });
      } else {
        setSession(null);
      }
    });

    return () => {
      sub.subscription.unsubscribe();
    };
  }, []);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthMessage("");
    setAuthSuccess("");

    const supabase = getSupabaseClient();
    if (!supabase || !isSupabaseConfigured) {
      setAuthMessage(
        "Supabase не настроен. Проверьте NEXT_PUBLIC_SUPABASE_URL и NEXT_PUBLIC_SUPABASE_ANON_KEY в .env."
      );
      return;
    }

    if (authMode === "register") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, role: selectedRole, phone },
        },
      });
      if (error) {
        setAuthMessage(error.message);
        return;
      }
      await supabase.from("staff_profiles").upsert({
        auth_user_id: data.user?.id,
        full_name: fullName,
        email,
        role: selectedRole,
        phone,
      });
      if (data.session?.user) {
        setSession({
          name: fullName,
          email,
          role: selectedRole,
          phone,
        });
      } else {
        setAuthSuccess(
          "Аккаунт создан! Подтвердите email (если включено в Supabase) и войдите."
        );
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setAuthMessage(error.message);
        return;
      }
      if (data.user) {
        const meta = data.user.user_metadata ?? {};
        setSession({
          name: String(meta.full_name || data.user.email || "Staff"),
          email: data.user.email ?? email,
          role: meta.role === "manager" ? "manager" : selectedRole,
          phone: String(meta.phone || "+998 90 123-45-67"),
        });
      }
    }
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
  };

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffName.trim() || !newStaffPhone.trim()) return;
    const supabase = getSupabaseClient();
    if (supabase && isSupabaseConfigured) {
      await supabase.from("staff_profiles").insert({
        full_name: newStaffName.trim(),
        email: `${newStaffName.trim().toLowerCase().replace(/\s+/g, ".")}@midhotel.uz`,
        role: newStaffRole,
        phone: newStaffPhone.trim(),
      });
    }
    const added: ManagerItem = {
      id: `mgr-${Date.now()}`,
      name: newStaffName.trim(),
      role: newStaffRole,
      title: {
        ru:
          newStaffRole === "admin"
            ? "Администратор отеля"
            : "Менеджер-регистратор",
        en: newStaffRole === "admin" ? "Hotel Administrator" : "Reservations Manager",
        uz: newStaffRole === "admin" ? "Mehmonxona administratori" : "Bron menejeri",
      },
      phone: newStaffPhone.trim(),
      languages: "RU • EN • UZ",
      shift: {
        ru: "Гибкая смена",
        en: "Flexible Shift",
        uz: "Moslashuvchan smena",
      },
      bio: {
        ru: "Сотрудник службы заботы о гостях MidHotel.",
        en: "MidHotel guest care team member.",
        uz: "MidHotel jamoasi a'zosi.",
      },
    };
    setStaffList((prev) => [...prev, added]);
    setNewStaffName("");
    setNewStaffPhone("");
  };

  return (
    <div className="min-h-screen bg-[#f5f2ef] text-[#282727]">
      <header className="border-b border-[#dfd3c0] bg-[#faf7f2] px-4 sm:px-8 py-4">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#ebe3d5] px-4 py-2 text-xs font-semibold text-[#282727] hover:bg-[#dfd3c0] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              На сайт MidHotel
            </Link>
            <div className="flex items-center gap-2.5">
              <img
                src="/images/midhotel-logo.jpg"
                alt="MidHotel"
                className="h-9 w-9 rounded-full object-cover border border-[#b89b72]"
              />
              <div>
                <h1 className="font-display text-xl font-semibold">
                  MidHotel Staff Portal
                </h1>
                <p className="text-[11px] text-[#7a6b58]">
                  Авторизация и панель Администратора / Менеджера
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ebe3d5] px-3 py-1.5 text-xs font-medium text-[#344541]">
              <Database className="h-3.5 w-3.5 text-[#10e98e]" />
              {isSupabaseConfigured ? "Supabase Live" : "Supabase Offline"}
            </span>
            {session && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#282727] text-[#f5f2ef] px-4 py-1.5 text-xs font-semibold hover:bg-[#344541] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Выйти ({session.role})
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-8 py-10">
        {authLoading ? (
          <div className="text-center py-20 text-sm text-[#6b6257]">
            Проверка сессии Supabase...
          </div>
        ) : !session ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-lg rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-8 shadow-xl space-y-6"
          >
            <div className="text-center space-y-2">
              <ShieldCheck className="h-10 w-10 mx-auto text-[#344541]" />
              <h2 className="font-display text-3xl font-semibold">
                {authMode === "login"
                  ? "Вход для персонала"
                  : "Регистрация персонала"}
              </h2>
              <p className="text-xs text-[#6b6257]">
                Настоящая авторизация через Supabase Auth
              </p>
            </div>

            <div className="grid grid-cols-2 rounded-full bg-[#ebe3d5] p-1">
              <button
                type="button"
                onClick={() => setAuthMode("login")}
                className={`py-2 rounded-full text-xs font-semibold cursor-pointer ${
                  authMode === "login"
                    ? "bg-[#344541] text-[#f5f2ef]"
                    : "text-[#5c554c]"
                }`}
              >
                Вход
              </button>
              <button
                type="button"
                onClick={() => setAuthMode("register")}
                className={`py-2 rounded-full text-xs font-semibold cursor-pointer ${
                  authMode === "register"
                    ? "bg-[#344541] text-[#f5f2ef]"
                    : "text-[#5c554c]"
                }`}
              >
                Регистрация
              </button>
            </div>

            {authMode === "register" && (
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedRole("admin")}
                  className={`rounded-2xl p-4 border text-left transition-all cursor-pointer ${
                    selectedRole === "admin"
                      ? "bg-[#344541] text-[#f5f2ef] border-[#344541]"
                      : "bg-[#f5f2ef] border-[#dfd3c0]"
                  }`}
                >
                  <ShieldCheck className="h-5 w-5 mb-1.5 text-[#10e98e]" />
                  <div className="text-sm font-semibold">Администратор</div>
                  <div className="text-[11px] opacity-80">
                    Финансы, штат, аналитика
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole("manager")}
                  className={`rounded-2xl p-4 border text-left transition-all cursor-pointer ${
                    selectedRole === "manager"
                      ? "bg-[#344541] text-[#f5f2ef] border-[#344541]"
                      : "bg-[#f5f2ef] border-[#dfd3c0]"
                  }`}
                >
                  <UserCheck className="h-5 w-5 mb-1.5 text-[#10e98e]" />
                  <div className="text-sm font-semibold">Менеджер</div>
                  <div className="text-[11px] opacity-80">
                    Брони, заселение, гости
                  </div>
                </button>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {authMode === "register" && (
                <>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Имя и фамилия"
                    className="w-full rounded-xl bg-[#f5f2ef] border border-[#dfd3c0] px-4 py-3 text-sm"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Телефон"
                    className="w-full rounded-xl bg-[#f5f2ef] border border-[#dfd3c0] px-4 py-3 text-sm"
                  />
                </>
              )}
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full rounded-xl bg-[#f5f2ef] border border-[#dfd3c0] px-4 py-3 text-sm"
              />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Пароль (минимум 6 символов)"
                className="w-full rounded-xl bg-[#f5f2ef] border border-[#dfd3c0] px-4 py-3 text-sm"
              />
              {authMessage && (
                <p className="text-xs text-red-600">{authMessage}</p>
              )}
              {authSuccess && (
                <p className="text-xs text-[#344541] font-medium">{authSuccess}</p>
              )}
              <button
                type="submit"
                className="w-full rounded-full bg-[#344541] text-[#f5f2ef] py-3.5 text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#282727] transition-colors cursor-pointer"
              >
                {authMode === "login" ? "Войти" : "Зарегистрироваться"}
              </button>
            </form>
          </motion.div>
        ) : (
          <div className="space-y-8">
            <div className="rounded-3xl bg-[#344541] text-[#f5f2ef] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-[#10e98e]/20 text-[#10e98e] px-3 py-1 text-xs font-semibold uppercase tracking-wider mb-2">
                  {session.role === "admin"
                    ? "Панель Администратора (Полный доступ)"
                    : "Панель Менеджера"}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-medium">
                  Добро пожаловать, {session.name}
                </h2>
              </div>
              <div className="text-xs text-[#ebe3d5]">
                Email: {session.email} • Тел: {session.phone}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-6">
                <div className="flex items-center justify-between text-xs text-[#7a6b58] uppercase tracking-wider">
                  <span>Всего гостей</span>
                  <Users className="h-4 w-4 text-[#344541]" />
                </div>
                <div className="font-display text-4xl font-semibold text-[#282727] mt-2">
                  {totalGuestsCount}
                </div>
                <div className="text-xs text-[#5c554c] mt-1">
                  Взрослых: {totalAdultsCount} • Детей: {totalChildrenCount}
                </div>
              </div>

              <div className="rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-6">
                <div className="flex items-center justify-between text-xs text-[#7a6b58] uppercase tracking-wider">
                  <span>Активные брони</span>
                  <Calendar className="h-4 w-4 text-[#344541]" />
                </div>
                <div className="font-display text-4xl font-semibold text-[#282727] mt-2">
                  {bookings.filter((b) => b.status !== "cancelled").length}
                </div>
                <div className="text-xs text-[#5c554c] mt-1">
                  Календарь синхронизирован
                </div>
              </div>

              {session.role === "admin" && (
                <div className="rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-6">
                  <div className="flex items-center justify-between text-xs text-[#7a6b58] uppercase tracking-wider">
                    <span>Выручка по броням</span>
                    <DollarSign className="h-4 w-4 text-[#344541]" />
                  </div>
                  <div className="font-display text-4xl font-semibold text-[#344541] mt-2">
                    ${totalRevenue.toFixed(2)}
                  </div>
                  <div className="text-xs text-[#5c554c] mt-1">
                    С учётом скидок -15%
                  </div>
                </div>
              )}

              <div className="rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-6">
                <div className="flex items-center justify-between text-xs text-[#7a6b58] uppercase tracking-wider">
                  <span>Персонал</span>
                  <Phone className="h-4 w-4 text-[#344541]" />
                </div>
                <div className="font-display text-4xl font-semibold text-[#282727] mt-2">
                  {staffList.length}
                </div>
                <div className="text-xs text-[#5c554c] mt-1">
                  На смене 24/7
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-6 overflow-x-auto">
              <h3 className="font-display text-2xl font-semibold mb-4">
                Журнал бронирований и счётчик гостей
              </h3>
              <table className="w-full text-left text-sm min-w-[720px]">
                <thead>
                  <tr className="border-b border-[#dfd3c0] text-xs uppercase tracking-wider text-[#7a6b58]">
                    <th className="pb-3">Гость</th>
                    <th className="pb-3">Номер и даты</th>
                    <th className="pb-3">Люди (Взр/Дет)</th>
                    <th className="pb-3">Итого</th>
                    <th className="pb-3">Статус</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ebe3d5]">
                  {bookings.map((b) => (
                    <tr key={b.id}>
                      <td className="py-4">
                        <div className="font-semibold text-[#282727]">
                          {b.guestName}
                        </div>
                        <div className="text-xs text-[#6b6257]">{b.guestPhone}</div>
                      </td>
                      <td className="py-4">
                        <div className="font-medium">{b.roomName}</div>
                        <div className="text-xs text-[#6b6257]">
                          {b.checkIn} → {b.checkOut} ({b.durationUnits}{" "}
                          {b.stayMode === "hourly" ? "ч" : "сут"})
                        </div>
                      </td>
                      <td className="py-4">
                        <span className="font-semibold">
                          {b.adultsCount + b.childrenCount}
                        </span>{" "}
                        <span className="text-xs text-[#6b6257]">
                          ({b.adultsCount} взр / {b.childrenCount} дет)
                        </span>
                      </td>
                      <td className="py-4">
                        <div className="font-semibold text-[#344541]">
                          ${b.finalTotal.toFixed(2)}
                        </div>
                        {b.isFirstVisit && (
                          <span className="text-[10px] rounded-full bg-[#10e98e]/20 text-[#344541] px-2 py-0.5 font-semibold">
                            -15% 1-й визит
                          </span>
                        )}
                      </td>
                      <td className="py-4">
                        <select
                          value={b.status}
                          onChange={(e) =>
                            updateBookingStatus(
                              b.id,
                              e.target.value as typeof b.status
                            )
                          }
                          className="rounded-full bg-[#ebe3d5] px-3 py-1 text-xs font-semibold text-[#282727] cursor-pointer"
                        >
                          <option value="confirmed">Подтверждена</option>
                          <option value="checked_in">Заселён</option>
                          <option value="completed">Завершена</option>
                          <option value="cancelled">Отменена</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {session.role === "admin" && (
              <div className="rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-6 space-y-5">
                <h3 className="font-display text-2xl font-semibold">
                  Управление персоналом (Только Админ)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {staffList.map((s) => (
                    <div
                      key={s.id}
                      className="rounded-2xl bg-[#f5f2ef] border border-[#dfd3c0] p-4"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-sm">{s.name}</span>
                        <span className="rounded-full bg-[#344541] text-[#f5f2ef] px-2.5 py-0.5 text-[10px] uppercase font-semibold">
                          {s.role}
                        </span>
                      </div>
                      <div className="text-xs text-[#5c554c]">{s.phone}</div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleAddStaff}
                  className="flex flex-wrap gap-3 pt-2 border-t border-[#e4dacb]"
                >
                  <input
                    type="text"
                    value={newStaffName}
                    onChange={(e) => setNewStaffName(e.target.value)}
                    placeholder="Имя нового менеджера/админа"
                    className="flex-1 min-w-[200px] rounded-full bg-[#f5f2ef] border border-[#dfd3c0] px-4 py-2 text-sm"
                  />
                  <input
                    type="tel"
                    value={newStaffPhone}
                    onChange={(e) => setNewStaffPhone(e.target.value)}
                    placeholder="Телефон"
                    className="flex-1 min-w-[180px] rounded-full bg-[#f5f2ef] border border-[#dfd3c0] px-4 py-2 text-sm"
                  />
                  <select
                    value={newStaffRole}
                    onChange={(e) => setNewStaffRole(e.target.value as StaffRole)}
                    className="rounded-full bg-[#ebe3d5] px-4 py-2 text-sm font-medium"
                  >
                    <option value="manager">Менеджер</option>
                    <option value="admin">Админ</option>
                  </select>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#344541] text-[#f5f2ef] px-5 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-[#282727] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    Добавить
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
