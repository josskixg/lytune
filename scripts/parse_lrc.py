#!/usr/bin/env python3
"""
parse_lrc.py - Parse standard & enhanced LRC files into word-level timed tokens.

Features:
  - Supports standard `[mm:ss.xx]` / `[mm:ss.xxx]` line timestamps.
  - Supports enhanced word tags `<mm:ss.xx>` when available.
  - Falls back to syllable-weighted proportional word timing when only line-level
    timestamps exist, producing smooth karaoke/kinetic typography timing.
  - Auto-tags potential emphasis words (uppercase/punctuation/last hook words).
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Any


LINE_TS_RE = re.compile(r"\[(\d{1,2}):(\d{2})(?:[.:](\d{1,3}))?\]")
META_TAG_RE = re.compile(r"^\[([a-zA-Z]+):(.*)\]$")
SECTION_HEADER_RE = re.compile(
    r"^(?:\[(?:chorus|verse|intro|outro|bridge|pre-?chorus|hook|reff|refrain|interlude|music|instrumental)[^\]]*\]"
    r"|\((?:chorus|verse|reff|bridge)[^)]*\))$",
    re.I,
)
WORD_TS_RE = re.compile(r"<(\d{1,2}):(\d{2})(?:[.:](\d{1,3}))?>\s*([^<]+)")
VOWEL_GROUP_RE = re.compile(r"[aeiouyAEIOUY]+")


def parse_timestamp(minutes: str, seconds: str, frac: str | None) -> float:
    """Convert mm, ss, and fractional digits into seconds."""
    base = int(minutes) * 60 + int(seconds)
    if not frac:
        return float(base)
    if len(frac) == 1:
        return base + int(frac) * 0.1
    if len(frac) == 2:
        return base + int(frac) * 0.01
    return base + int(frac[:3]) * 0.001


def estimate_syllables(word: str) -> int:
    """Estimate syllable count to weight word duration more naturally than char length."""
    cleaned = re.sub(r"[^a-zA-Z]", "", word)
    if not cleaned:
        return 1
    groups = VOWEL_GROUP_RE.findall(cleaned)
    return max(1, len(groups))


def detect_emphasis(word: str, idx: int, total_words: int) -> bool:
    """Heuristic to flag hook/emphasis words for visual contrast."""
    stripped = word.strip(".,!?\"'()[]{}")
    if not stripped:
        return False
    if stripped.isupper() and len(stripped) > 1:
        return True
    if word.endswith(("!", "?")):
        return True
    if total_words >= 3 and idx == total_words - 1:
        return True
    return False


def parse_lrc_text(
    lrc_text: str,
    default_last_duration: float = 4.0,
    total_duration: float = 30.0,
    start_offset: float = 0.0,
) -> dict[str, Any]:
    """Parse raw LRC or untimed plain-text lyrics into timed lyric lines with word tokens."""
    metadata: dict[str, str] = {}
    raw_entries: list[tuple[float, str]] = []
    plain_candidates: list[str] = []

    for raw_line in lrc_text.splitlines():
        line = raw_line.strip()
        if not line:
            continue

        matches = list(LINE_TS_RE.finditer(line))
        if not matches:
            meta_match = META_TAG_RE.match(line)
            if meta_match:
                key, val = meta_match.group(1).lower(), meta_match.group(2).strip()
                metadata[key] = val
                continue
            if not SECTION_HEADER_RE.match(line):
                plain_candidates.append(line)
            continue

        text_start = matches[-1].end()
        lyric_body = line[text_start:].strip()
        for m in matches:
            ts = parse_timestamp(m.group(1), m.group(2), m.group(3))
            raw_entries.append((ts, lyric_body))

    plain_final_end: float | None = None
    if raw_entries:
        raw_entries.sort(key=lambda item: item[0])
        metadata["timing_mode"] = "lrc_timestamped"
    elif plain_candidates:
        metadata["timing_mode"] = "plain_proportional"
        weights = [sum(estimate_syllables(tok) for tok in ln.split()) + 1.4 for ln in plain_candidates]
        total_wt = sum(weights) or 1.0
        base_start = max(0.0, float(start_offset))
        usable_span = max(len(plain_candidates) * 1.2, float(total_duration) if total_duration > 0 else len(plain_candidates) * 3.0)
        cursor = base_start
        for ln, wt in zip(plain_candidates, weights):
            raw_entries.append((round(cursor, 3), ln))
            cursor += usable_span * (wt / total_wt)
        plain_final_end = round(base_start + usable_span, 3)

    # Offset adjustment if `[offset:...]` metadata is present (milliseconds)
    offset_ms = 0.0
    if "offset" in metadata:
        try:
            offset_ms = float(metadata["offset"])
        except ValueError:
            offset_ms = 0.0
    offset_sec = offset_ms / 1000.0

    lines: list[dict[str, Any]] = []
    for idx, (start_raw, body) in enumerate(raw_entries):
        start = max(0.0, round(start_raw + offset_sec, 3))
        if idx + 1 < len(raw_entries):
            next_start = max(start + 0.25, round(raw_entries[idx + 1][0] + offset_sec, 3))
            end = next_start
        elif plain_final_end is not None:
            end = max(round(start + 0.5, 3), plain_final_end)
        else:
            end = round(start + default_last_duration, 3)

        if not body:
            # Keep instrumental breaks as explicit rest markers when gap >= 1.5s
            if end - start >= 1.5:
                lines.append(
                    {
                        "index": len(lines),
                        "start": start,
                        "end": end,
                        "text": "",
                        "is_instrumental": True,
                        "words": [],
                    }
                )
            continue

        # Check for enhanced LRC word tags `<mm:ss.xx> word`
        word_matches = list(WORD_TS_RE.finditer(body))
        words_out: list[dict[str, Any]] = []
        if word_matches:
            clean_words = []
            for w_idx, wm in enumerate(word_matches):
                w_start = max(start, round(parse_timestamp(wm.group(1), wm.group(2), wm.group(3)) + offset_sec, 3))
                w_text = wm.group(4).strip()
                if w_text:
                    clean_words.append((w_start, w_text))

            for w_idx, (w_start, w_text) in enumerate(clean_words):
                w_end = clean_words[w_idx + 1][0] if w_idx + 1 < len(clean_words) else end
                words_out.append(
                    {
                        "text": w_text,
                        "start": w_start,
                        "end": max(w_start + 0.08, round(w_end, 3)),
                        "emphasis": detect_emphasis(w_text, w_idx, len(clean_words)),
                    }
                )
            display_text = " ".join(w["text"] for w in words_out)
        else:
            tokens = body.split()
            syllables = [estimate_syllables(tok) for tok in tokens]
            weights = [syl + 0.25 * len(tok) for tok, syl in zip(tokens, syllables)]
            total_weight = sum(weights) or 1.0
            # Cap spoken span by natural singing pace so typing doesn't drag across pauses
            natural_vocal_span = max(0.9, sum(syllables) * 0.24 + 0.35)
            active_span = min(max(0.3, (end - start) * 0.90), natural_vocal_span)
            cursor = start
            for w_idx, (tok, wt) in enumerate(zip(tokens, weights)):
                dur = active_span * (wt / total_weight)
                w_end = min(end, cursor + dur)
                words_out.append(
                    {
                        "text": tok,
                        "start": round(cursor, 3),
                        "end": round(max(cursor + 0.08, w_end), 3),
                        "emphasis": detect_emphasis(tok, w_idx, len(tokens)),
                    }
                )
                cursor = w_end
            display_text = body

        speak_end = round(words_out[-1]["end"], 3) if words_out else end
        lines.append(
            {
                "index": len(lines),
                "start": start,
                "end": end,
                "speak_end": speak_end,
                "text": display_text,
                "is_instrumental": False,
                "words": words_out,
            }
        )

    return {"metadata": metadata, "lines": lines}


def main() -> int:
    parser = argparse.ArgumentParser(description="Parse LRC or plain-text lyrics into word-timed lyric JSON.")
    parser.add_argument("--lrc", type=Path, required=True, help="Path to input .lrc or plain .txt file.")
    parser.add_argument("--out", type=Path, required=True, help="Path to output JSON file.")
    parser.add_argument("--last-duration", type=float, default=4.0, help="Fallback duration for final line (sec).")
    parser.add_argument("--duration", type=float, default=30.0, help="Target span (sec) for untimed plain-text lyrics.")
    parser.add_argument("--start-offset", type=float, default=0.0, help="Start offset (sec) for untimed plain-text lyrics.")
    args = parser.parse_args()

    text = args.lrc.read_text(encoding="utf-8-sig")
    parsed = parse_lrc_text(
        text,
        default_last_duration=args.last_duration,
        total_duration=args.duration,
        start_offset=args.start_offset,
    )
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(parsed, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Parsed {len(parsed['lines'])} lyric lines ({parsed['metadata'].get('timing_mode', 'lrc')}) -> {args.out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
