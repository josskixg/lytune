// Shared by HTML Studio and the Pages canvas. All motion is a function of song time.
const LytuneRecap = (() => {
  const story = ["wrapped-orbit", "wrapped-tempo", "wrapped-echo", "wrapped-triptych"];
  const expand = ids => ids.flatMap(id => id === "wrapped-story" ? story : [id]);
  function sceneAt(ids, elapsed, duration) {
    const position = Math.max(0, elapsed) / Math.max(0.001, duration) * ids.length;
    return ids[Math.min(ids.length - 1, Math.floor(position))];
  }

  // Preserve word indices through wrapping so split words still light up together.
  const graphemes = typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" }) : null;

  function fitWords(c, words, width, height, maxSize, face) {
    let size = Math.ceil(maxSize);
    while (true) {
      c.font = "900 " + size + "px " + face;
      const space = c.measureText(" ").width;
      const lines = [];
      let row;
      function add(str, index, gap) {
        const w = c.measureText(str).width;
        if (!row || row.width + gap + w > width) {
          row = { parts: [], width: 0 };
          lines.push(row);
          gap = 0;
        }
        row.parts.push({ str, index, x: row.width + gap });
        row.width += w + gap;
      }
      words.forEach((word, i) => {
        if (c.measureText(word).width <= width) return add(word, i, space);
        const chars = graphemes ? Array.from(graphemes.segment(word), s => s.segment) : Array.from(word);
        let part = "";
        for (const ch of chars) {
          if (part && c.measureText(part + ch).width > width) {
            add(part, i, space);
            part = "";
          }
          part += ch;
        }
        add(part, i, 0);
      });
      const leading = size * 1.1;
      if (leading * lines.length <= height || size <= 1) return { lines, leading, size };
      size = Math.max(1, Math.floor(size * 0.92));
    }
  }

  function draw(c, { id, t, overlays, palette, title, artist, photo, bpm, pulse, energy, entry, progress }) {
    const { width: w, height: h } = c.canvas;
    const { bg, text, accent, accent2 } = palette;
    const wide = w > h * 1.2;
    const s = Math.min(w, h);
    const pad = s * 0.068;
    const x = wide ? w * 0.26 : w / 2;
    const y = wide ? h / 2 : h * 0.35;
    const r = Math.min(s * 0.393, h * 0.222 + (wide ? s * 0.12 : 0));
    const face = '"Arial Black", "Arial", sans-serif';
    const mono = '"Courier New", monospace';
    const words = entry.text.trim().split(/\s+/).filter(Boolean);
    const timings = entry.words || [];
    const active = timings.length === words.length
      ? timings.filter(word => word.start <= t).length - 1
      : Math.min(words.length - 1, Math.floor(progress * words.length));
    const word = words[Math.max(0, active)] || (overlays.has("title") ? title : "♪");
    const tau = Math.PI * 2;

    function label(value, cx, cy, size, color, maxWidth, font = face, align = "center") {
      c.font = "900 " + size + "px " + font;
      c.fillStyle = color;
      c.textAlign = align;
      c.fillText(value, cx, cy, maxWidth);
    }
    function disc(cx, cy, radius, color) {
      c.fillStyle = color;
      c.beginPath();
      c.arc(cx, cy, radius, 0, tau);
      c.fill();
    }
    function cover(cx, cy, radius) {
      if (photo) {
        const side = Math.min(photo.naturalWidth, photo.naturalHeight);
        c.drawImage(photo, (photo.naturalWidth - side) / 2, (photo.naturalHeight - side) / 2,
          side, side, cx - radius, cy - radius, radius * 2, radius * 2);
      } else {
        c.fillStyle = accent2;
        c.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
        for (let i = 7; i >= 1; i--) {
          disc(cx - 0.36 * radius, cy + 0.26 * radius, i * radius * 0.21, i % 2 ? bg : accent2);
        }
        if (overlays.has("initials")) label(artist.slice(0, 2).toUpperCase(), cx, cy, radius * 0.98, text, radius * 1.6);
      }
    }

    c.save();
    c.textBaseline = "middle";
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    const name = ["ON REPEAT", "THE TEMPO", "LYRIC ECHO", "FINAL CUT"][story.indexOf(id)];
    const top = h * 0.077;
    if (overlays.has("watermark")) label("LYTUNE  /  RECAP", pad, top, s * 0.033, text, w * 0.44, mono, "left");
    if (overlays.has("labels")) label(name, w - pad, top, s * 0.033, accent, w * 0.38, mono, "right");

    c.save();
    c.translate(x, y);
    if (id === "wrapped-orbit") {
      c.rotate(t * 0.14);
      for (let i = 0; i < 28; i++) {
        c.rotate(tau / 28);
        c.fillStyle = i % 2 ? accent2 : accent;
        c.beginPath();
        c.ellipse(0, -r * 0.68, r * 0.085, r * (0.29 + pulse * 0.04), 0.31, 0, tau);
        c.fill();
      }
      disc(0, 0, r * 0.64, accent);
      disc(0, 0, r * 0.6, bg);
      c.rotate(-t * 0.14);
      c.beginPath();
      c.arc(0, 0, r * 0.56, 0, tau);
      c.clip();
      cover(0, 0, r * 0.56);
    } else if (id === "wrapped-tempo") {
      c.rotate(-0.12);
      for (let i = -6; i <= 6; i++) {
        c.strokeStyle = i < 0 ? accent2 : accent;
        c.lineWidth = r * 0.08;
        c.beginPath();
        for (let k = -60; k <= 60; k++) {
          const u = k / 50;
          c.lineTo(r * u * 1.25, r * (i * 0.114 + Math.sin(u * 5 + t * 3 + i * 0.16) * (0.08 + energy * 0.16)));
        }
        c.stroke();
      }
      c.strokeStyle = bg;
      c.lineWidth = r * 0.09;
      c.textAlign = "center";
      const value = bpm ? String(Math.round(bpm)) : "LIVE";
      const size = r * (0.97 + pulse * 0.065);
      c.font = "900 " + size + "px " + face;
      c.strokeText(value, 0, 0, r * 1.86);
      label(value, 0, 0, size, text, r * 1.86);
      c.fillStyle = bg;
      c.fillRect(-r * 0.28, r * 0.34, r * 0.56, r * 0.2);
      label(bpm ? "BPM" : "PULSE", 0, r * 0.45, r * 0.16, text, r * 0.5, mono);
    } else if (id === "wrapped-echo") {
      c.rotate(-0.11);
      const value = word.toUpperCase();
      c.textAlign = "center";
      c.font = "900 " + r * 0.52 + "px " + face;
      c.lineWidth = r * 0.009;
      for (let i = -2; i <= 2; i++) {
        const dy = r * i * (0.39 + pulse * 0.026);
        const dx = r * Math.sin(t * 3 + i) * 0.1;
        c.strokeStyle = i < 0 ? accent2 : accent;
        if (!i) {
          c.fillStyle = accent;
          c.fillText(value, dx, dy, r * 2.14);
        } else c.strokeText(value, dx, dy, r * 2.14);
      }
    } else if (id === "wrapped-triptych") {
      c.rotate(0.06);
      for (let i = -1; i <= 1; i++) {
        c.save();
        const dy = r * (0.14 * Math.sin(t * 2 + i * 1.8) + 0.06 * i);
        c.translate(i * r * 0.71, dy);
        c.fillStyle = i ? accent : accent2;
        c.fillRect(-0.338 * r, -0.82 * r, 0.676 * r, 1.64 * r);
        c.beginPath();
        c.rect(-0.314 * r, -0.796 * r, 0.628 * r, 1.592 * r);
        c.clip();
        cover(-i * r * 0.71, 0, r * (1.04 + pulse * 0.035));
        c.restore();
      }
    }
    c.restore();

    const cx = wide ? w * 0.735 : w / 2;
    const hasFooter = overlays.has("title") || overlays.has("artist");
    const cy = h * (wide ? (hasFooter ? 0.47 : 0.5) : (hasFooter ? 0.7 : 0.739));
    const width = wide ? w * 0.43 : w - 2 * pad;
    const { lines, leading } = fitWords(c, words, width, h * (wide ? 0.51 : hasFooter ? 0.245 : 0.31), s * 0.098, face);
    c.textAlign = "left";
    lines.forEach((row, i) => {
      for (const part of row.parts) {
        c.fillStyle = part.index === active ? accent : text;
        c.fillText(part.str, cx - row.width / 2 + part.x, cy + (i - (lines.length - 1) / 2) * leading);
      }
    });
    if (overlays.has("title")) label(title, cx, h * (wide ? 0.79 : 0.885), s * 0.048, accent, width);
    if (overlays.has("artist")) label(artist.toUpperCase(), cx, h * (overlays.has("title") ? (wide ? 0.86 : 0.94) : (wide ? 0.79 : 0.885)), s * 0.033, text, width, mono);
    c.restore();
  }

  return { story, expand, sceneAt, draw, fitWords };
})();
