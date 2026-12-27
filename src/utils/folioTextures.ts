import * as THREE from 'three';

const PALETTE = {
  champagne: '#E7CBA4',
  champagnePale: '#F7EFE2',
  antiqueGold: '#A3713E',
  richWine: '#3A1014',
  espresso: '#422515',
  woodBrown: '#311B0E',
};

function drawArchFlowerTile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  ctx.save();
  ctx.translate(x, y);

  // Outer arch stroke (Rich Wine)
  const padX = w * 0.14;
  const padTop = h * 0.12;
  const archW = w - padX * 2;
  const archH = h - padTop * 2;
  const r = archW / 2;

  ctx.strokeStyle = PALETTE.richWine;
  ctx.lineWidth = Math.max(1.5, w * 0.032);
  ctx.beginPath();
  ctx.moveTo(padX, padTop + archH);
  ctx.lineTo(padX, padTop + r);
  ctx.arc(padX + r, padTop + r, r, Math.PI, 0, false);
  ctx.lineTo(padX + archW, padTop + archH);
  ctx.closePath();
  ctx.stroke();

  // Inner fine gold arch line
  const innerInset = w * 0.06;
  const ir = r - innerInset;
  if (ir > 2) {
    ctx.strokeStyle = PALETTE.antiqueGold;
    ctx.lineWidth = Math.max(1, w * 0.016);
    ctx.beginPath();
    ctx.moveTo(padX + innerInset, padTop + archH - innerInset);
    ctx.lineTo(padX + innerInset, padTop + r);
    ctx.arc(padX + r, padTop + r, ir, Math.PI, 0, false);
    ctx.lineTo(padX + archW - innerInset, padTop + archH - innerInset);
    ctx.closePath();
    ctx.stroke();
  }

  // Four-petal Jaipur block-print flower centered inside arch
  const cx = w / 2;
  const cy = padTop + archH * 0.56;
  const petalLen = archW * 0.24;
  const petalWid = archW * 0.13;

  const angles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
  for (const ang of angles) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.fillStyle = PALETTE.richWine;
    ctx.beginPath();
    ctx.moveTo(0, -w * 0.04);
    ctx.quadraticCurveTo(petalWid, -petalLen * 0.55, 0, -petalLen);
    ctx.quadraticCurveTo(-petalWid, -petalLen * 0.55, 0, -w * 0.04);
    ctx.fill();

    // Subtle champagne vein inside petal
    ctx.strokeStyle = PALETTE.champagne;
    ctx.lineWidth = Math.max(1, w * 0.014);
    ctx.beginPath();
    ctx.moveTo(0, -w * 0.07);
    ctx.lineTo(0, -petalLen * 0.72);
    ctx.stroke();
    ctx.restore();
  }

  // Small gold corner buds
  const budOffsets = [
    [-archW * 0.2, -archW * 0.2],
    [archW * 0.2, -archW * 0.2],
    [-archW * 0.2, archW * 0.2],
    [archW * 0.2, archW * 0.2],
  ];
  ctx.fillStyle = PALETTE.antiqueGold;
  for (const [bx, by] of budOffsets) {
    ctx.beginPath();
    ctx.arc(cx + bx, cy + by, Math.max(1.5, w * 0.025), 0, Math.PI * 2);
    ctx.fill();
  }

  // Flower center dot
  ctx.fillStyle = PALETTE.antiqueGold;
  ctx.beginPath();
  ctx.arc(cx, cy, Math.max(2.5, w * 0.055), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function createScarfBlockPrintTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Hand-loomed champagne cotton background
  ctx.fillStyle = PALETTE.champagne;
  ctx.fillRect(0, 0, size, size);

  // Subtle woven textile grain
  ctx.strokeStyle = 'rgba(66, 37, 21, 0.05)';
  ctx.lineWidth = 1;
  for (let i = 0; i < size; i += 4) {
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
  }

  // 4x4 repeating arch + four-petal flower block print
  const cols = 4;
  const rows = 4;
  const tileW = size / cols;
  const tileH = size / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const offsetX = r % 2 === 1 ? tileW * 0.5 : 0;
      drawArchFlowerTile(ctx, c * tileW + offsetX - tileW * 0.25, r * tileH, tileW, tileH);
      if (offsetX > 0 && c === 0) {
        drawArchFlowerTile(ctx, -tileW * 0.25, r * tileH, tileW, tileH);
      }
    }
  }

  // Fine wine block-print border band along edges
  ctx.strokeStyle = PALETTE.richWine;
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, size - 24, size - 24);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createPaperEdgeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = PALETTE.champagnePale;
  ctx.fillRect(0, 0, 256, 128);

  for (let y = 0; y < 128; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(163, 113, 62, 0.22)' : 'rgba(66, 37, 21, 0.1)';
    ctx.fillRect(0, y, 256, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

export function createFolioInteriorSpreadTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const w = 1024;
  const h = 1280;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Warm pale Champagne paper
  ctx.fillStyle = PALETTE.champagnePale;
  ctx.fillRect(0, 0, w, h);

  // Thin Antique Gold border
  ctx.strokeStyle = PALETTE.antiqueGold;
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, w - 84, h - 84);

  // Top Header (above cutout window)
  ctx.fillStyle = PALETTE.espresso;
  ctx.font = '600 21px Montserrat, sans-serif';
  ctx.fillText('CAMPAIGN FOLIO · SELF-INITIATED CONCEPT', 76, 102);

  ctx.fillStyle = PALETTE.richWine;
  ctx.font = 'italic 600 52px Georgia, serif';
  ctx.fillText('One Scarf, Three Plans', 76, 162);

  ctx.fillStyle = PALETTE.antiqueGold;
  ctx.fillRect(76, 184, w - 152, 2);

  // Center Hero Textile Panel: spans x=210..814, y=200..792 so the front cover arch cutout (x~236..788, y~212..778)
  // sees pure repeating Jaipur block-print cotton without any seam or overlapping text!
  const scarfX = 196;
  const scarfY = 202;
  const scarfW = 632;
  const scarfH = 588;

  ctx.fillStyle = PALETTE.champagne;
  ctx.fillRect(scarfX, scarfY, scarfW, scarfH);

  // Subtle woven cotton lines
  ctx.strokeStyle = 'rgba(66, 37, 21, 0.05)';
  ctx.lineWidth = 1;
  for (let i = 0; i < scarfW; i += 6) {
    ctx.beginPath();
    ctx.moveTo(scarfX + i, scarfY);
    ctx.lineTo(scarfX + i, scarfY + scarfH);
    ctx.stroke();
  }
  for (let j = 0; j < scarfH; j += 6) {
    ctx.beginPath();
    ctx.moveTo(scarfX, scarfY + j);
    ctx.lineTo(scarfX + scarfW, scarfY + j);
    ctx.stroke();
  }

  // 4x4 repeating arch + four-petal flower block print inside scarf panel
  const cols = 4;
  const rows = 4;
  const tileW = (scarfW - 32) / cols;
  const tileH = (scarfH - 24) / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      drawArchFlowerTile(
        ctx,
        scarfX + 16 + c * tileW,
        scarfY + 12 + r * tileH,
        tileW,
        tileH,
      );
    }
  }

  ctx.strokeStyle = PALETTE.richWine;
  ctx.lineWidth = 3;
  ctx.strokeRect(scarfX, scarfY, scarfW, scarfH);

  // Side accent captions flanking the textile panel
  ctx.fillStyle = PALETTE.richWine;
  ctx.font = '600 18px Montserrat, sans-serif';
  ctx.fillText('01 · CAROUSEL', 76, 250);
  ctx.fillStyle = PALETTE.espresso;
  ctx.font = '500 17px Georgia, serif';
  ctx.fillText('5 Slides', 76, 280);
  ctx.fillText('9 AM Desk', 76, 306);
  ctx.fillText('4 PM Café', 76, 332);
  ctx.fillText('8 PM Dinner', 76, 358);

  ctx.fillStyle = PALETTE.richWine;
  ctx.font = '600 18px Montserrat, sans-serif';
  ctx.fillText('MOTIF', 852, 250);
  ctx.fillStyle = PALETTE.espresso;
  ctx.font = '500 17px Georgia, serif';
  ctx.fillText('Four-Petal', 852, 280);
  ctx.fillText('Arch Block', 852, 306);
  ctx.fillText('Jaipur', 852, 332);

  // Bottom Left: 02 · Reel Storyboard
  const reelX = 76;
  const reelY = 824;
  const reelW = 420;
  const reelH = 376;
  ctx.fillStyle = PALETTE.richWine;
  ctx.fillRect(reelX, reelY, reelW, reelH);

  ctx.fillStyle = PALETTE.champagne;
  ctx.font = '600 19px Montserrat, sans-serif';
  ctx.fillText('02 · 15S REEL STORYBOARD', reelX + 24, reelY + 46);

  const beats = [
    ['0–2s', 'Would you wear this 3×?'],
    ['2–6s', '9 AM · Loose neck knot'],
    ['6–10s', '4 PM · Tote bag tie'],
    ['10–13s', '8 PM · Evening ribbon'],
    ['13–15s', 'Which look first?'],
  ];
  beats.forEach(([time, label], idx) => {
    const by = reelY + 72 + idx * 56;
    ctx.fillStyle = 'rgba(231, 203, 164, 0.14)';
    ctx.fillRect(reelX + 24, by, reelW - 48, 44);
    ctx.fillStyle = PALETTE.champagne;
    ctx.font = '700 16px Montserrat, sans-serif';
    ctx.fillText(time, reelX + 36, by + 28);
    ctx.font = '500 17px Georgia, serif';
    ctx.fillText(label, reelX + 112, by + 28);
  });

  // Bottom Right: 03 · 7-Day Planning Sheet
  const sheetX = 528;
  const sheetY = 824;
  const sheetW = 420;
  const sheetH = 376;

  ctx.fillStyle = '#FBF6EE';
  ctx.fillRect(sheetX, sheetY, sheetW, sheetH);
  ctx.strokeStyle = PALETTE.antiqueGold;
  ctx.lineWidth = 2;
  ctx.strokeRect(sheetX, sheetY, sheetW, sheetH);

  ctx.fillStyle = PALETTE.richWine;
  ctx.font = '600 22px Georgia, serif';
  ctx.fillText('03 · Seven-Day Plan', sheetX + 24, sheetY + 46);

  const days = [
    'MON · Story Poll',
    'TUE · Reel Teaser',
    'WED · 5-Slide Carousel',
    'THU · Print Detail',
    'FRI · Transformation Reel',
    'SAT · Community Q&A',
    'SUN · Weekly Recap',
  ];
  days.forEach((day, idx) => {
    const dy = sheetY + 68 + idx * 42;
    ctx.fillStyle = PALETTE.champagne;
    ctx.fillRect(sheetX + 24, dy, sheetW - 48, 34);
    ctx.fillStyle = PALETTE.espresso;
    ctx.font = '600 15px Montserrat, sans-serif';
    ctx.fillText(day, sheetX + 36, dy + 22);
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createCoverFoilBadgeTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = PALETTE.richWine;
  ctx.fillRect(0, 0, size, size);

  // Double foil arch border
  ctx.strokeStyle = PALETTE.antiqueGold;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 210, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 192, 0, Math.PI * 2);
  ctx.stroke();

  // Embossed Gold SS Monogram
  ctx.fillStyle = PALETTE.champagne;
  ctx.font = 'italic 600 170px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SS', size / 2, size / 2 - 12);

  ctx.fillStyle = PALETTE.antiqueGold;
  ctx.font = '600 22px Montserrat, sans-serif';
  ctx.fillText('SHAGUN SINGHAL', size / 2, size / 2 + 108);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.48,
  );
  grad.addColorStop(0, 'rgba(49, 27, 14, 0.46)');
  grad.addColorStop(0.55, 'rgba(49, 27, 14, 0.18)');
  grad.addColorStop(1, 'rgba(49, 27, 14, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
