import { useEffect, type RefObject } from 'react'
import { createWallLayout } from './wallLayout'

const EASING = 0.09
const DRAG_EASING = 0.3
const FLING_MS = 260
const KEY_STEP = 240
const LINE_HEIGHT = 32

const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [KEY_STEP, 0],
  ArrowRight: [-KEY_STEP, 0],
  ArrowUp: [0, KEY_STEP],
  ArrowDown: [0, -KEY_STEP],
}

/** Nieskończone przesuwanie siatki: kółko/gładzik, przeciąganie i strzałki. */
export function useInfiniteWall(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const wall = ref.current
    if (!wall) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const layout = createWallLayout(wall)
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    const velocity = { x: 0, y: 0 }
    let frame = 0
    let lastFrame = 0
    let pointer: { id: number; x: number; y: number; time: number } | null = null

    const tick = (now: number) => {
      // Wygładzanie niezależne od częstotliwości odświeżania ekranu
      const elapsed = lastFrame ? Math.min(now - lastFrame, 64) : 16
      const ease = reducedMotion.matches
        ? 1
        : 1 - Math.pow(1 - (pointer ? DRAG_EASING : EASING), elapsed / 16.67)
      lastFrame = now
      current.x += (target.x - current.x) * ease
      current.y += (target.y - current.y) * ease

      const settled = Math.hypot(target.x - current.x, target.y - current.y) < 0.1
      if (settled) Object.assign(current, target)
      layout.apply(current.x, current.y, !reducedMotion.matches)
      frame = settled ? 0 : requestAnimationFrame(tick)
      if (settled) lastFrame = 0
    }

    const render = () => {
      layout.measure()
      layout.apply(current.x, current.y, !reducedMotion.matches)
    }

    // Odsłania zdjęcia spoza pierwszego ekranu: po wczytaniu strony lub przy pierwszym ruchu
    const showAll = () => {
      if (wall.dataset.ready !== undefined) return
      wall.dataset.ready = ''
      render()
    }

    const move = (dx: number, dy: number) => {
      showAll()
      target.x += dx
      target.y += dy
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return // powiększanie strony
      event.preventDefault()
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? LINE_HEIGHT : 1
      const [dx, dy] =
        event.shiftKey && !event.deltaX ? [event.deltaY, 0] : [event.deltaX, event.deltaY]
      move(-dx * unit, -dy * unit)
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp }
      velocity.x = velocity.y = 0
      Object.assign(target, current)
      wall.setPointerCapture(event.pointerId)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (pointer?.id !== event.pointerId) return
      const dx = event.clientX - pointer.x
      const dy = event.clientY - pointer.y
      const elapsed = Math.max(event.timeStamp - pointer.time, 1)
      velocity.x = velocity.x * 0.6 + (dx / elapsed) * 0.4
      velocity.y = velocity.y * 0.6 + (dy / elapsed) * 0.4
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp }
      move(dx, dy)
    }

    const onPointerEnd = (event: PointerEvent) => {
      if (pointer?.id !== event.pointerId) return
      const isFling = event.type === 'pointerup' && event.timeStamp - pointer.time < 80
      pointer = null
      if (isFling && !reducedMotion.matches) move(velocity.x * FLING_MS, velocity.y * FLING_MS)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const step = ARROWS[event.key]
      if (!step || event.altKey || event.ctrlKey || event.metaKey) return
      event.preventDefault()
      move(...step)
    }

    const resizeObserver = new ResizeObserver(render)
    resizeObserver.observe(wall)

    const events = new AbortController()
    const { signal } = events
    if (document.readyState === 'complete') showAll()
    else window.addEventListener('load', showAll, { once: true, signal })
    wall.addEventListener('wheel', onWheel, { passive: false, signal })
    wall.addEventListener('pointerdown', onPointerDown, { signal })
    wall.addEventListener('pointermove', onPointerMove, { signal })
    wall.addEventListener('pointerup', onPointerEnd, { signal })
    wall.addEventListener('pointercancel', onPointerEnd, { signal })
    wall.addEventListener('keydown', onKeyDown, { signal })

    return () => {
      events.abort()
      resizeObserver.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [ref])
}
