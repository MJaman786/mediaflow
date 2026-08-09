import { useEffect, useRef, useState, type KeyboardEvent, type RefCallback } from 'react'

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

export function useMediaGrid<T>(options: GridOptions<T>) {
  const { items, hasMore = false, isLoading = false, getKey, onLoadMore, onSelect, onView } = options
  const sentinelRef = useRef<unknown>(null)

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

    const current = sentinelRef.current as HTMLElement | null
    if (current) {
      observer.observe(current)
    }

    return () => observer.disconnect()
  }, [hasMore, onLoadMore])

  const getItemProps = (item: T, index: number) => ({
    ref: ((element: HTMLElement | null) => {
      const _ = element
      void _
    }) as RefCallback<HTMLElement>,
    tabIndex: 0,
    role: 'button',
    'aria-label': `Open item ${String(getKey?.(item, index) ?? index)}`,
    onClick: () => {
      onSelect?.(item, index)
      onView?.(item, index)
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        onSelect?.(item, index)
        onView?.(item, index)
      }
    },
  })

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

export function useMediaLightbox<T>(options: LightboxOptions<T>) {
  const { items, initialIndex = -1, onClose, onOpen, onChange } = options
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const activeItem = activeIndex >= 0 ? items[activeIndex] ?? null : null

  useEffect(() => {
    if (activeIndex < 0) return

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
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

    globalThis.addEventListener('keydown', handleKeyDown)
    return () => globalThis.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, items, onChange, onClose])

  useEffect(() => {
    if (activeIndex >= 0 && activeItem) {
      onOpen?.(activeItem, activeIndex)
    }
  }, [activeIndex, activeItem, onOpen])

  return {
    isOpen: activeIndex >= 0,
    activeIndex,
    activeItem,
    openAt: (index: number) => {
      const next = Math.min(Math.max(index, 0), items.length - 1)
      setActiveIndex(next)
      onChange?.(items[next], next)
    },
    close: () => {
      setActiveIndex(-1)
      onClose?.()
    },
    goToNext: () => {
      setActiveIndex((current) => {
        const next = current < 0 ? 0 : Math.min(items.length - 1, current + 1)
        onChange?.(items[next], next)
        return next
      })
    },
    goToPrevious: () => {
      setActiveIndex((current) => {
        const next = current < 0 ? 0 : Math.max(0, current - 1)
        onChange?.(items[next], next)
        return next
      })
    },
  }
}

export interface ReelOptions<T> {
  items: T[]
  onActiveChange?: (item: T, index: number) => void
}

export function useMediaReelSwiper<T>(options: ReelOptions<T>) {
  const { items, onActiveChange } = options
  const containerRef = useRef<unknown>(null)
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

  return {
    containerRef,
    activeIndex,
    getContainerProps: () => ({
      ref: (element: unknown) => {
        containerRef.current = element
      },
      role: 'list',
    }),
    getItemProps: (index: number) => ({
      ref: registerItem(index),
      'data-index': index,
      'aria-label': `Reel ${index + 1}`,
    }),
  }
}
