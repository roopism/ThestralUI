import { useRef, useState } from 'react'
import ActionSheet, { type ActionSheetRef } from 'react-native-actions-sheet'
import { Text, YStack } from 'thestralui'
import { Button } from '../components/Button'

export function ActionsSheetComparison() {
  const control = useRef<ActionSheetRef>(null)
  const [index, recordSnap] = useState(0)
  return (
    <YStack gap="2">
      <Button testID="actions-sheet-trigger" onPress={() => control.current?.show()}>
        Open reference panel
      </Button>
      <Text testID="actions-sheet-snap">Actions Sheet snap: {index}</Text>
      <ActionSheet
        ref={control}
        gestureEnabled
        snapPoints={[70, 40]}
        initialSnapIndex={0}
        onSnapIndexChange={recordSnap}
        containerStyle={{ maxHeight: '100%' }}
        testIDs={{
          root: 'actions-sheet-root',
          sheet: 'actions-sheet-frame',
          backdrop: 'actions-sheet-backdrop',
        }}
      >
        <YStack testID="actions-sheet-content" padding="4" minHeight={220}>
          <Text testID="actions-sheet-snap-indicator">Snap index: {index}</Text>
          <Text>Drag down from here to change the reference snap position.</Text>
        </YStack>
      </ActionSheet>
    </YStack>
  )
}
