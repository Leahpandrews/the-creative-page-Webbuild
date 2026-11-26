import { useState } from 'react';
import { Image } from '@/components/ui/image';

export default function DownloadGallery({ images, title }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative w-full aspect-[4/3] rounded overflow-hidden" style={{ backgroundColor: '#F6F2F1' }}>
        <Image
          src={images[active]}
          alt={`${title} preview`}
          className="absolute inset-0 w-full h-full"
          fittingType="fit"
        />
      </div>
      <div className="grid grid-cols-5 gap-2 mt-2">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`View preview ${i + 1}`}
            className="relative w-full aspect-square rounded overflow-hidden transition-all duration-200"
            style={{
              backgroundColor: '#F6F2F1',
              border: i === active ? '2px solid #8E5C5E' : '2px solid transparent',
              opacity: i === active ? 1 : 0.7,
            }}
          >
            <Image src={src} alt="" className="absolute inset-0 w-full h-full" fittingType="fit" />
          </button>
        ))}
      </div>
    </div>
  );
}