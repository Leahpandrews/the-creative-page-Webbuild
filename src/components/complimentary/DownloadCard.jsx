import { Check } from 'lucide-react';
import DownloadGallery from './DownloadGallery';

export default function DownloadCard({ data }) {
  return (
    <article className="rounded p-6 md:p-10" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 8px 40px rgba(142,92,94,0.08)' }}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        <DownloadGallery images={data.images} title={data.title} />
        <div>
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>
            Complimentary Download
          </span>
          <h2 className="font-heading text-3xl md:text-4xl mb-4" style={{ color: '#2C2C2C' }}>
            {data.title}
          </h2>
          <p className="font-montserrat text-sm mb-6" style={{ color: '#3D3D3D', lineHeight: '1.9' }}>
            {data.description}
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
            {data.details.map((detail) => (
              <li key={detail} className="flex items-center gap-2 font-montserrat text-xs" style={{ color: '#2C2C2C' }}>
                <Check className="w-3.5 h-3.5 shrink-0" style={{ color: '#8E5C5E' }} />
                {detail}
              </li>
            ))}
          </ul>
          <a
            href={data.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-montserrat text-xs tracking-[0.25em] uppercase px-8 py-4 rounded transition-all duration-300 hover:shadow-lg"
            style={{ backgroundColor: '#2C2C2C', color: '#F6F2F1', fontWeight: 500 }}
          >
            {data.downloadLabel}
          </a>
          <p className="font-montserrat text-[11px] mt-4" style={{ color: '#5E5E5E' }}>
            {data.note}
          </p>
        </div>
      </div>
    </article>
  );
}