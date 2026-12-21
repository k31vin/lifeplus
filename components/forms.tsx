"use client";

import { useActionState, useLayoutEffect, useRef } from "react";
import { submitContact, submitQuotation, submitRegistration } from "@/app/actions/enquiries";
import { initialFormState, type FormState } from "@/lib/form-state";
import { company } from "@/lib/content/site";

type Option = { value: string; label: string };

function Success({ state }: { state: FormState }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    node.focus({ preventScroll: true });
    const place = () => {
      const top = window.scrollY + node.getBoundingClientRect().top - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
    };
    place();
    const frame = requestAnimationFrame(place);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={ref} tabIndex={-1} className="scroll-mt-28 border border-line border-l-4 border-l-red bg-white p-6 outline-none" role="status">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-red">Received</p>
      <h2 className="mt-2 font-serif text-3xl">Your request has been received</h2>
      <p className="mt-3 leading-7 text-muted">{state.message}</p>
      {state.reference ? (
        <p className="mt-4 text-sm">
          Reference <span className="font-semibold">{state.reference}</span>
        </p>
      ) : null}
      <p className="mt-4 text-sm leading-6 text-muted">
        The office will reply on {company.phoneDisplay} or {company.email}, {company.hours}.
      </p>
    </div>
  );
}

function ErrorNote({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="border border-red bg-white px-3 py-2 text-sm text-red-dark" role="alert">
      {message}
    </p>
  );
}

function TextField({
  id,
  label,
  name,
  type = "text",
  required = false,
  defaultValue = "",
  error,
  autoComplete,
  inputMode,
}: {
  id: string;
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
  error?: string;
  autoComplete?: string;
  inputMode?: "numeric" | "tel" | "email" | "text";
}) {
  return (
    <label className="field" htmlFor={id}>
      <span>
        {label}
        {required ? " *" : ""}
      </span>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? (
        <span id={`${id}-error`} className="field-error">
          {error}
        </span>
      ) : null}
    </label>
  );
}

function AreaField({
  id,
  label,
  name,
  required = false,
  defaultValue = "",
  error,
}: {
  id: string;
  label: string;
  name: string;
  required?: boolean;
  defaultValue?: string;
  error?: string;
}) {
  return (
    <label className="field" htmlFor={id}>
      <span>
        {label}
        {required ? " *" : ""}
      </span>
      <textarea
        id={id}
        name={name}
        required={required}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? (
        <span id={`${id}-error`} className="field-error">
          {error}
        </span>
      ) : null}
    </label>
  );
}

