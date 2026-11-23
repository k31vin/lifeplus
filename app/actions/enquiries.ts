"use server";

import { courseBySlug } from "@/lib/content/courses";
import { serviceBySlug } from "@/lib/content/services";
import { createEnquiry } from "@/lib/db/queries";
import type { FormState } from "@/lib/form-state";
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

function spam(formData: FormData): FormState | null {
  const trap = String(formData.get("company_url") ?? "");
  if (trap.trim().length > 0) {
    return {
      ok: true,
      message: "Thank you. Your request has been received.",
    };
  }
  return null;
}

function failure(message: string, values: Record<string, string>, fieldErrors?: Record<string, string>): FormState {
  return { ok: false, message, values, fieldErrors };
}

export async function submitContact(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  const trapped = spam(formData);
  if (trapped) return trapped;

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
    return {
      ok: true,
      reference,
      message: "Your enquiry has been received.",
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
  const trapped = spam(formData);
  if (trapped) return trapped;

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
    return failure("Choose a published course, or leave the course blank.", values, {
      course: "That course is not on the published list.",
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
    return {
      ok: true,
      reference,
      message: "Your quotation request has been received.",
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
  const trapped = spam(formData);
  if (trapped) return trapped;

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
    return failure(
      "Please correct the highlighted fields.",
      values,
      fieldErrorsFrom(parsed.error),
    );
  }

  const course = courseBySlug(parsed.data.course);
  if (!course) {
    return failure("Choose a published course.", values, {
      course: "That course is not on the published list.",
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
    return {
      ok: true,
      reference,
      message: `Your registration request for ${course.title} has been received. Payment is not taken on this form.`,
    };
  } catch (error) {
    console.error(error);
    return failure(
      "We could not save this registration. Call +254 768 823 257 or email info@lifeplus.co.ke.",
      values,
    );
  }
}
