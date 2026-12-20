'use client';

import { useSyncExternalStore } from 'react';
import Image from 'next/image';
import VideoPlayer from '@/components/work/VideoPlayer';
import { mediaUrl, type WorkItem } from '@/lib/work';

const noop = () => () => {};

/**
 * The full-size player on a piece's own page, in the video's original shape and never taller
 * than the screen. The server renders the poster; the player takes over once the page runs,
 * so phones can start on the light file exactly like the modal does.
 */
export default function WorkPlayer({ item }: { item: WorkItem }) {
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const preferSd = mounted && window.matchMedia('(max-width: 767px)').matches;
  const ratio = item.width / item.height;

  return (
    <div
      className="relative mx-auto w-full overflow-hidden rounded-2xl"
      style={{
        aspectRatio: `${item.width} / ${item.height}`,
        maxWidth: `calc(78svh * ${ratio.toFixed(4)})`,
        background: 'var(--surface)',
        border: '1px solid rgba(79,142,247,0.14)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.45)',
      }}
    >
      {mounted ? (
        <VideoPlayer hd={mediaUrl(item.hd)} sd={mediaUrl(item.sd)} poster={mediaUrl(item.poster)} title={item.title} preferSd={preferSd} />
      ) : (
        <Image
          src={mediaUrl(item.poster)}
          alt={`${item.title}, motion design by Harsh Powar`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
        />
      )}
    </div>
  );
}
