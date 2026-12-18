<template>
    <div ref="dropdownContainer" data-test="dropdown-container" :class="[isRelative && 'relative']">
        <!-- Activator Wrapper -->
        <div
            ref="activatorWrapper"
            class="dropdown-activator"
            @click="onActivatorClick"
            @keydown="onActivatorKeydown"
            @mouseenter="onActivatorMouseEnter"
            @mouseleave="onActivatorMouseLeave"
        >
            <slot name="activator" :isOpen="isOpen" />
        </div>

        <template v-if="shouldTeleport">
            <!-- Teleported Dropdown Menu -->
            <teleport :to="teleportTo">
                <Transition
                    appear
                    enter-active-class="transition-opacity duration-200 ease-out motion-reduce:transition-none"
                    enter-from-class="opacity-0"
                    leave-active-class="transition-opacity duration-150 ease-in motion-reduce:transition-none"
                    leave-to-class="opacity-0"
                >
                    <div
                        v-if="isOpen"
                        ref="dropdown"
                        data-dropdown-menu-panel
                        v-bind="$attrs"
                        :class="[
                            'bg-background-surface',
                            'min-w-48',
                            'py-1',
                            'rounded',
                            hasShadow && 'shadow-lg',
                            'flex flex-col',
                            hasBorder && 'border border-border-default',
                            dropdownClass,
                        ]"
                        :style="{
                            ...computedTeleportStyle,
                            zIndex: zIndex,
                        }"
                        @keydown="onPanelKeydown"
                        @mouseenter="onDropdownMouseEnter"
                        @mouseleave="onDropdownMouseLeave"
                    >
                        <slot v-if="$slots.items" name="items" :onClose="close" />
                        <template v-else-if="items?.length">
                            <template v-for="(item, index) in items" :key="index">
                                <DropdownSectionItem v-if="item.sectionTitle" :text="item.text" :icon="item.icon" />

                                <DropdownMenu
                                    v-else-if="canOpenNested(item)"
                                    :items="item.children"
                                    :position="DropdownPosition.RIGHT_TOP"
                                    :positionXOffset="nestedMenuGap"
                                    :positionYOffset="0"
                                    :trigger="trigger"
                                    :hasShadow
                                    :hasBorder
                                    :disabled="disabled || item.disabled"
                                    :prefetchOn
                                    :level="level + 1"
                                >
                                    <template #activator>
                                        <DropdownMenuItem
                                            :actionType="DropdownActionType.ACTION"
                                            :text="item.text"
                                            :icon="item.icon"
                                            :size="item.size"
                                            :type="item.type"
                                            :userDisplayName="item.userDisplayName"
                                            :userProfileImg="item.userProfileImg"
                                            :imgUrl="item.imgUrl"
                                            :alt="item.alt"
                                            :helpText="item.helpText"
                                            :hasSeparator="item.hasSeparator"
                                            :disabled="disabled || item.disabled"
                                            :hasNestedLevels="true"
                                            :prefetchOn
                                        />
                                    </template>
                                </DropdownMenu>

                                <DropdownMenuItem
                                    v-else
                                    :actionType="resolveItemActionType(item)"
                                    :text="item.text"
                                    :icon="item.icon"
                                    :size="item.size"
                                    :type="item.type"
                                    :checked="item.checked"
                                    :steps="item.steps"
                                    :stepValue="item.stepValue"
                                    :userDisplayName="item.userDisplayName"
                                    :userProfileImg="item.userProfileImg"
                                    :imgUrl="item.imgUrl"
                                    :alt="item.alt"
                                    :helpText="item.helpText"
                                    :to="item.to"
                                    :isExternal="item.isExternal"
                                    :hasSeparator="item.hasSeparator"
                                    :disabled="disabled || item.disabled"
                                    :hasNestedLevels="hasNestedItems(item)"
                                    :prefetchOn
                                    @click="handleClick(item, $event)"
                                    @update:stepValue="handleStepChange(item, $event)"
                                />
                            </template>
                        </template>
                    </div>
                </Transition>
            </teleport>
        </template>
        <template v-else>
            <Transition
                appear
                enter-active-class="transition-all duration-200 ease-out motion-reduce:transition-none"
                enter-from-class="opacity-0 scale-95"
                leave-active-class="transition-all duration-150 ease-in motion-reduce:transition-none"
                leave-to-class="opacity-0 scale-95"
            >
                <div
                    v-if="isOpen"
                    ref="dropdown"
                    data-dropdown-menu-panel
                    v-bind="$attrs"
                    :class="[
                        'bg-background-surface',
                        'min-w-48',
                        'py-1',
                        'rounded',
                        hasShadow && 'shadow-lg',
                        'w-full',
                        'flex flex-col',
                        hasBorder && 'border border-border-default',
                        positionClass ? positionClass : dropdownPositionClass,
                        dropdownClass,
                    ]"
                    :style="{
                        ...(!positionClass ? positionOffsetStyle : flippedStyle),
                        zIndex: zIndex,
                    }"
                    @keydown="onPanelKeydown"
                    @mouseenter="onDropdownMouseEnter"
                    @mouseleave="onDropdownMouseLeave"
                >
                    <slot v-if="$slots['items']" name="items" :onClose="toggle" />
                    <template v-else-if="items?.length && !$slots['items']">
                        <template v-for="(item, index) in items" :key="index">
                            <DropdownSectionItem v-if="item.sectionTitle" :text="item.text" :icon="item.icon" />

                            <DropdownMenu
                                v-else-if="canOpenNested(item)"
                                :items="item.children"
                                :position="DropdownPosition.RIGHT_TOP"
                                :positionXOffset="nestedMenuGap"
                                :positionYOffset="0"
                                :trigger="trigger"
                                :hasShadow
                                :hasBorder
                                :disabled="disabled || item.disabled"
                                :prefetchOn
                                :level="level + 1"
                            >
                                <template #activator>
                                    <DropdownMenuItem
                                        :actionType="DropdownActionType.ACTION"
                                        :text="item.text"
                                        :icon="item.icon"
                                        :size="item.size"
                                        :type="item.type"
                                        :userDisplayName="item.userDisplayName"
                                        :userProfileImg="item.userProfileImg"
                                        :imgUrl="item.imgUrl"
                                        :alt="item.alt"
                                        :helpText="item.helpText"
                                        :hasSeparator="item.hasSeparator"
                                        :disabled="disabled || item.disabled"
                                        :hasNestedLevels="true"
                                        :prefetchOn
                                    />
                                </template>
                            </DropdownMenu>

                            <DropdownMenuItem
                                v-else
                                :actionType="resolveItemActionType(item)"
                                :text="item.text"
                                :icon="item.icon"
                                :size="item.size"
                                :type="item.type"
                                :checked="item.checked"
                                :steps="item.steps"
                                :stepValue="item.stepValue"
                                :userDisplayName="item.userDisplayName"
                                :userProfileImg="item.userProfileImg"
                                :imgUrl="item.imgUrl"
                                :alt="item.alt"
                                :helpText="item.helpText"
                                :to="item.to"
                                :isExternal="item.isExternal"
                                :hasSeparator="item.hasSeparator"
                                :disabled="disabled || item.disabled"
                                :hasNestedLevels="hasNestedItems(item)"
                                :prefetchOn
                                @click="handleClick(item, $event)"
                                @update:stepValue="handleStepChange(item, $event)"
                            />
                        </template>
                    </template>
                </div>
            </Transition>
        </template>
    </div>
