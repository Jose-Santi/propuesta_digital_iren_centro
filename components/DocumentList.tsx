import { CheckSquare, FileText } from 'lucide-react';

interface DocumentListProps {
  documentos: string[];
  titulo?: string;
}

export function DocumentList({ documentos, titulo }: DocumentListProps) {
  return (
    <section className="rounded-lg bg-brand-light p-4">
      {titulo ? (
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-brand-azul">
          <FileText aria-hidden="true" className="h-5 w-5" />
          {titulo}
        </h2>
      ) : null}
      <ul className="space-y-0">
        {documentos.map((documento) => (
          <li key={documento} className="flex items-start gap-2 border-b border-slate-100 py-1.5 last:border-0">
            <CheckSquare aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-celeste" />
            <span className="text-base text-slate-700">{documento}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
