import { useState } from 'react';
import { Activity } from 'lucide-react';
import type { CategorySlug } from '../data/types';

export const SPECIALTY_PHOTOS: Record<CategorySlug, { src: string; objectPosition: string; label: string }> = {
  'spinal-care': {
    src: '/src/assets/images/physio_spinal_home_1798403139551.jpg',
    objectPosition: 'object-center',
    label: 'Certified home spinal & sciatica mobilization in South Delhi',
  },
  'joint-rehab': {
    src: '/src/assets/images/physio_joint_knee_1798403140583.jpg',
    objectPosition: 'object-center',
    label: '1-on-1 home knee and joint mobilization therapy',
  },
  'neuro-rehab': {
    src: '/src/assets/images/physio_neuro_stroke_1798403139983.jpg',
    objectPosition: 'object-[50%_28%]',
    label: 'Doorstep neurological stroke & balance rehabilitation',
  },
  'sports-rehab': {
    src: '/src/assets/images/physio_sports_rehab_1798403142681.jpg',
    objectPosition: 'object-[28%_40%]',
    label: 'Guided ACL knee and athletic resistance rehabilitation at home',
  },
  'post-operative': {
    src: '/src/assets/images/physio_postop_tkr_1798403142399.jpg',
    objectPosition: 'object-[50%_22%]',
    label: 'Safe post-operative walking frame rehabilitation at home',
  },
  'geriatric-care': {
    src: '/src/assets/images/physio_geriatric_balance_1798403143041.jpg',
    objectPosition: 'object-[50%_20%]',
    label: 'Gentle senior balance and fall-prevention physiotherapy at home',
  },
};

interface ConditionPhotoProps {
  category: CategorySlug;
  alt: string;
  compact?: boolean;
  className?: string;
  priority?: boolean;
}

export function ConditionPhoto({
  category,
  alt,
  compact = false,
  className = '',
  priority = false,
}: ConditionPhotoProps) {
  const [failed, setFailed] = useState(false);
  const photo = SPECIALTY_PHOTOS[category];

  return (
    <div
      className={`overflow-hidden rounded-lg border border-[#dde6e3] bg-[#eef3f1] ${
        compact ? 'aspect-[4/3]' : 'aspect-[16/10]'
      } ${className}`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#eef3f1] to-[#dce7e3] p-4 text-center text-[#0f6b66]">
          <Activity className="h-7 w-7 opacity-75" aria-hidden="true" />
          <span className="max-w-[220px] text-xs font-medium text-[#162a2c]">{photo.label}</span>
        </div>
      ) : (
        <img
          src={photo.src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${photo.objectPosition} transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
        />
      )}
    </div>
  );
}