</template>

<script setup lang="ts">
// Imports
import type { CSSProperties } from 'vue'

defineOptions({
    inheritAttrs: false,
})

// Props
const props = defineProps({
    items: Array as PropType<DropdownMenuItem[]>,
    position: {
        type: String as PropType<DropdownPosition>,
        default: DropdownPosition.BOTTOM_RIGHT,
        validator: (value: DropdownPosition) => Object.values(DropdownPosition).includes(value),
    },
    hasShadow: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    hasBorder: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    positionXOffset: {
        type: [Number, String] as PropType<number | string>,
        default: 0,
    },
    positionYOffset: {
        type: [Number, String] as PropType<number | string>,
        default: 0,
    },
    positionClass: String as PropType<string>,
    dropdownClass: String as PropType<string>,
    isRelative: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    shouldTeleport: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    teleportTo: {
        type: String as PropType<string>,
        default: 'body',
    },
    zIndex: {
        type: String as PropType<string>,
        default: '50',
    },
    trigger: {
        type: String as PropType<Trigger>,
        default: Trigger.CLICK,
        validator: (value: Trigger) => Object.values(Trigger).includes(value),
    },
    level: {
        type: Number as PropType<number>,
        default: 1,
    },
    nestedMenuGap: {
        type: Number as PropType<number>,
        default: 8,
    },
    disabled: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    prefetchOn: {
        type: [String, Object] as PropType<PrefetchOnStrategy>,
        default: PrefetchOn.VISIBILITY,
    },
    isSticky: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    autoFlip: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
})

