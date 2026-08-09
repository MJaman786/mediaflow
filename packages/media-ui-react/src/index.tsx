import {
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type RefCallback,
} from 'react'

type Key = string | number

export interface GridOptions<T> {
  items: T[]
  hasMore?: boolean
  isLoading?: boolean
  getKey?: (item: T, index: number) => Key
  onLoadMore?: () => void
  onSelect?: (item: T, index: number) => void
  onView?: (item: T, index: number) => void
}

export interface GridItemBindings {
  ref: RefCallback<HTMLElement>
  tabIndex: number
  role: string
  'aria-label': string
  onClick: () => void
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void
}

export function useMediaGrid<T>(options: GridOptions<T>) {
  const { items, hasMore = false, isLoading = false, getKey, onLoadMore, onSelect, onView } = options
  const sentinelRef = useRef<HTMLElement | null>(null)
  const observedItems = useRef(new Map<Key, HTMLElement>())

  useEffect(() => {
    if (!hasMore || !onLoadMore || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          onLoadMore()
        }
      },
      { rootMargin: '320px' },
    )

    if (sentinelRef.current) {
      observer.observe(sentinelRef.current)
    }

    return () => observer.disconnect()
  }, [hasMore, onLoadMore])

  const getItemRef = (item: T, index: number) => (element: HTMLElement | null) => {
    const key = getKey?.(item, index) ?? index
    const registry = observedItems.current
    const previous = registry.get(key)

    if (previous && previous !== element) {
      registry.delete(key)
    }

    if (element) {
      registry.set(key, element)
    }
  }

  const getItemProps = (item: T, index: number): GridItemBindings => {
    const key = getKey?.(item, index) ?? index
    return {
      ref: getItemRef(item, index),
      tabIndex: 0,
      role: 'button',
      'aria-label': `Open item ${String(key)}`,
      onClick: () => {
        onSelect?.(item, index)
        onView?.(item, index)
      },
      onKeyDown: (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect?.(item, index)
          onView?.(item, index)
        }
      },
    }
  }

  return {
    items,
    hasMore,
    isLoading,
    sentinelRef,
    getItemProps,
    getSentinelProps: () => ({
      ref: (element: HTMLElement | null) => {
        sentinelRef.current = element
      },
      'aria-hidden': true as const,
    }),
  }
}

export interface LightboxOptions<T> {
  items: T[]
  initialIndex?: number
  onClose?: () => void
  onOpen?: (item: T, index: number) => void
  onChange?: (item: T, index: number) => void
}

export interface LightboxBindings {
  ref: RefCallback<HTMLElement>
  role: string
  tabIndex: number
  'aria-modal': true
  'aria-label': string
}

export function useMediaLightbox<T>(options: LightboxOptions<T>) {
  const { items, initialIndex = -1, onClose, onOpen, onChange } = options
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const activeItem = activeIndex >= 0 ? items[activeIndex] ?? null : null
  const panelRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (activeIndex < 0) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose?.()
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setActiveIndex((current) => {
          const next = Math.max(0, current - 1)
          onChange?.(items[next], next)
          return next
        })
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setActiveIndex((current) => {
          const next = Math.min(items.length - 1, current + 1)
          onChange?.(items[next], next)
          return next
        })
      }
    }

    window.addEventListener('keydown', handleKeyDown as unknown as EventListener)
    return () => window.removeEventListener('keydown', handleKeyDown as unknown as EventListener)
  }, [activeIndex, items, onChange, onClose])

  useEffect(() => {
    if (activeIndex >= 0 && activeItem) {
      onOpen?.(activeItem, activeIndex)
    }
  }, [activeIndex, activeItem, onOpen])

  const openAt = (index: number) => {
    const next = Math.min(Math.max(index, 0), items.length - 1)
    setActiveIndex(next)
    onChange?.(items[next], next)
  }

  const close = () => {
    setActiveIndex(-1)
    onClose?.()
  }

  const goToNext = () => {
    setActiveIndex((current) => {
      const next = current < 0 ? 0 : Math.min(items.length - 1, current + 1)
      onChange?.(items[next], next)
      return next
    })
  }

  const goToPrevious = () => {
    setActiveIndex((current) => {
      const next = current < 0 ? 0 : Math.max(0, current - 1)
      onChange?.(items[next], next)
      return next
    })
  }

  return {
    isOpen: activeIndex >= 0,
    activeIndex,
    activeItem,
    panelRef,
    openAt,
    close,
    goToNext,
    goToPrevious,
    getBackdropProps: (): HTMLAttributes<HTMLElement> => ({
      role: 'presentation',
      onClick: close,
    }),
    getPanelProps: (): LightboxBindings => ({
      ref: (element) => {
        panelRef.current = element
      },
      role: 'dialog',
      tabIndex: -1,
      'aria-modal': true,
      'aria-label': 'Media preview',
    }),
  }
}

export interface ReelOptions<T> {
  items: T[]
  onActiveChange?: (item: T, index: number) => void
}

export function useMediaReelSwiper<T>(options: ReelOptions<T>) {
  const { items, onActiveChange } = options
  const containerRef = useRef<HTMLElement | null>(null)
  const itemRefs = useRef(new Map<number, HTMLElement>())
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (!visible) return

        const index = Number((visible.target as HTMLElement).dataset.index ?? 0)
        setActiveIndex(index)
        if (items[index]) {
          onActiveChange?.(items[index], index)
        }
      },
      { threshold: [0.45, 0.6, 0.8] },
    )

    for (const element of itemRefs.current.values()) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [items, onActiveChange])

  const registerItem = (index: number) => (element: HTMLElement | null) => {
    const registry = itemRefs.current
    const existing = registry.get(index)

    if (existing && existing !== element) {
      registry.delete(index)
    }

    if (element) {
      element.dataset.index = String(index)
      registry.set(index, element)
    }
  }

  const getItemProps = (index: number) => ({
    ref: registerItem(index),
    'data-index': index,
    'aria-label': `Reel ${index + 1}`,
  })

  return {
    containerRef,
    activeIndex,
    getContainerProps: (): HTMLAttributes<HTMLElement> & { ref: RefCallback<HTMLElement> } => ({
      ref: (element) => {
        containerRef.current = element
      },
      role: 'list',
    }),
    getItemProps,
  }
}
