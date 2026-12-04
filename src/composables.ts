import { onMounted, ref, watch } from 'vue'

export function useCountUp(source: () => number, duration = 800) {
  const shown = ref(0)
  let raf = 0
  function animate(to: number) {
    cancelAnimationFrame(raf)
    const from = shown.value
    const start = performance.now()
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      shown.value = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
  }
  onMounted(() => animate(source()))
  watch(source, (v) => animate(v))
  return shown
}