const NATIVE_INTERACTIVE = 'button, a[href], input, select, textarea'
const TEXT_ENTRY = 'input, textarea, select'
const ACTIVATOR_FOCUSABLE = 'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
const PANEL_ITEMS = '[role="menuitem"]:not([tabindex="-1"]), [role="option"][tabindex="0"]'

// Refs
const activatorWrapper = ref<HTMLElement | null>(null)
const dropdown = ref<HTMLElement | null>(null)
const isOpen = ref(false)
const pendingFocus = ref<'first' | 'last' | null>(null)
const closeTimer = ref<ReturnType<typeof setTimeout> | null>(null)

// States
const isPositioned = ref(false)
const activatorRect = ref<DOMRect | null>(null)
const dropdownRect = ref<DOMRect | null>(null)
const isFlipped = ref(false)

// Methods
const close = () => {
    isOpen.value = false
    isPositioned.value = false
    isFlipped.value = false
}

const MAX_NESTED_LEVELS = 3

const hasNestedItems = (item: DropdownMenuItem) => {
    return Array.isArray(item.children) && item.children.length > 0
}

const canOpenNested = (item: DropdownMenuItem) => {
    return props.level < MAX_NESTED_LEVELS && hasNestedItems(item)
}

const resolveItemActionType = (item: DropdownMenuItem) => {
    // Items with children are always ACTION items (never links)
    if (hasNestedItems(item)) {
        return DropdownActionType.ACTION
    }
    return item.actionType ?? DropdownActionType.ACTION
}

const clearCloseTimer = () => {
    if (closeTimer.value !== null) {
        globalThis.clearTimeout(closeTimer.value)
        closeTimer.value = null
    }
}

const scheduleClose = () => {
    clearCloseTimer()
    closeTimer.value = globalThis.setTimeout(() => {
        close()
    }, 120)
}

const open = () => {
    isOpen.value = true
    isPositioned.value = false

    nextTick(() => {
        requestAnimationFrame(() => {
            updateRects()
            isPositioned.value = true
        })
    })
}

const toggle = () => {
    if (isOpen.value) {
        close()
    } else {
        open()
    }
}

const getActivatorElement = () => {
    return activatorWrapper.value
}

const onActivatorClick = (event: MouseEvent) => {
    if (props.disabled) return

    if (props.trigger !== Trigger.CLICK) return
    if (!activatorWrapper.value) return

    if (activatorWrapper.value.contains(event.target as Node)) {
        toggle()
    }
}

const onActivatorMouseEnter = () => {
    if (props.disabled) return

    if (props.trigger !== Trigger.HOVER) return

    clearCloseTimer()
    open()
}

const onActivatorMouseLeave = () => {
    if (props.disabled) return

    if (props.trigger !== Trigger.HOVER) return

    scheduleClose()
}

const onDropdownMouseEnter = () => {
    onActivatorMouseEnter()
}

const onDropdownMouseLeave = () => {
    onActivatorMouseLeave()
}

