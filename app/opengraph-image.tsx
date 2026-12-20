import { ImageResponse } from 'next/og';
import { readFile } from 'fs/promises';
import { join } from 'path';

export const alt = 'motion by harsh | Video Editor & Motion Designer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const TAGLINE = 'Performance ads, SaaS motion graphics & long-form edits for brands that measure what works.';
const PILL = 'Video editor & motion designer · motionbyharsh.com';

// Satori needs raw TTF/OTF data; asking Google Fonts for only the glyphs we use keeps it tiny.
async function loadGoogleFont(family: string, text: string) {
  const css = await (
    await fetch(`https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`)
  ).text();
  const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error(`No font file found for ${family}`);
  return (await fetch(url)).arrayBuffer();
}

export default async function Image() {
  const logo = await readFile(join(process.cwd(), 'public', 'logo-favicon.png'));
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;

  const fonts = await Promise.all([
    loadGoogleFont('Bricolage+Grotesque:wght@600', 'motion'),
    loadGoogleFont('Bricolage+Grotesque:wght@400', 'byharsh'),
    loadGoogleFont('Inter:wght@400', TAGLINE + PILL),
  ])
    .then(([bricolageSemibold, bricolageRegular, inter]) => [
      { name: 'Bricolage', data: bricolageSemibold, weight: 600 as const, style: 'normal' as const },
      { name: 'Bricolage', data: bricolageRegular, weight: 400 as const, style: 'normal' as const },
      { name: 'Inter', data: inter, weight: 400 as const, style: 'normal' as const },
    ])
    // Font fetch failing must never break the build — fall back to the default font.
    .catch(() => undefined);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 88px 70px',
          position: 'relative',
          background: '#060B14',
          backgroundImage:
            'radial-gradient(circle at 85% 15%, rgba(79,142,247,0.28), transparent 45%), radial-gradient(circle at 10% 100%, rgba(30,62,120,0.55), transparent 50%)',
        }}
      >
        {/* Logo mark (ImageResponse renders plain <img>; next/image isn't supported here) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={96} height={96} style={{ borderRadius: 22, marginBottom: 44 }} alt="" />

        {/* Wordmark matches the shop: light “motion” and “harsh”, blue “by”. */}
        <div style={{ display: 'flex', alignItems: 'baseline', lineHeight: 1, marginBottom: 32, fontFamily: 'Bricolage', letterSpacing: -4.48 }}>
          <span style={{ fontWeight: 600, fontSize: 112, color: '#F0EDE8' }}>
            motion
          </span>
          <span style={{ fontWeight: 400, fontSize: 125.44, color: '#4F8EF7', letterSpacing: -4, margin: '0 -3px 0 -4.5px' }}>
            by
          </span>
          <span style={{ fontWeight: 400, fontSize: 112, color: '#F0EDE8' }}>
            harsh
          </span>
        </div>

        <div style={{ display: 'flex', fontFamily: 'Inter', fontSize: 30, lineHeight: 1.4, color: 'rgba(240,237,232,0.72)', maxWidth: 820 }}>
          {TAGLINE}
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 56,
            left: 88,
            display: 'flex',
            fontFamily: 'Inter',
            fontSize: 20,
            color: 'rgba(240,237,232,0.70)',
            padding: '10px 20px',
            borderRadius: 100,
            border: '1px solid rgba(79,142,247,0.35)',
            background: 'rgba(79,142,247,0.08)',
          }}
        >
          {PILL}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
