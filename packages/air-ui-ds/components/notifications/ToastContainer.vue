<template>
    <div>
        <TransitionGroup
            v-for="position in positions"
            :key="position"
            tag="div"
            :class="[
                'fixed z-[99999] flex w-full max-w-md flex-col gap-2 p-4 pointer-events-none',
                positionClass[position],
            ]"
            :css="false"
            @enter="onEnter"
            @leave="onLeave"
        >
            <ToastItem
                v-for="toast in toastsByPosition[position]"
                :key="toast.id"
                :toast
                :data-transition="toast.options.transition ?? ToastTransition.SLIDE"
                :data-position="position"
                class="pointer-events-auto"
                @close="remove(toast.id)"
            />
        </TransitionGroup>
    </div>
</template>

<script setup lang="ts">
const { toasts, remove } = useDSToasts()

const positions = Object.values(ToastPosition)

const positionClass: Record<ToastPosition, string> = {
    [ToastPosition.TOP_LEFT]: 'top-0 left-0 items-start',
    [ToastPosition.TOP_CENTER]: 'top-0 left-1/2 -translate-x-1/2 items-center',
    [ToastPosition.TOP_RIGHT]: 'top-0 right-0 items-end',
    [ToastPosition.BOTTOM_LEFT]: 'bottom-0 left-0 items-start',
    [ToastPosition.BOTTOM_CENTER]: 'bottom-0 left-1/2 -translate-x-1/2 items-center',
    [ToastPosition.BOTTOM_RIGHT]: 'bottom-0 right-0 items-end',
}

// Offset the toast travels from, pointing away from the screen edge it is anchored to
const entryOffset = (position: string) => {
    if (position.endsWith('left')) return 'translateX(-100%)'
    if (position.endsWith('right')) return 'translateX(100%)'
    return position.startsWith('top') ? 'translateY(-100%)' : 'translateY(100%)'
}

const hiddenFrame = (transition: string, position: string): Keyframe => {
    if (transition === ToastTransition.ZOOM) return { opacity: 0, transform: 'scale(0.5)' }
    if (transition === ToastTransition.FLIP) return { opacity: 0, transform: 'perspective(400px) rotateX(90deg)' }
    return { opacity: 0, transform: entryOffset(position) }
}

const shownFrame: Keyframe = { opacity: 1, transform: 'none' }

const animate = (element: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions, done: () => void) => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || typeof element.animate !== 'function') return done()

    element.animate(keyframes, options).onfinish = done
}

const onEnter = (element: Element, done: () => void) => {
    const { transition = ToastTransition.SLIDE, position = '' } = (element as HTMLElement).dataset
    if (transition === ToastTransition.NONE) return done()

    const hidden = hiddenFrame(transition, position)
    // Bounce overshoots the final position before settling
    const easing = transition === ToastTransition.BOUNCE ? 'cubic-bezier(0.34, 1.56, 0.64, 1)' : 'ease-out'
    animate(
        element,
        [hidden, shownFrame],
        { duration: transition === ToastTransition.BOUNCE ? 400 : 250, easing },
        done,
    )
}

const onLeave = (element: Element, done: () => void) => {
    const { transition = ToastTransition.SLIDE, position = '' } = (element as HTMLElement).dataset
    if (transition === ToastTransition.NONE) return done()

    animate(
        element,
        [shownFrame, hiddenFrame(transition, position)],
        { duration: 150, easing: 'ease-in', fill: 'forwards' },
        done,
    )
}

const toastsByPosition = computed(() =>
    Object.fromEntries(
        positions.map((position) => [
            position,
            toasts.value.filter((toast) => (toast.options.position ?? ToastPosition.BOTTOM_CENTER) === position),
        ]),
    ),
)
</script>
