// Web Audio API による簡易効果音（外部ファイル不要）
let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = "sine",
  volume = 0.3
) {
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = frequency;
    gain.gain.value = volume;
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch {
    // 音が出せない環境では無視
  }
}

export function playCorrectSound() {
  playTone(523, 0.15, "sine", 0.25); // ド
  setTimeout(() => playTone(659, 0.15, "sine", 0.25), 100); // ミ
  setTimeout(() => playTone(784, 0.3, "sine", 0.3), 200); // ソ
}

export function playWrongSound() {
  playTone(300, 0.25, "triangle", 0.15);
}

export function playTapSound() {
  playTone(600, 0.08, "sine", 0.1);
}

// iOS Safari 対策: ユーザー操作時に AudioContext を初期化
export function initAudio() {
  try {
    const ctx = getCtx();
    if (ctx.state === "suspended") {
      ctx.resume();
    }
  } catch {
    // ignore
  }
}
