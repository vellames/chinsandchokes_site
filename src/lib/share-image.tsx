import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const SHARE_SIZE = { width: 1200, height: 630 };

const COLORS = {
  charcoal: '#121312',
  line: '#333630',
  bone: '#f4f1e8',
  muted: '#b5b8ae',
  lime: '#e7fc38',
};

export interface ShareCard {
  /** One short line over the title. */
  readonly kicker: string;
  readonly title: string;
  readonly number?: { readonly value: string; readonly label: string } | undefined;
  /** Up to five names with their numbers, first one in lime. */
  readonly rows?: readonly { readonly name: string; readonly value: string }[] | undefined;
  /** Two shares of 100, drawn as a bar with the higher one in lime. */
  readonly split?: { readonly a: number; readonly b: number } | undefined;
}

/** Long names shrink so the title never runs out of the picture. */
const titleSize = (title: string) =>
  title.length <= 14 ? 170 : title.length <= 26 ? 132 : title.length <= 40 ? 104 : 84;

/** The picture people see when a link is sent: brand type, one idea, one number. */
export async function shareImage({ kicker, title, number, rows, split }: ShareCard) {
  const [font, wordmark] = await Promise.all([
    readFile(join(process.cwd(), 'src/assets/BarlowCondensed-ExtraBoldItalic.ttf')),
    readFile(join(process.cwd(), 'public/brand/wordmark.png')),
  ]);
  const aIsHigher = split ? split.a >= split.b : true;
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '52px 64px',
        background: COLORS.charcoal,
        color: COLORS.bone,
        fontFamily: 'Barlow',
        textTransform: 'uppercase',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 38, color: COLORS.muted }}>{kicker}</span>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- drawn into a PNG by next/og: no optimizer and nobody reads an alt there */}
        <img src={`data:image/png;base64,${wordmark.toString('base64')}`} width={270} height={64} />
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 48,
        }}
      >
        <span
          style={{
            display: 'flex',
            flex: 1,
            fontSize: rows ? Math.min(104, titleSize(title)) : titleSize(title),
            lineHeight: 0.92,
            textWrap: 'balance',
          }}
        >
          {title}
        </span>
        {number && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <span style={{ fontSize: 190, lineHeight: 0.85, color: COLORS.lime }}>
              {number.value}
            </span>
            <span style={{ marginTop: 18, fontSize: 34, color: COLORS.muted }}>{number.label}</span>
          </div>
        )}
      </div>
      {rows ? (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {rows.slice(0, 5).map(({ name, value }, i) => (
            <div
              key={name}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '5px 0',
                fontSize: 50,
                lineHeight: 1,
                borderTop: `2px solid ${COLORS.line}`,
                color: i === 0 ? COLORS.lime : COLORS.bone,
              }}
            >
              <span>{`${i + 1}  ${name}`}</span>
              <span>{value}</span>
            </div>
          ))}
        </div>
      ) : split ? (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 130,
              lineHeight: 0.9,
            }}
          >
            <span style={{ color: aIsHigher ? COLORS.lime : COLORS.bone }}>{split.a}%</span>
            <span style={{ color: aIsHigher ? COLORS.bone : COLORS.lime }}>{split.b}%</span>
          </div>
          <div style={{ display: 'flex', gap: 8, height: 26, marginTop: 22 }}>
            <div
              style={{ width: `${split.a}%`, background: aIsHigher ? COLORS.lime : COLORS.bone }}
            />
            <div
              style={{ width: `${split.b}%`, background: aIsHigher ? COLORS.bone : COLORS.lime }}
            />
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', height: 10, width: 220, background: COLORS.lime }} />
      )}
    </div>,
    { ...SHARE_SIZE, fonts: [{ name: 'Barlow', data: font, style: 'normal', weight: 800 }] },
  );
}
