"use client";

import { useState, useEffect, useCallback } from "react";
import {
  INITIAL_BOOKINGS,
  type BookingRecord,
} from "./data";
import { getSupabaseClient, isSupabaseConfigured } from "./supabase";

const STORAGE_KEY = "midhotel_bookings_v1";

export function useBookingsStore() {
  const [bookings, setBookings] = useState<BookingRecord[]>(INITIAL_BOOKINGS);
  const [loading, setLoading] = useState<boolean>(true);
  const [source, setSource] = useState<"supabase" | "local">("local");

  const loadBookings = useCallback(async (withSpinner = false) => {
    if (withSpinner) setLoading(true);
    const supabase = getSupabaseClient();
    if (supabase && isSupabaseConfigured) {
      const { data, error } = await supabase
        .from("booking")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        const mapped: BookingRecord[] = data.map((row) => ({
          id: row.id,
          guestName: row.guest_name,
          guestPhone: row.guest_phone,
          guestEmail: row.guest_email ?? "",
          roomId: row.room_id,
          roomName: row.room_name,
          checkIn: String(row.check_in).slice(0, 10),
          checkOut: String(row.check_out).slice(0, 10),
          stayMode: row.stay_mode,
          durationUnits: row.duration_units,
          adultsCount: row.adults_count,
          childrenCount: row.children_count,
          isFirstVisit: row.is_first_visit,
          discountPercent: row.discount_percent,
          baseTotal: Number(row.base_total),
          finalTotal: Number(row.final_total),
          status: row.status,
          registrarName: row.registrar_name,
          registrarPhone: row.registrar_phone,
          createdAt: row.created_at,
        }));
        setBookings(mapped);
        setSource("supabase");
        setLoading(false);
        return;
      }
    }

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as BookingRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setBookings(parsed);
        }
      } else {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_BOOKINGS));
      }
    } catch {
      // Fallback to INITIAL_BOOKINGS in memory
    }
    setSource(isSupabaseConfigured ? "supabase" : "local");
    setLoading(false);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadBookings(false);
    }, 0);

    // Subscribe to Supabase Realtime so new bookings arrive instantaneously
    const supabase = getSupabaseClient();
    const channel =
      supabase && isSupabaseConfigured
        ? supabase
            .channel("booking-realtime")
            .on(
              "postgres_changes",
              { event: "*", schema: "public", table: "booking" },
              () => {
                void loadBookings(false);
              }
            )
            .subscribe()
        : null;

    return () => {
      window.clearTimeout(timer);
      if (channel && supabase) {
        void supabase.removeChannel(channel);
      }
    };
  }, [loadBookings]);

  const addBooking = useCallback(
    async (newBooking: Omit<BookingRecord, "id" | "createdAt">) => {
      const createdAt = new Date().toISOString();
      const localRecord: BookingRecord = {
        ...newBooking,
        id: `bk-${Date.now()}`,
        createdAt,
      };

      const supabase = getSupabaseClient();
      if (supabase && isSupabaseConfigured) {
        const { data, error } = await supabase
          .from("booking")
          .insert({
            guest_name: newBooking.guestName,
            guest_phone: newBooking.guestPhone,
            guest_email: newBooking.guestEmail,
            room_id: newBooking.roomId,
            room_name: newBooking.roomName,
            check_in: newBooking.checkIn,
            check_out: newBooking.checkOut,
            stay_mode: newBooking.stayMode,
            duration_units: newBooking.durationUnits,
            adults_count: newBooking.adultsCount,
            children_count: newBooking.childrenCount,
            is_first_visit: newBooking.isFirstVisit,
            discount_percent: newBooking.discountPercent,
            base_total: newBooking.baseTotal,
            final_total: newBooking.finalTotal,
            status: newBooking.status,
            registrar_name: newBooking.registrarName,
            registrar_phone: newBooking.registrarPhone,
          })
          .select()
          .single();

        if (!error && data) {
          localRecord.id = data.id;
        }
      }

      setBookings((prev) => {
        const next = [localRecord, ...prev];
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage quota errors
        }
        return next;
      });

      return localRecord;
    },
    []
  );

  const updateBookingStatus = useCallback(
    async (id: string, status: BookingRecord["status"]) => {
      const supabase = getSupabaseClient();
      if (supabase && isSupabaseConfigured) {
        await supabase.from("booking").update({ status }).eq("id", id);
      }
      setBookings((prev) => {
        const next = prev.map((b) => (b.id === id ? { ...b, status } : b));
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const activeBookings = bookings.filter((b) => b.status !== "cancelled");
  const totalGuestsCount = activeBookings.reduce(
    (sum, b) => sum + b.adultsCount + b.childrenCount,
    0
  );
  const totalAdultsCount = activeBookings.reduce((sum, b) => sum + b.adultsCount, 0);
  const totalChildrenCount = activeBookings.reduce((sum, b) => sum + b.childrenCount, 0);
  const totalRevenue = activeBookings.reduce((sum, b) => sum + b.finalTotal, 0);

  return {
    bookings,
    loading,
    source,
    totalGuestsCount,
    totalAdultsCount,
    totalChildrenCount,
    totalRevenue,
    addBooking,
    updateBookingStatus,
    reload: loadBookings,
  };
}
