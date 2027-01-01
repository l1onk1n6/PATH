import ResumePreview from '../templates/ResumePreview';
import { demoWith } from './demoResume';

const A4_W = 794;   // A4 bei 96 dpi
const A4_H = 1123;

/** Echte PATH-Vorlage mit Beispieldaten, als Blatt verkleinert. */
export default function PaperPreview({ templateId, accent, width, tilt = 0, shadow = true, crop = 1 }:
  { templateId: string; accent: string; width: number; tilt?: number; shadow?: boolean; crop?: number }) {
  const s = width / A4_W;
  return (
    <div style={{
      width, height: A4_H * s * crop, overflow: 'hidden', borderRadius: 8, background: '#fff',
      transform: tilt ? `rotate(${tilt}deg)` : undefined,
      boxShadow: shadow ? '0 30px 80px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.06)' : '0 0 0 1px rgba(0,0,0,0.06)',
      flexShrink: 0, pointerEvents: 'none', userSelect: 'none',
    }} aria-hidden>
      <div style={{ width: A4_W, height: A4_H, transform: `scale(${s})`, transformOrigin: 'top left' }}>
        <ResumePreview resume={demoWith(templateId, accent)} />
      </div>
    </div>
  );
}