const getHostActivatorRect = (activatorEl: HTMLElement) => {
    const rect = activatorEl.getBoundingClientRect()
    const frame = activatorEl.ownerDocument !== document ? activatorEl.ownerDocument.defaultView?.frameElement : null

    if (!frame) return rect

    const frameRect = frame.getBoundingClientRect()

    return new DOMRect(rect.x + frameRect.x, rect.y + frameRect.y, rect.width, rect.height)
}

const updateRects = () => {
    const activatorEl = getActivatorElement()
    if (!activatorEl || !dropdown.value) return

    activatorRect.value = getHostActivatorRect(activatorEl)
    dropdownRect.value = dropdown.value.getBoundingClientRect()

    // Only the menus that open above or below the activator flip
    const [primary] = props.position.split('-')
    const isVertical = primary === 'top' || primary === 'bottom'

    isFlipped.value =
        props.autoFlip &&
        isVertical &&
        shouldFlipVertically(
            primary as Position,
            activatorRect.value,
            dropdownRect.value.height,
            Number(props.positionYOffset) || 0,
        )
}

const isToggleItem = (item: DropdownMenuItem) => {
    return [
        DropdownItemType.CHECKBOX,
        DropdownItemType.SWITCH,
        DropdownItemType.CHECK,
        DropdownItemType.ICON_CHECK,
        DropdownItemType.ICON_SWITCH,
        DropdownItemType.ICON_CHECKBOX,
    ].includes(item.type as DropdownItemType)
}

const handleStepChange = (item: DropdownMenuItem, value: string | number) => {
    item.stepCallback?.(value)
}

const handleClick = (item: DropdownMenuItem, checked?: boolean) => {
    item.callback?.(checked)

    if (!isToggleItem(item)) {
        close()
    }
}

const shouldCloseFromTarget = (target: Node) => {
    const dropdownEl = dropdown.value
    const activatorEl = activatorWrapper.value

    if (!dropdownEl || !activatorEl) return false

    const targetElement = target instanceof Element ? target : (target as Node | null)?.parentElement
    if (targetElement?.closest('[data-dropdown-menu-panel]')) {
        return false
    }

    return !dropdownEl.contains(target) && !activatorEl.contains(target)
}

const handleOutsideEvent = (event: Event) => {
    const target = event.target as Node

    if (shouldCloseFromTarget(target)) {
        close()
    }
}

const handleKeydown = (event: KeyboardEvent) => {
    if (!isOpen.value) return

    if (event.key === 'Escape') {
        const activeElement = document.activeElement
        const hadFocus =
            !!activeElement &&
            (dropdown.value?.contains(activeElement) || activatorWrapper.value?.contains(activeElement))

        close()

        if (props.level === 1 && hadFocus) {
            nextTick(() => getActivatorTarget()?.focus())
        }
    }
}

const getActivatorTarget = () => {
    return activatorWrapper.value?.querySelector<HTMLElement>(ACTIVATOR_FOCUSABLE) ?? null
}

const getPanelItems = () => {
    return Array.from(dropdown.value?.querySelectorAll<HTMLElement>(PANEL_ITEMS) ?? []).filter(
        (item) => item.closest('[data-dropdown-menu-panel]') === dropdown.value,
    )
}

const focusPanelItem = (target: 'first' | 'last') => {
    const items = getPanelItems()
    const item = target === 'first' ? items[0] : items.at(-1)
    item?.focus()
}

const openAndFocus = (target: 'first' | 'last') => {
    if (isOpen.value) {
        focusPanelItem(target)
        return
    }

    pendingFocus.value = target
    open()
}

const onActivatorKeydown = (event: KeyboardEvent) => {
    if (props.disabled) return

    const target = event.target as HTMLElement
    const isTextEntry = target.matches(TEXT_ENTRY)
    const isMenuItem = target.getAttribute('role') === 'menuitem'

    if (event.key === 'Enter' || event.key === ' ') {
        if (isTextEntry) return
        if (target.matches(NATIVE_INTERACTIVE) && !event.defaultPrevented) return

        event.preventDefault()
        toggle()
        return
    }

    if (isTextEntry) return

    if (!isMenuItem && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
        event.preventDefault()
        openAndFocus(event.key === 'ArrowDown' ? 'first' : 'last')
    } else if (isMenuItem && event.key === 'ArrowRight') {
        event.preventDefault()
        openAndFocus('first')
    }
}

