import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { contactSchema, sendContactMessage, type ContactInput } from "@/lib/contact.functions";

const empty: ContactInput = { name: "", email: "", subject: "", message: "" };

const fieldClass =
  "mt-2 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/60";

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});
  const send = useServerFn(sendContactMessage);

  const mutation = useMutation({
    mutationFn: (data: ContactInput) => send({ data }),
    onSuccess: () => setValues(empty),
  });

  const update = (key: keyof ContactInput) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<keyof ContactInput, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactInput;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  }

  const fields = [
    { key: "name" as const, label: "Name", placeholder: "Your name", type: "text" },
    { key: "email" as const, label: "Email", placeholder: "you@company.com", type: "email" },
    { key: "subject" as const, label: "Subject", placeholder: "Android / Automotive IVI chat…", type: "text" },
  ];

  return (
    <form onSubmit={onSubmit} noValidate className="surface-card p-7 md:p-9">
      <h2 className="text-xl font-bold">Send a message</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Fill this in and it lands straight in my inbox — I usually reply within a day.
      </p>

      <div className="mt-7 grid gap-5 md:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key} className={f.key === "subject" ? "md:col-span-2" : undefined}>
            <label htmlFor={f.key} className="text-sm font-medium">
              {f.label}
            </label>
            <input
              id={f.key}
              name={f.key}
              type={f.type}
              value={values[f.key]}
              onChange={update(f.key)}
              placeholder={f.placeholder}
              aria-invalid={Boolean(errors[f.key])}
              aria-describedby={errors[f.key] ? `${f.key}-error` : undefined}
              className={fieldClass}
            />
            {errors[f.key] && (
              <p id={`${f.key}-error`} className="mt-2 text-xs text-destructive">
                {errors[f.key]}
              </p>
            )}
          </div>
        ))}

        <div className="md:col-span-2">
          <label htmlFor="message" className="text-sm font-medium">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            value={values.message}
            onChange={update("message")}
            placeholder="Tell me about your project, team, or what you'd like to discuss…"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={fieldClass}
          />
          <div className="mt-2 flex items-center justify-between gap-3">
            {errors.message ? (
              <p id="message-error" className="text-xs text-destructive">
                {errors.message}
              </p>
            ) : (
              <span className="text-xs text-muted-foreground">Minimum 20 characters</span>
            )}
            <span className="font-mono text-xs text-muted-foreground">
              {values.message.length}/2000
            </span>
          </div>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={mutation.isPending}
          className="glow inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send message <Send className="size-4" />
            </>
          )}
        </button>

        {mutation.isSuccess && (
          <p
            role="status"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            <CheckCircle2 className="size-4" /> Thanks — your message was sent.
          </p>
        )}
        {mutation.isError && (
          <p
            role="alert"
            className="inline-flex items-center gap-2 text-sm font-medium text-destructive"
          >
            <AlertCircle className="size-4" />
            {mutation.error instanceof Error
              ? mutation.error.message
              : "Something went wrong. Please try again."}
          </p>
        )}
      </div>
    </form>
  );
}
