import audio from './audio.json'

const source = name => window.yueduAudio?.[name] || '/audio/' + name + '.mp3'
let cancel, generation = 0, context
const packs = new Map()

export function halt() {
  generation++
  cancel?.()
  cancel = undefined
}

// Unlock the audio context in the tap handler, before any network requests.
async function pronounce(word, id, done) {
  const [pack, start, end] = audio.words[word.py]
  context ??= new (window.AudioContext || window.webkitAudioContext)()
  await context.resume()
  if (id !== generation) return
  if (!packs.has(pack)) {
    const pending = fetch(source(pack))
      .then(response => {
        if (!response.ok) throw Error('Audio unavailable')
        return response.arrayBuffer()
      })
      .then(bytes => context.decodeAudioData(bytes))
      .catch(error => { packs.delete(pack); throw error })
    packs.set(pack, pending)
    if (packs.size > 2) packs.delete(packs.keys().next().value)
  }
  const buffer = await packs.get(pack)
  if (id !== generation) return
  const clip = context.createBufferSource()
  clip.buffer = buffer
  clip.connect(context.destination)
  clip.onended = done
  clip.start(0, start, end - start - .07)
  cancel = () => { clip.onended = null; clip.stop() }
}

function narrate(story, speed, highlight, done, fail) {
  const name = story.id + '-' + story.index
  const times = audio.tracks[name]
  const player = new Audio(source(name))
  let previous = -1
  player.ontimeupdate = player.onplaying = () => {
    const index = Math.max(0, times.findLastIndex(t => player.currentTime >= t))
    if (index !== previous && index < story.lines.length) highlight(index)
    previous = index
  }
  player.onended = done
  player.onerror = fail
  player.defaultPlaybackRate = player.playbackRate = speed
  cancel = () => {
    player.onerror = player.onended = player.ontimeupdate = player.onplaying = null
    player.pause()
    player.removeAttribute('src')
    player.load()
  }
  return player.play()
}

export function listen({story, word, speed, highlight, finish, error}) {
  halt()
  const id = generation
  const done = () => { if (generation === id) finish() }
  function fallback() {
    if (generation !== id) return
    halt()
    const token = generation
    const synth = window.speechSynthesis
    const fail = () => { if (generation === token) error() }
    const voice = synth?.getVoices().find(v => /^(cmn|zh[-_](CN|Hans|TW))/i.test(v.lang))
    if (!voice) return fail()
    cancel = () => synth.cancel()
    function speak(i) {
      if (generation !== token) return
      if (i >= (story?.lines.length ?? 1)) return finish()
      if (story) highlight(i)
      const u = new SpeechSynthesisUtterance(word?.w ?? story.lines[i].cn)
      u.voice = voice
      u.lang = voice.lang
      u.rate = speed
      u.onend = () => speak(i+1)
      u.onerror = fail
      synth.speak(u)
    }
    speak(0)
  }
  try {
    const pending = word ? pronounce(word, id, done) : narrate(story, speed, highlight, done, fallback)
    pending?.catch(fallback)
  } catch { fallback() }
}
