"use server";

import { courseBySlug } from "@/lib/content/courses";
import { serviceBySlug } from "@/lib/content/services";
import { createEnquiry } from "@/lib/db/queries";
import type { FormState } from "@/lib/form-state";
import { sendEnquiryEmail } from "@/lib/mail";
import {
  blankToNull,
  contactSchema,
  countOrNull,
  fieldErrorsFrom,
  quotationSchema,
  readFields,
  registrationSchema,
} from "@/lib/validation";

const quoteServices = new Set([
  "training-programme",
  "not-sure",
]);

function honeypotFilled(formData: FormData) {
  return String(formData.get("hp_field") ?? "").trim().length > 0;
}

function oldCompanyUrlFilled(formData: FormData) {
  return String(formData.get("company_url") ?? "").trim().length > 0;
}

function rejectedWithoutDetails(): FormState {
  return { ok: false };
}

function failure(message: string, values: Record<string, string>, fieldErrors?: Record<string, string>): FormState {
  return { ok: false, message, values, fieldErrors };
}

async function notifyOffice(
  kind: "Quotation" | "Registration" | "Enquiry",
  reference: string,
  replyTo: string,
  lines: string[],
) {
  try {
    return await sendEnquiryEmail({ kind, reference, replyTo, lines });
  } catch (error) {
    console.error(error);
    return false;
  }
}

export async function submitContact(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  if (honeypotFilled(formData)) return rejectedWithoutDetails();

  const values = readFields(formData, [
    "name",
    "email",
    "phone",
    "organisation",
    "subject",
    "message",
  ]);
  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    if (oldCompanyUrlFilled(formData)) return rejectedWithoutDetails();
    return failure(
      "Please correct the highlighted fields.",
      values,
      fieldErrorsFrom(parsed.error),
    );
  }

  try {
    const reference = await createEnquiry({
      type: "contact",
      source: "website",
      status: "new",
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      phone: parsed.data.phone,
      organisation: blankToNull(parsed.data.organisation),
      subject: parsed.data.subject,
      message: parsed.data.message,
    });
    await notifyOffice("Enquiry", reference, parsed.data.email, [
      `Name: ${parsed.data.name}`,
      `Email: ${parsed.data.email}`,
      `Phone: ${parsed.data.phone}`,
      `Organisation: ${parsed.data.organisation || ""}`,
      `Subject: ${parsed.data.subject}`,
      "",
      parsed.data.message,
    ]);
    return {
      ok: true,
      reference,
      message: "Your enquiry has been received. The office will come back to you.",
    };
  } catch (error) {
    console.error(error);
    return failure(
      "We could not save this enquiry. Call +254 768 823 257 or email info@lifeplus.co.ke.",
      values,
    );
  }
}

export async function submitQuotation(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  if (honeypotFilled(formData)) return rejectedWithoutDetails();

  const values = readFields(formData, [
    "name",
    "email",
    "phone",
    "organisation",
    "service",
    "course",
    "participants",
    "preferredDates",
    "preferredLocation",
    "message",
  ]);
  const parsed = quotationSchema.safeParse(values);
  if (!parsed.success) {
    if (oldCompanyUrlFilled(formData)) return rejectedWithoutDetails();
    return failure(
      "Please correct the highlighted fields.",
      values,
      fieldErrorsFrom(parsed.error),
    );
  }

  const service = parsed.data.service;
  const knownService = serviceBySlug(service);
  if (!knownService && !quoteServices.has(service)) {
    return failure("Choose what the quotation is for.", values, {
      service: "Choose a listed service.",
    });
  }

  const course = parsed.data.course ? courseBySlug(parsed.data.course) : undefined;
  if (parsed.data.course && !course) {
    return failure("Choose a course we offer, or leave the course blank.", values, {
      course: "That course is not on our list.",
    });
  }

  try {
    const reference = await createEnquiry({
      type: "quotation",
      source: "website",
      status: "new",
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      phone: parsed.data.phone,
      organisation: blankToNull(parsed.data.organisation),
      message: parsed.data.message,
      serviceSlug: service,
      courseSlug: course?.slug ?? null,
      courseTitle: course?.title ?? null,
      participantCount: countOrNull(parsed.data.participants),
      preferredDates: blankToNull(parsed.data.preferredDates),
      preferredLocation: blankToNull(parsed.data.preferredLocation),
    });
    await notifyOffice("Quotation", reference, parsed.data.email, [
      `Name: ${parsed.data.name}`,
      `Email: ${parsed.data.email}`,
      `Phone: ${parsed.data.phone}`,
      `Organisation: ${parsed.data.organisation || ""}`,
      `Service: ${knownService?.title ?? service}`,
      `Course: ${course?.title ?? ""}`,
      `People: ${parsed.data.participants || ""}`,
      `Preferred dates: ${parsed.data.preferredDates || ""}`,
      `Location: ${parsed.data.preferredLocation || ""}`,
      "",
      parsed.data.message,
    ]);
    return {
      ok: true,
      reference,
      message: "Your quotation request has been received. The office will come back to you.",
    };
  } catch (error) {
    console.error(error);
    return failure(
      "We could not save this quotation request. Call +254 768 823 257 or email info@lifeplus.co.ke.",
      values,
    );
  }
}

export async function submitRegistration(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  if (honeypotFilled(formData)) return rejectedWithoutDetails();

  const values = readFields(formData, [
    "name",
    "email",
    "phone",
    "organisation",
    "course",
    "participants",
    "preferredDates",
    "preferredLocation",
    "message",
  ]);
  const parsed = registrationSchema.safeParse(values);
  if (!parsed.success) {
    if (oldCompanyUrlFilled(formData)) return rejectedWithoutDetails();
    return failure(
      "Please correct the highlighted fields.",
      values,
      fieldErrorsFrom(parsed.error),
    );
  }

  const course = courseBySlug(parsed.data.course);
  if (!course) {
    return failure("Choose a course we offer.", values, {
      course: "That course is not on our list.",
    });
  }

  try {
    const reference = await createEnquiry({
      type: "registration",
      source: "website",
      status: "new",
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      phone: parsed.data.phone,
      organisation: blankToNull(parsed.data.organisation),
      message: blankToNull(parsed.data.message),
      serviceSlug: "emergency-response-training",
      courseSlug: course.slug,
      courseTitle: course.title,
      participantCount: Number(parsed.data.participants),
      preferredDates: parsed.data.preferredDates,
      preferredLocation: blankToNull(parsed.data.preferredLocation),
    });
    await notifyOffice("Registration", reference, parsed.data.email, [
      `Name: ${parsed.data.name}`,
      `Email: ${parsed.data.email}`,
      `Phone: ${parsed.data.phone}`,
      `Organisation: ${parsed.data.organisation || ""}`,
      `Course: ${course.title}`,
      `People: ${parsed.data.participants}`,
      `Preferred dates: ${parsed.data.preferredDates}`,
      `Location: ${parsed.data.preferredLocation || ""}`,
      "",
      parsed.data.message || "",
    ]);
    return {
      ok: true,
      reference,
      message: `Your registration for ${course.title} has been received. The office will confirm the place.`,
    };
  } catch (error) {
    console.error(error);
    return failure(
      "We could not save this registration. Call +254 768 823 257 or email info@lifeplus.co.ke.",
      values,
    );
  }
}
