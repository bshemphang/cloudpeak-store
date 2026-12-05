'use client';

import { useEffect, useRef, useState } from 'react';

export default function SoundToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const nodesRef = useRef<AudioNode[]>([]);

  const makeNoise = (ctx: AudioContext, brown: boolean) => {
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      if (brown) {
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.5;
      } else {
        data[i] = white;
      }
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    return src;
  };

  const start = () => {
    if (ctxRef.current) return;
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    ctxRef.current = ctx;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.connect(ctx.destination);
    gainRef.current = master;

    const river = makeNoise(ctx, true);
    const riverFilter = ctx.createBiquadFilter();
    riverFilter.type = 'lowpass';
    riverFilter.frequency.value = 420;
    const riverGain = ctx.createGain();
    riverGain.gain.value = 0.5;
    river.connect(riverFilter).connect(riverGain).connect(master);
    river.start();

    const rain = makeNoise(ctx, false);
    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 3200;
    rainFilter.Q.value = 0.6;
    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.05;
    rain.connect(rainFilter).connect(rainGain).connect(master);
    rain.start();

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.08;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.12;
    lfo.connect(lfoGain).connect(riverGain.gain);
    lfo.start();

    nodesRef.current = [river, rain, lfo];
    master.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 2);
    setOn(true);
  };

  const stop = () => {
    const ctx = ctxRef.current;
    const master = gainRef.current;
    if (!ctx || !master) return;
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
    setTimeout(() => {
      nodesRef.current.forEach((n) => {
        try {
          (n as OscillatorNode).stop?.();
        } catch {
          // already stopped
        }
      });
      ctx.close().catch(() => undefined);
      ctxRef.current = null;
      gainRef.current = null;
      nodesRef.current = [];
    }, 900);
    setOn(false);
  };

  useEffect(() => {
    return () => {
      if (ctxRef.current) ctxRef.current.close().catch(() => undefined);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={on ? stop : start}
      aria-pressed={on}
      className="inline-flex items-center gap-2 bg-cloudPaper/10 hover:bg-cloudPaper/20 border border-cloudPaper/40 text-cloudPaper text-xs font-bold uppercase tracking-widest px-4 py-2.5 rounded-full backdrop-blur-sm transition-colors"
    >
      <span aria-hidden="true" className="inline-block w-2 h-2 rounded-full bg-current" />
      {on ? 'River sound on, tap to mute' : 'Listen to the river'}
    </button>
  );
}
