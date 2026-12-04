import { FastList } from '@thestralui/fast-list'
import { startFrameObserver } from '@thestralui/helpers-thestralui/performance'
import { useEffect, useRef, useState } from 'react'
import { Button, Text, View } from 'thestralui'
import { FlatList } from './fastListBenchControl'

const rows = Array.from({ length: 1000 }, (_, i) => `Row ${i + 1}`)
const rowHeight = 48
const viewportHeight = 384
const distance = rows.length * rowHeight - viewportHeight
const scrollMs = 2000

type Trial = { kind: 'FastList' | 'FlatList'; start: number }
type ListHandle = {
  scrollToOffset: (args: { offset: number; animated: boolean }) => void
}

function MeasureList({ kind, start }: Trial) {
  const list = useRef<ListHandle | null>(null)
  const [mountMs, setMountMs] = useState<number>()
  const [frameDrops, setFrameDrops] = useState<number>()

  useEffect(() => {
    if (mountMs === undefined) return
    let drops = 0
    let firstFrame: number | undefined
    let frame: number
    const stop = startFrameObserver((event) => {
      drops += event.droppedFrames
    })
    function scroll(timestamp: number) {
      firstFrame ??= timestamp
      const progress = Math.min(1, (timestamp - firstFrame) / scrollMs)
      list.current?.scrollToOffset({ offset: distance * progress, animated: false })
      if (progress < 1) {
        frame = requestAnimationFrame(scroll)
      } else {
        frame = requestAnimationFrame(() => {
          stop()
          setFrameDrops(drops)
        })
      }
    }
    frame = requestAnimationFrame(scroll)
    return () => {
      cancelAnimationFrame(frame)
      stop()
    }
  }, [mountMs])

  const props = {
    data: rows,
    keyExtractor: (item: string) => item,
    ref: (value: ListHandle | null) => {
      list.current = value
    },
    renderItem: ({ item, index }: { item: string; index: number }) => (
      <View
        style={{ height: rowHeight }}
        onLayout={
          index === 0
            ? () => {
                const elapsed = performance.now() - start
                setMountMs((ms) => ms ?? elapsed)
              }
            : undefined
        }
      >
        <Text>{item}</Text>
      </View>
    ),
  }
  return (
    <>
      <View style={{ height: viewportHeight }}>
        {kind === 'FlatList' ? (
          <FlatList
            {...props}
            getItemLayout={(_, index) => ({
              index,
              length: rowHeight,
              offset: index * rowHeight,
            })}
          />
        ) : (
          <FastList
            {...props}
            estimatedItemSize={rowHeight}
            getFixedItemSize={() => rowHeight}
            ItemSeparatorComponent={null}
          />
        )}
      </View>
      {mountMs !== undefined && frameDrops !== undefined && (
        <Text testID={`result-${kind}`}>
          {mountMs.toFixed(2)} ms, {frameDrops} missed JS frames
        </Text>
      )}
    </>
  )
}

export function FastListBench() {
  const [trial, setTrial] = useState<Trial>()
  return (
    <View>
      {(['FastList', 'FlatList'] as const).map((kind) => (
        <Button
          key={kind}
          accessibilityLabel={kind}
          onPress={() => setTrial({ kind, start: performance.now() })}
        >
          {kind}
        </Button>
      ))}
      {trial && <MeasureList key={trial.start} {...trial} />}
    </View>
  )
}
