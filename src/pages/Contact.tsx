import {
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { Cutout } from "@/components/Cutout";
import { OvalButton } from "@/components/OvalButton";
import { Sticker } from "@/components/Sticker";

type FormState = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof FormState, string>>;

const emptyForm: FormState = { name: "", email: "", message: "" };

const inputClass =
  "mt-5 w-full bg-transparent text-xl outline-none placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue";

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Isi nama minimal 2 huruf.";
  if (!/^\S+@\S+\.\S+$/.test(values.email))
    errors.email = "Format email belum benar.";
  if (values.message.trim().length < 10)
    errors.message = "Pesan minimal 10 karakter.";
  return errors;
}

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
};

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="mt-10">
      <label
        htmlFor={id}
        className="block border-b-2 border-ink pb-2 font-display text-4xl md:text-5xl"
      >
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSent(false);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // Bagian 3: kirim ke Supabase menggantikan console.log ini
    console.log("Pesan:", form);
    setSent(true);
    setForm(emptyForm);
  }

  return (
    <main className="mx-auto grid max-w-[1200px] gap-12 px-6 pt-12 lg:grid-cols-2 md:px-10 md:pt-16">
      <div className="relative hidden-h-[420px] lg:block">
        <Sticker
          rotate={-6}
          className="absolute top-8 left-10 z-10 w-[85%] py-8 text-3xl xl:tsxt-5xl"
        >
          Ring, ring!
          <br />
          Got something to share?
        </Sticker>
        <Cutout
          rotate={-4}
          className="absolute bottom-0 left-4 flex h-[280px] w-[80%] items-center justify-center rounded-[40px] bg-[#7FA6E0] text-sm"
        >
          [Objek: telepon / hobi]
        </Cutout>
      </div>

      <div>
        <Sticker rotate={-4} className="mb-6 px-6 py-2 text-2xl lg:hidden">
          Got something to share?
        </Sticker>
        <h1 className="font-display text-display">Contact</h1>

        <form onSubmit={handleSubmit} noValidate>
          <Field id="name" label="Name" error={errors.name}>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Nama kamu"
              aria-invalid={errors.name ? true : undefined}
              className={inputClass}
            />
          </Field>

          <Field id="email" label="Email" error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              placeholder="email@kamu.com"
              aria-invalid={errors.email ? true : undefined}
              className={inputClass}
            />
          </Field>

          <Field id="message" label="Message" error={errors.message}>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="Ceritakan proyek atau pertanyaanmu di sini."
              aria-invalid={errors.message ? true : undefined}
              className={`${inputClass} resize-none`}
            />
          </Field>

          <div className="mt-10">
            <OvalButton type="submit" variant="filled">
              Send it
            </OvalButton>
          </div>

          {sent && (
            <p
              role="status"
              className="mt-6 rounded-3xl border-2 border-ink bg-lime px-6 py-4"
            >
              Terima kasih! Pesanmu sudah diterima.
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
