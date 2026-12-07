import { useState, useEffect } from 'react';
import { ArrowUpRight, Clock, FileCheck2, MessageCircle, X } from 'lucide-react';
import type { LayananWarga } from '../data/desa';

interface Props {
  layanan: LayananWarga[];
  whatsappAdmin: string;
  namaDesa: string;
}

export default function LayananSection({ layanan, whatsappAdmin, namaDesa }: Props) {
  const [selected, setSelected] = useState<LayananWarga | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const buildWaLink = (item: LayananWarga) => {
    const pesan = `Halo Admin ${namaDesa}, saya ingin menanyakan prosedur pengajuan ${item.nama}.`;
    return `https://wa.me/${whatsappAdmin}?text=${encodeURIComponent(pesan)}`;
  };

  return (
    <>
      <div
        data-reveal-group
        className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-line rounded-xl overflow-hidden bg-surface"
      >
        {layanan.map((item) => (
          <button
            key={item.id}
            type="button"
            data-reveal-item
            onClick={() => setSelected(item)}
            className="group text-left p-6 sm:p-8 border-r border-b border-line hover:bg-accent-soft/50 transition-colors cursor-pointer flex flex-col justify-between gap-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent bg-accent-soft px-2.5 py-1 rounded-md">
                  <Clock className="w-3.5 h-3.5" />
                  Estimasi {item.estimasi}
                </span>
                <ArrowUpRight className="w-5 h-5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </div>

              <h3 className="font-display text-xl font-semibold text-ink tracking-tight">
                {item.nama}
              </h3>

              <p className="text-sm text-muted leading-relaxed">
                {item.ringkas}
              </p>
            </div>

            <span className="text-xs font-semibold text-accent">
              Lihat syarat berkas
            </span>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-layanan-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full sm:max-w-lg bg-surface rounded-t-2xl sm:rounded-xl border border-line p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Layanan Administrasi
                </p>
                <h3
                  id="modal-layanan-title"
                  className="font-display text-2xl font-semibold text-ink tracking-tight"
                >
                  {selected.nama}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup jendela"
                className="p-2 rounded-lg text-muted hover:text-ink hover:bg-paper transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold text-ink flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-accent" />
                Berkas yang perlu disiapkan
              </p>
              <ul className="space-y-2 text-sm text-muted list-disc pl-5">
                {selected.syarat.map((syarat) => (
                  <li key={syarat}>{syarat}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-lg bg-paper border border-line text-sm text-muted leading-relaxed">
              <strong className="text-ink font-semibold">Alur singkat: </strong>
              {selected.alur}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={buildWaLink(selected)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-dark transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Tanya Operator via WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-line px-5 py-3 text-sm font-medium text-ink hover:bg-paper transition-colors cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