const onPanelKeydown = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement
    if (target.closest('[data-dropdown-menu-panel]') !== dropdown.value) return

    const items = getPanelItems()
    const index = items.indexOf(document.activeElement as HTMLElement)
    const isTextEntry = target.matches(TEXT_ENTRY)
    let next: HTMLElement | undefined

    if (event.key === 'ArrowLeft' && props.level > 1) {
        event.preventDefault()
        close()
        getActivatorTarget()?.focus()
        return
    }

    if (items.length === 0) return

    if (event.key === 'ArrowDown') {
        next = items[(index + 1) % items.length]
    } else if (event.key === 'ArrowUp') {
        next = index <= 0 ? items.at(-1) : items[index - 1]
    } else if (event.key === 'Home' && !isTextEntry) {
        next = items[0]
    } else if (event.key === 'End' && !isTextEntry) {
        next = items.at(-1)
    } else {
        return
    }

    event.preventDefault()
    next?.focus()
}

const syncActivatorAria = () => {
    const target = getActivatorTarget()
    if (!target) return

    const isOwned = target.hasAttribute('data-dropdown-aria')
    if (!isOwned && activatorWrapper.value?.querySelector('[aria-haspopup]')) return

    target.setAttribute('aria-haspopup', 'menu')
    target.setAttribute('aria-expanded', String(isOpen.value))
    target.setAttribute('data-dropdown-aria', '')
}

// Computed
const resolvedPosition = computed(() => {
    if (!isFlipped.value) return props.position

    const [primary, secondary] = props.position.split('-')

    return `${primary === 'top' ? 'bottom' : 'top'}-${secondary}` as DropdownPosition
})

// The menus with their own position class keep it, so the flipped side is set with styles
const flippedStyle = computed<CSSProperties>(() => {
    if (!isFlipped.value || !props.positionClass) return {}

    const gap = `${Number(props.positionYOffset) || 0}px`

    return resolvedPosition.value.startsWith('top')
        ? { top: 'auto', bottom: '100%', marginTop: '0px', marginBottom: gap }
        : { top: '100%', bottom: 'auto', marginTop: gap, marginBottom: '0px' }
})

const computedTeleportStyle = computed<CSSProperties>(() => {
    if (!isPositioned.value || !activatorRect.value || !dropdownRect.value) {
        return {
            position: 'absolute',
            top: '0px',
            left: '0px',
            visibility: 'hidden',
            zIndex: props.zIndex,
        }
    }

    const a = activatorRect.value
    const d = dropdownRect.value
    const x = Number(props.positionXOffset) || 0
    const y = Number(props.positionYOffset) || 0

    const [primary, secondary] = resolvedPosition.value.toLowerCase().split('-')

    let top = 0
    let left = 0

    if (primary === 'bottom') top = a.bottom + y
    if (primary === 'top') top = a.top - d.height - y
    if (primary === 'left') left = a.left - d.width - x
    if (primary === 'right') left = a.right + x

    if (secondary === 'left') left = a.left
    if (secondary === 'right') left = a.right - d.width
    if (secondary === 'top') top = a.top
    if (secondary === 'bottom') top = a.bottom - d.height

    return props.isSticky
        ? {
              position: 'fixed',
              top: `${top}px`,
              left: `${left}px`,
              width: `${a.width}px`,
              visibility: 'visible',
              zIndex: props.zIndex,
          }
        : {
              position: 'absolute',
              top: `${top + window.scrollY}px`,
              left: `${left + window.scrollX}px`,
              width: `${a.width}px`,
              visibility: 'visible',
              zIndex: props.zIndex,
          }
})

