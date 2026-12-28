"use server";

import { revalidatePath } from "next/cache";
import { createEvent, deleteEvent, updateEvent } from "@/lib/db/queries";
import { isEventDate } from "@/lib/event-dates";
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

function readEvent(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const eventDate = String(formData.get("eventDate") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const details = String(formData.get("details") ?? "").trim();
  if (title.length < 2 || !isEventDate(eventDate)) return null;
  return {
    title: title.slice(0, 160),
    eventDate,
    location: location ? location.slice(0, 160) : null,
    details: details ? details.slice(0, 2000) : null,
  };
}

export async function addEvent(formData: FormData) {
  if (!(await isEventsAdmin())) {
    revalidatePath("/events/manage");
    return;
  }
  await setEventsAdminCookie();
  const values = readEvent(formData);
  if (!values) return;
  await createEvent(values);
  revalidatePath("/events");
  revalidatePath("/events/manage");
}

export async function saveEvent(formData: FormData) {
  if (!(await isEventsAdmin())) {
    revalidatePath("/events/manage");
    return;
  }
  await setEventsAdminCookie();
  const id = String(formData.get("id") ?? "");
  const values = readEvent(formData);
  if (!/^[0-9a-f-]{36}$/i.test(id) || !values) return;
  await updateEvent(id, values);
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
