/* ==========================================================================
   GrammarSimulator Studio v2.8.0 — Zero-Dependency Offline SVG QR Encoder
   ISO/IEC 18004 QR Code (Versions 1–10, Byte Mode, ECC Level L, Mask 0)
   Generates genuinely scannable <svg> codes completely offline.
   ========================================================================== */
(function (global) {
  'use strict';

  // GF(256) tables with primitive polynomial 0x11D
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  function gfMul(a, b) {
    return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]];
  }

  function rsGenerator(ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsCompute(data, ecLen) {
    const gen = rsGenerator(ecLen);
    const rem = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      for (let j = 0; j < ecLen - 1; j++) rem[j] = rem[j + 1];
      rem[ecLen - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) rem[j] ^= gfMul(gen[j + 1], factor);
      }
    }
    return rem;
  }

  // Version table for ECC Level L: [dataCodewords, ecPerBlock, numBlocksGroup1, dataPerBlockG1, numBlocksGroup2, dataPerBlockG2, alignCenters]
  const VERSIONS_L = [
    null,
    [19,   7, 1, 19, 0,  0, []],
    [34,  10, 1, 34, 0,  0, [6, 18]],
    [55,  15, 1, 55, 0,  0, [6, 22]],
    [80,  20, 1, 80, 0,  0, [6, 26]],
    [108, 26, 1, 108, 0, 0, [6, 30]],
    [136, 18, 2, 68, 0,  0, [6, 34]],
    [156, 20, 2, 78, 0,  0, [6, 22, 38]],
    [194, 24, 2, 97, 0,  0, [6, 24, 42]],
    [232, 30, 2, 116, 0, 0, [6, 26, 46]],
    [274, 18, 2, 68, 2, 69, [6, 28, 50]],
    [324, 20, 4, 81, 0,  0, [6, 30, 54]],
    [370, 24, 2, 92, 2, 93, [6, 32, 58]],
    [428, 26, 4, 107, 0, 0, [6, 34, 62]],
    [461, 30, 3, 115, 1, 116, [6, 26, 46, 66]]
  ];

  // Format bits for ECC L (01) + Mask 0 (000) with BCH(15,5) & XOR 0x5412
  const FORMAT_L_MASK0 = 0x77c4;

  function pickVersion(byteLen) {
    for (let v = 1; v < VERSIONS_L.length; v++) {
      const cap = VERSIONS_L[v][0];
      const countBits = v <= 9 ? 8 : 16;
      const totalBits = 4 + countBits + byteLen * 8;
      if (Math.ceil(totalBits / 8) <= cap) return v;
    }
    return -1;
  }

  function pushBits(arr, val, len) {
    for (let i = len - 1; i >= 0; i--) arr.push((val >>> i) & 1);
  }

  function encodeMatrix(text) {
    const utf8 = new TextEncoder().encode(String(text || ''));
    const v = pickVersion(utf8.length);
    if (v < 0) return null;

    const spec = VERSIONS_L[v];
    const dataCap = spec[0];
    const ecPerBlock = spec[1];
    const b1Count = spec[2], b1Data = spec[3];
    const b2Count = spec[4], b2Data = spec[5];
    const aligns = spec[6];

    const bits = [];
    pushBits(bits, 0b0100, 4); // Byte mode
    pushBits(bits, utf8.length, v <= 9 ? 8 : 16);
    for (let i = 0; i < utf8.length; i++) pushBits(bits, utf8[i], 8);

    const maxBits = dataCap * 8;
    const term = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < term; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataBytes = new Uint8Array(dataCap);
    for (let i = 0; i < bits.length / 8; i++) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];
      dataBytes[i] = b;
    }
    let padIdx = 0;
    for (let i = bits.length / 8; i < dataCap; i++) {
      dataBytes[i] = (padIdx++ % 2 === 0) ? 0xec : 0x11;
    }

    // Split into RS blocks & interleave
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < b1Count; i++) {
      const slice = dataBytes.slice(offset, offset + b1Data);
      offset += b1Data;
      dataBlocks.push(slice);
      ecBlocks.push(rsCompute(slice, ecPerBlock));
    }
    for (let i = 0; i < b2Count; i++) {
      const slice = dataBytes.slice(offset, offset + b2Data);
      offset += b2Data;
      dataBlocks.push(slice);
      ecBlocks.push(rsCompute(slice, ecPerBlock));
    }

    const interleaved = [];
    const maxDataLen = Math.max(b1Data, b2Data);
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < dataBlocks.length; b++) {
        if (i < dataBlocks[b].length) interleaved.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < ecBlocks.length; b++) interleaved.push(ecBlocks[b][i]);
    }

    // Allocate matrix (size = 17 + 4*v)
    const size = 17 + 4 * v;
    const mod = Array.from({ length: size }, () => new Int8Array(size)); // 0=unset, 1=white, 2=black
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    function setFunc(r, c, dark) {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      mod[r][c] = dark ? 2 : 1;
      isFunc[r][c] = 1;
    }

    function placeFinder(r0, c0) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr, c = c0 + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const border = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const center = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFunc(r, c, inBox && (border || center));
        }
      }
    }
    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    // Alignment patterns
    for (let i = 0; i < aligns.length; i++) {
      for (let j = 0; j < aligns.length; j++) {
        const ar = aligns[i], ac = aligns[j];
        if ((i === 0 && j === 0) || (i === 0 && j === aligns.length - 1) || (i === aligns.length - 1 && j === 0)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) === 2 || (dr === 0 && dc === 0);
            setFunc(ar + dr, ac + dc, dark);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }
    // Dark module
    setFunc(size - 8, 8, true);

    // Reserve format info spots
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        isFunc[8][i] = 1;
        isFunc[i][8] = 1;
      }
    }
    for (let i = 0; i < 8; i++) isFunc[8][size - 1 - i] = 1;
    for (let i = 0; i < 7; i++) isFunc[size - 1 - i][8] = 1;

    // Reserve version info for v >= 7 (BCH 18,6)
    if (v >= 7) {
      let rem = v;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      const vBits = (v << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const bit = ((vBits >>> i) & 1) === 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }

    // Place data bits (zig-zag) with Mask 0: (r + c) % 2 === 0
    const allBits = [];
    for (let i = 0; i < interleaved.length; i++) pushBits(allBits, interleaved[i], 8);
    let bitPos = 0;
    let up = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < size; step++) {
        const r = up ? (size - 1 - step) : step;
        for (let colOff = 0; colOff < 2; colOff++) {
          const c = right - colOff;
          if (!isFunc[r][c]) {
            const rawBit = bitPos < allBits.length ? allBits[bitPos++] : 0;
            const masked = ((r + c) % 2 === 0) ? (rawBit ^ 1) : rawBit;
            mod[r][c] = masked ? 2 : 1;
          }
        }
      }
      up = !up;
    }

    // Write Format Info (ECC L, Mask 0)
    for (let i = 0; i <= 5; i++) setFunc(8, i, ((FORMAT_L_MASK0 >>> i) & 1) === 1);
    setFunc(8, 7, ((FORMAT_L_MASK0 >>> 6) & 1) === 1);
    setFunc(8, 8, ((FORMAT_L_MASK0 >>> 7) & 1) === 1);
    setFunc(7, 8, ((FORMAT_L_MASK0 >>> 8) & 1) === 1);
    for (let i = 9; i < 15; i++) setFunc(14 - i, 8, ((FORMAT_L_MASK0 >>> i) & 1) === 1);

    for (let i = 0; i < 8; i++) setFunc(size - 1 - i, 8, ((FORMAT_L_MASK0 >>> i) & 1) === 1);
    for (let i = 8; i < 15; i++) setFunc(8, size - 15 + i, ((FORMAT_L_MASK0 >>> i) & 1) === 1);

    return { size, mod, version: v };
  }

  function createSvgElement(text, pixelSize, fgColor, bgColor) {
    const res = encodeMatrix(text);
    if (!res) return null;
    const quiet = 3;
    const total = res.size + quiet * 2;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + total + ' ' + total);
    svg.setAttribute('width', String(pixelSize || 168));
    svg.setAttribute('height', String(pixelSize || 168));
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Offline QR Code');
    svg.classList.add('gs-qr-svg');
    svg.style.cssText = 'border-radius:10px; background:' + (bgColor || '#FFFFFF') + '; display:block; max-width:100%; height:auto;';

    const bg = document.createElementNS(ns, 'rect');
    bg.setAttribute('width', String(total));
    bg.setAttribute('height', String(total));
    bg.setAttribute('fill', bgColor || '#FFFFFF');
    svg.appendChild(bg);

    let d = '';
    for (let r = 0; r < res.size; r++) {
      for (let c = 0; c < res.size; c++) {
        if (res.mod[r][c] === 2) {
          d += 'M' + (c + quiet) + ',' + (r + quiet) + 'h1v1h-1z';
        }
      }
    }
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', fgColor || '#0F172A');
    svg.appendChild(path);
    return svg;
  }

  global.GrammarQR = {
    encodeMatrix,
    createSvgElement
  };
})(window);
