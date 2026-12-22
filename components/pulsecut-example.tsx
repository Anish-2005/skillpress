"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

const duration = 6
const beat = .5
const cues = [
  { time: 0, label: "Establish the pulse" },
  { time: 2, label: "Introduce the repeat" },
  { time: 4, label: "Mark the lift" },
  { time: 5.5, label: "Hold through the tail" },
]

function amplitude(time: number) {
  const mark = Math.floor(time / beat)
  const phase = time % beat
  return (mark % 4 === 0 ? .69 : mark % 2 === 0 ? .49 : .23) * Math.exp(-9 * phase)
}

function makeExcerpt() {
  const rate = 16000
  const count = duration * rate
  const data = new DataView(new ArrayBuffer(44 + count * 2))
  const ascii = (offset: number, marker: string) => [...marker].forEach((char, i) => data.setUint8(offset + i, char.charCodeAt(0)))
  ascii(0, "RIFF")
  data.setUint32(4, data.byteLength - 8, true)
  ascii(8, "WAVEfmt ")
  data.setUint32(16, 16, true)
  data.setUint16(20, 1, true)
  data.setUint16(22, 1, true)
  data.setUint32(24, rate, true)
  data.setUint32(28, rate * 2, true)
  data.setUint16(32, 2, true)
  data.setUint16(34, 16, true)
  ascii(36, "data")
  data.setUint32(40, count * 2, true)
  for (let i = 0; i < count; i++) {
    const time = i / rate
    const phase = time % beat
    const tone = time < 2 ? 108 : time < 4 ? 146 : 195
    const attack = Math.min(1, phase * 250)
    const release = Math.min(1, (duration - time) * 18)
    data.setInt16(44 + i * 2, Math.round(32700 * amplitude(time) * attack * release * Math.sin(2 * Math.PI * tone * phase)), true)
  }
  return new Blob([data.buffer], { type: "audio/wav" })
}

export function PulsecutExample() {
  const audio = useRef<HTMLAudioElement>(null)
  const source = useRef<string | null>(null)
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  useEffect(() => () => { if (source.current) URL.revokeObjectURL(source.current) }, [])

  function seek(next: number) {
    if (audio.current && source.current) audio.current.currentTime = next
    setTime(next)
  }

  async function toggle() {
    const element = audio.current
    if (!element) return
    if (playing) { element.pause(); return }
    setError(false)
    if (!source.current) {
      source.current = URL.createObjectURL(makeExcerpt())
      element.src = source.current
      element.currentTime = time
    }
    if (time >= duration) element.currentTime = 0
    try { await element.play() } catch { setError(true) }
  }

  const active = cues.findLast(({ time: start }) => time >= start) ?? cues[0]
  return <div className="demo-panel editorial-demo">
    <p className="eyebrow">Synthetic audio excerpt</p>
    <h3>Read the rhythm</h3>
    <p>Play a six-second synthesized track or move to a cue. The marks illustrate how a shot ledger can follow a repeating phrase.</p>
    <audio ref={audio} onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
    <svg className="pulse-waveform" viewBox="0 0 480 96" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 48H480" className="pulse-grid" />
      {cues.map(({ time: start }) => <path key={start} d={`M${start * 80} 5V91`} className="pulse-grid" />)}
      {Array.from({ length: 192 }, (_, index) => {
        const offset = (index + .3) / 32
        const height = amplitude(offset) * 56 * (.48 + Math.abs(Math.sin(index * 2.19)) * .52) + 1.2
        return <path key={index} className={offset <= time ? "pulse-played" : "pulse-unplayed"} d={`M${index * 2.5} ${48 - height}V${48 + height}`} />
      })}
      <path d={`M${time * 80} 0V96`} className="pulse-playhead" />
    </svg>
    <div className="pulse-controls">
      <button type="button" className="button button-secondary" onClick={toggle}>{playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : "Play"}</button>
      <input type="range" aria-label="Excerpt position" min={0} max={duration} step={.1} value={time} onChange={(event) => seek(Number(event.target.value))} />
      <output>{time.toFixed(1)} / {duration.toFixed(1)} s</output>
    </div>
    <div className="demo-steps" role="group" aria-label="Cue marks">{cues.map((cue) => <button type="button" key={cue.time} onClick={() => seek(cue.time)} aria-pressed={cue === active}>
      <span>{cue.time.toFixed(1)}s</span>{cue.label}
    </button>)}</div>
    {error && <p role="status">Playback is unavailable in this browser. You can still inspect every cue.</p>}
  </div>
}
