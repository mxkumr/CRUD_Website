import { ImageResponse } from 'next/og';

export const alt = 'CRUD AI & Automations — Business Process Automation for India';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#FFFFFF',
          color: '#12201C',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 999,
              background: '#202020',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            C
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: 1 }}>CRUD</div>
            <div style={{ fontSize: 16, color: '#1F6A56' }}>AI & Automations · India</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 920 }}>
            India&apos;s Businesses Are Growing. Their Processes Should Too.
          </div>
          <div style={{ fontSize: 24, color: '#5F6F69', maxWidth: 820, lineHeight: 1.4 }}>
            Business process automation, connected systems and intelligent workflows.
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 20, color: '#0C3F34' }}>thecrudstudio.com/ai-studio/in</div>
          <div style={{ fontSize: 18, color: '#B94335' }}>Free consultation</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
