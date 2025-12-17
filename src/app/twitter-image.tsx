import { readFile } from 'fs/promises';
import { ImageResponse } from 'next/og';
import { join } from 'path';

export const runtime = 'nodejs';
export const alt = 'BetaVersion.IO';
export const size = {
  width: 1200,
  height: 600,
};
export const contentType = 'image/png';

export default async function Image() {
  // Load the icon
  const iconData = await readFile(join(process.cwd(), 'public', 'icon-192.png'));
  const iconBase64 = `data:image/png;base64,${iconData.toString('base64')}`;

  return new ImageResponse(
    <div
      style={{
        background: '#000000',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '40px',
        }}
      >
        <img src={iconBase64} width="150" height="150" alt="Logo" />
        <div
          style={{
            fontSize: 90,
            fontWeight: 'bold',
            color: '#ffffff',
          }}
        >
          BetaVersion.IO
        </div>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
