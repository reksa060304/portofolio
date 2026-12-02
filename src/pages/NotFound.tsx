import { OvalLink } from "@/components/OvalLink";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-[1200px] px-6 pt-24 text-center md:px-10">
      <h1 className="font-display text-8xl leading-none md:text-[10rem]">
        4<span className="text-brand-blue italic">0</span>4
      </h1>
      <p className="mt-6 text-lg">Halaman yang kamu cari tidak ada.</p>
      <div className="mt-10">
        <OvalLink to="/" variant="filled">
          Back home
        </OvalLink>
      </div>
    </main>
  );
}