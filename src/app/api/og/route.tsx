import { ImageResponse } from 'next/og';

export const runtime = 'edge';

function decodificar(s: string) {
  try {
    const b = s.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b + '='.repeat((4 - (b.length % 4)) % 4));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return { n: 'Não informado', v: '0', d: '' };
  }
}

function reais(v: string) {
  return 'R$ ' + (Number(v || 0) / 100)
    .toFixed(2)
    .replace('.', ',')
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const d = decodificar(url.searchParams.get('d') || '');
  const nome = String(d.n || 'Não informado').slice(0, 42);

  const base = url.origin;
  const fonte = await fetch(base + '/fonts/Inter-Bold.ttf');
  const dados = await fonte.arrayBuffer();

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '1600px',
          display: 'flex',
          flexDirection: 'column',
          background: '#0e1a2b',
          fontFamily: 'Inter',
          padding: '70px',
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, color: '#7f96ad', letterSpacing: 2 }}>
          AMBIENTE SEGURO · AUTENTICADO
        </div>

        <div
          style={{
            display: 'flex',
            width: 150,
            height: 150,
            borderRadius: 75,
            background: '#1db954',
            marginTop: 70,
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 90,
            color: '#06331a',
          }}
        >
          ✓
        </div>

        <div style={{ display: 'flex', fontSize: 52, color: '#cfe3f7', marginTop: 40 }}>
          Comprovante de
        </div>
        <div style={{ display: 'flex', fontSize: 52, color: '#cfe3f7' }}>
          transferência
        </div>

        <div style={{ display: 'flex', fontSize: 108, color: '#ffffff', marginTop: 34 }}>
          {reais(d.v)}
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            background: '#132a45',
            borderRadius: 28,
            padding: '44px',
            marginTop: 'auto',
          }}
        >
          <div style={{ display: 'flex', fontSize: 26, color: '#7f96ad' }}>PIX ENVIADO</div>
          <div style={{ display: 'flex', fontSize: 42, color: '#ffffff', marginTop: 8 }}>
            {d.d || '—'}
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: '#7f96ad', marginTop: 34 }}>PARA</div>
          <div style={{ display: 'flex', fontSize: 46, color: '#ffffff', marginTop: 8 }}>{nome}</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 1600,
      fonts: [{ name: 'Inter', data: dados, weight: 700, style: 'normal' }],
    },
  );
}