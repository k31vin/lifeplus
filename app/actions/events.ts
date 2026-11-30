"use server";

import { revalidatePath } from "next/cache";
import { createEvent, deleteEvent } from "@/lib/db/queries";
import {
  clearEventsAdminCookie,
  eventsAdminConfigured,
  isEventsAdmin,
  setEventsAdminCookie,
} from "@/lib/events-admin";

export async function loginEventsAdmin(formData: FormData) {
  if (!eventsAdminConfigured()) return;
  const password = String(formData.get("password") ?? "");
  const secret = process.env.ADMIN_SECRET ?? "";
  if (password.length === 0 || password !== secret) return;
  await setEventsAdminCookie();
  revalidatePath("/events/manage");
}

export async function logoutEventsAdmin() {
  await clearEventsAdminCookie();
  revalidatePath("/events/manage");
}

export async function addEvent(formData: FormData) {
  if (!(await isEventsAdmin())) {
    revalidatePath("/events/manage");
    return;
  }
  await setEventsAdminCookie();
  const title = String(formData.get("title") ?? "").trim();
  const eventDate = String(formData.get("eventDate") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const details = String(formData.get("details") ?? "").trim();
  if (title.length < 2 || !/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) return;
  await createEvent({
    title: title.slice(0, 160),
    eventDate,
    location: location ? location.slice(0, 160) : null,
    details: details ? details.slice(0, 2000) : null,
  });
  revalidatePath("/events");
  revalidatePath("/events/manage");
}

export async function removeEvent(formData: FormData) {
  if (!(await isEventsAdmin())) {
    revalidatePath("/events/manage");
    return;
  }
  await setEventsAdminCookie();
  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  await deleteEvent(id);
  revalidatePath("/events");
  revalidatePath("/events/manage");
}