function SelectField({
  id,
  label,
  name,
  options,
  required = false,
  defaultValue = "",
  error,
}: {
  id: string;
  label: string;
  name: string;
  options: Option[];
  required?: boolean;
  defaultValue?: string;
  error?: string;
}) {
  return (
    <label className="field" htmlFor={id}>
      <span>
        {label}
        {required ? " *" : ""}
      </span>
      <select
        id={id}
        name={name}
        required={required}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      >
        {options.map((option) => (
          <option key={option.value || "empty"} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <span id={`${id}-error`} className="field-error">
          {error}
        </span>
      ) : null}
    </label>
  );
}

function recorded(state: FormState) {
  return state.ok && Boolean(state.reference);
}

function Honeypot() {
  return (
    <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
      <label>
        Leave this blank
        <input name="hp_field" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initialFormState);
  if (recorded(state)) return <Success state={state} />;
  const values = state.values ?? {};
  const errors = state.fieldErrors ?? {};

  return (
    <form action={action} className="relative grid gap-4">
      <Honeypot />
      <ErrorNote message={state.message} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField id="contact-name" label="Name" name="name" required autoComplete="name" defaultValue={values.name} error={errors.name} />
        <TextField id="contact-email" label="Email" name="email" type="email" required autoComplete="email" defaultValue={values.email} error={errors.email} />
        <TextField id="contact-phone" label="Phone" name="phone" type="tel" required autoComplete="tel" defaultValue={values.phone} error={errors.phone} />
        <TextField id="contact-organisation" label="Organisation" name="organisation" autoComplete="organization" defaultValue={values.organisation} error={errors.organisation} />
      </div>
      <TextField id="contact-subject" label="Subject" name="subject" required defaultValue={values.subject} error={errors.subject} />
      <AreaField id="contact-message" label="Message" name="message" required defaultValue={values.message} error={errors.message} />
      <button className="btn btn-primary justify-self-start" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}

export function QuoteForm({
  services,
  courses,
  defaultService = "",
}: {
  services: Option[];
  courses: Option[];
  defaultService?: string;
}) {
  const [state, action, pending] = useActionState(submitQuotation, initialFormState);
  if (recorded(state)) return <Success state={state} />;
  const values = state.values ?? {};
  const errors = state.fieldErrors ?? {};
  const selectedService = values.service || defaultService;

  return (
    <form action={action} className="relative grid gap-4">
      <Honeypot />
      <ErrorNote message={state.message} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField id="quote-name" label="Name" name="name" required autoComplete="name" defaultValue={values.name} error={errors.name} />
        <TextField id="quote-email" label="Email" name="email" type="email" required autoComplete="email" defaultValue={values.email} error={errors.email} />
        <TextField id="quote-phone" label="Phone" name="phone" type="tel" required autoComplete="tel" defaultValue={values.phone} error={errors.phone} />
        <TextField id="quote-organisation" label="Organisation" name="organisation" autoComplete="organization" defaultValue={values.organisation} error={errors.organisation} />
        <SelectField
          id="quote-service"
          label="What is this for?"
          name="service"
          required
          defaultValue={selectedService}
          error={errors.service}
          options={[{ value: "", label: "Choose" }, ...services]}
        />
        <SelectField
          id="quote-course"
          label="Course, if this is for training"
          name="course"
          defaultValue={values.course}
          error={errors.course}
          options={[{ value: "", label: "No specific course" }, ...courses]}
        />
        <TextField id="quote-participants" label="Number of people" name="participants" inputMode="numeric" defaultValue={values.participants} error={errors.participants} />
        <TextField id="quote-dates" label="Preferred dates" name="preferredDates" defaultValue={values.preferredDates} error={errors.preferredDates} />
      </div>
      <TextField id="quote-location" label="Location" name="preferredLocation" defaultValue={values.preferredLocation} error={errors.preferredLocation} />
      <AreaField id="quote-message" label="What do you need?" name="message" required defaultValue={values.message} error={errors.message} />
      <p className="text-sm text-muted">Course fees are on each course page. For consultancy, equipment, and support, tell us what you need and we will quote it.</p>
      <button className="btn btn-primary justify-self-start" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Request a quotation"}
      </button>
    </form>
  );
}

export function RegistrationForm({
  courses,
  defaultCourse = "",
  lockedTitle,
}: {
  courses: Option[];
  defaultCourse?: string;
  lockedTitle?: string;
}) {
  const [state, action, pending] = useActionState(submitRegistration, initialFormState);
  if (recorded(state)) return <Success state={state} />;
  const values = state.values ?? {};
  const errors = state.fieldErrors ?? {};
  const selected = values.course || defaultCourse;

  return (
    <form action={action} className="relative grid gap-4">
      <Honeypot />
      <ErrorNote message={state.message} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField id="reg-name" label="Name" name="name" required autoComplete="name" defaultValue={values.name} error={errors.name} />
        <TextField id="reg-email" label="Email" name="email" type="email" required autoComplete="email" defaultValue={values.email} error={errors.email} />
        <TextField id="reg-phone" label="Phone" name="phone" type="tel" required autoComplete="tel" defaultValue={values.phone} error={errors.phone} />
        <TextField id="reg-organisation" label="Organisation" name="organisation" autoComplete="organization" defaultValue={values.organisation} error={errors.organisation} />
        {lockedTitle ? (
          <label className="field sm:col-span-2">
            <span>Course *</span>
            <input type="hidden" name="course" value={selected} />
            <input value={lockedTitle} readOnly aria-invalid={errors.course ? true : undefined} />
            {errors.course ? <span className="field-error">{errors.course}</span> : null}
          </label>
        ) : (
          <SelectField
            id="reg-course"
            label="Course"
            name="course"
            required
            defaultValue={selected}
            error={errors.course}
            options={[{ value: "", label: "Choose a course" }, ...courses]}
          />
        )}
        <TextField id="reg-participants" label="Number of people" name="participants" required inputMode="numeric" defaultValue={values.participants} error={errors.participants} />
        <TextField id="reg-dates" label="Preferred dates" name="preferredDates" required defaultValue={values.preferredDates} error={errors.preferredDates} />
        <TextField id="reg-location" label="Preferred location" name="preferredLocation" defaultValue={values.preferredLocation} error={errors.preferredLocation} />
      </div>
      <AreaField id="reg-message" label="Notes" name="message" defaultValue={values.message} error={errors.message} />
      <p className="text-sm text-muted">We confirm your place with you. Payment is arranged with the office, not on this form.</p>
      <button className="btn btn-primary justify-self-start" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Submit registration"}
      </button>
    </form>
  );
}