// Styles for non-teleported dropdown
const dropdownPositionClass = computed(() => {
    const variant = {
        [DropdownPosition.LEFT_TOP]: 'absolute right-full top-0',
        [DropdownPosition.LEFT_BOTTOM]: 'absolute right-full bottom-0',
        [DropdownPosition.RIGHT_TOP]: 'absolute left-full top-0',
        [DropdownPosition.RIGHT_BOTTOM]: 'absolute left-full bottom-0',
        [DropdownPosition.TOP_LEFT]: 'absolute left-0 bottom-full',
        [DropdownPosition.TOP_RIGHT]: 'absolute right-0 bottom-full',
        [DropdownPosition.BOTTOM_LEFT]: 'absolute left-0 top-full',
        [DropdownPosition.BOTTOM_RIGHT]: 'absolute right-0 top-full',
    }

    return variant[resolvedPosition.value as DropdownPosition] || 'absolute right-0 top-full'
})

const positionOffsetStyle = computed(() => {
    const normalizeOffset = (value: number | string): string => {
        if (typeof value === 'number') return `${value}px`
        if (/\d+(px|rem|em|%)$/.test(value)) return value
        return `${value}px`
    }

    const x = props.positionXOffset
    const y = props.positionYOffset
    const position = resolvedPosition.value as DropdownPosition

    const style: Record<string, string> = {}

    // Vertical alignment
    if (position === DropdownPosition.TOP_LEFT || position === DropdownPosition.TOP_RIGHT) {
        style.marginBottom = normalizeOffset(y)
    }

    if (position === DropdownPosition.BOTTOM_LEFT || position === DropdownPosition.BOTTOM_RIGHT) {
        style.marginTop = normalizeOffset(y)
    }

    if (position === DropdownPosition.LEFT_TOP || position === DropdownPosition.RIGHT_TOP) {
        style.marginTop = normalizeOffset(y)
    }

    if (position === DropdownPosition.LEFT_BOTTOM || position === DropdownPosition.RIGHT_BOTTOM) {
        style.marginBottom = normalizeOffset(y)
    }

    // Horizontal alignment
    if (position === DropdownPosition.TOP_LEFT || position === DropdownPosition.BOTTOM_LEFT) {
        style.marginLeft = normalizeOffset(x)
    }

    if (position === DropdownPosition.TOP_RIGHT || position === DropdownPosition.BOTTOM_RIGHT) {
        style.marginRight = normalizeOffset(x)
    }

    if (position === DropdownPosition.LEFT_TOP || position === DropdownPosition.LEFT_BOTTOM) {
        style.marginRight = normalizeOffset(x)
    }

    if (position === DropdownPosition.RIGHT_TOP || position === DropdownPosition.RIGHT_BOTTOM) {
        style.marginLeft = normalizeOffset(x)
    }

    return style
})

let frameDocument: Document | null = null

const detachFrameListener = () => {
    frameDocument?.removeEventListener('click', handleOutsideEvent)
    frameDocument = null
}

watch(
    isOpen,
    (open) => {
        syncActivatorAria()
        detachFrameListener()

        const ownerDocument = activatorWrapper.value?.ownerDocument

        if (open && ownerDocument && ownerDocument !== document) {
            frameDocument = ownerDocument
            frameDocument.addEventListener('click', handleOutsideEvent)
        }
    },
    { flush: 'post' },
)

watch(isPositioned, (positioned) => {
    if (!positioned || !pendingFocus.value) return

    const target = pendingFocus.value
    pendingFocus.value = null
    nextTick(() => focusPanelItem(target))
})

defineExpose({ isOpen, open, close, toggle })

onMounted(() => {
    syncActivatorAria()
    document.addEventListener('click', handleOutsideEvent)
    window.addEventListener('resize', close)
    document.addEventListener('scroll', handleOutsideEvent, true)
    document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
    clearCloseTimer()
    detachFrameListener()
    document.removeEventListener('click', handleOutsideEvent)
    window.removeEventListener('resize', close)
    document.removeEventListener('scroll', handleOutsideEvent, true)
    document.removeEventListener('keydown', handleKeydown)
})
</script>
