let audio: AudioContext | undefined

// Short, filtered noise bursts for the key hitting the switch and rebounding.
export function clack() {
  if (!window.AudioContext) return
  audio ??= new AudioContext()
  if (audio.state === 'suspended') void audio.resume()
  const noise = audio.createBuffer(1, Math.ceil(audio.sampleRate * .05), audio.sampleRate)
  const samples = noise.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  for (const [offset, frequency, level] of [[0, 830, .45], [.065, 2100, .13]]) {
    const start = audio.currentTime + offset
    const source = audio.createBufferSource()
    source.buffer = noise
    const filter = audio.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = frequency
    const gain = audio.createGain()
    gain.gain.setValueAtTime(level, start)
    gain.gain.exponentialRampToValueAtTime(.0001, start + .05)
    source.connect(filter).connect(gain).connect(audio.destination)
    source.start(start)
  }
}
