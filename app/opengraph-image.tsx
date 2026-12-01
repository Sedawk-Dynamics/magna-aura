import { ImageResponse } from 'next/og'
import { SITE } from '@/lib/site-data'

export const alt = `${SITE.name}: ISO, engineering and asset reliability consultancy in Saudi Arabia`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const PILLARS = ['ISO & Management Systems', 'Project & Engineering Advisory', 'Asset Management & Reliability']

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #0b1a3d 0%, #152f63 65%, #1d4f8a 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, fontWeight: 700, letterSpacing: 4, color: '#5cb247' }}>
          {SITE.name.toUpperCase()}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', fontSize: 78, fontWeight: 800, lineHeight: 1.05 }}>From Compliance</div>
          <div style={{ display: 'flex', fontSize: 78, fontWeight: 800, lineHeight: 1.05, color: '#5cb247' }}>
            to Performance.
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', gap: 14 }}>
            {PILLARS.map((p) => (
              <div
                key={p}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '12px 22px',
                  borderRadius: 999,
                  border: '2px solid rgba(255,255,255,0.3)',
                  fontSize: 22,
                }}
              >
                {p}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', fontSize: 24, color: 'rgba(255,255,255,0.75)' }}>
            Jeddah, Saudi Arabia · alnoorarabia-consultants.com
          </div>
        </div>
      </div>
    ),
    size,
  )
}
