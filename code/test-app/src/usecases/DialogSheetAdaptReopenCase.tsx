import { useEffect, useState } from 'react'
import { Button, Paragraph, Sheet, Dialog as ThestralUIDialog, YStack } from 'thestralui'

/**
 * Repro for: "adapted sheet never shows again after the first open/close".
 *
 * The key ingredient is `unmountChildrenWhenHidden` on a fit-mode sheet: on
 * reopen the frame remounts before its children, so the sheet briefly
 * measures a near-empty frame. That transient measurement retargets the
 * position spring to a nearly-closed snap point, and starting that second
 * animation makes the driver fire the superseded first animation's owed
 * completion callback — which synced at.current back to the stale target.
 * When the real content height landed, animateTo saw at.current already at
 * the target and bailed, leaving the frame parked offscreen with no
 * animation running. The same clobber also reproduces without remount by
 * closing mid-enter and reopening mid-exit, which is what the test does.
 */
export function DialogSheetAdaptReopenCase() {
  const [open, setOpen] = useState(false)

  // let the playwright test drive open/close imperatively — the sheet overlay
  // covers the viewport so synthetic clicks don't reliably reach Pressable
  useEffect(() => {
    ;(window as any).__dialogSetOpen = setOpen
    return () => {
      delete (window as any).__dialogSetOpen
    }
  }, [])

  return (
    <YStack p="4" gap="4" items="center">
      <Button testID="open-dialog" onPress={() => setOpen(true)}>
        Open Dialog
      </Button>

      <ThestralUIDialog modal open={open} onOpenChange={setOpen}>
        <ThestralUIDialog.Adapt when="max-md">
          <Sheet
            transition="medium"
            zIndex={250_000}
            modal
            snapPointsMode="fit"
            dismissOnSnapToBottom
            unmountChildrenWhenHidden
          >
            <Sheet.Overlay
              bg="shadow-6"
              opacity="enter:0 exit:0"
              onPress={() => setOpen(false)}
            />
            <Sheet.Container testID="sheet-frame">
              <Sheet.Background bg="background" />
              <YStack p="4" gap="4">
                <ThestralUIDialog.Adapt.Contents />
              </YStack>
            </Sheet.Container>
          </Sheet>
        </ThestralUIDialog.Adapt>

        <ThestralUIDialog.Portal>
          <ThestralUIDialog.Overlay key="overlay" onPress={() => setOpen(false)} />
          <ThestralUIDialog.Content key="content">
            <YStack gap="3">
              <ThestralUIDialog.Title size="6">Reopen Dialog</ThestralUIDialog.Title>
              <ThestralUIDialog.Description>
                This sheet must show every time it opens, not only the first.
              </ThestralUIDialog.Description>
              <Paragraph testID="dialog-content-marker">reopen-content-marker</Paragraph>
              <ThestralUIDialog.Close asChild displayWhenAdapted>
                <Button testID="close-dialog">Close</Button>
              </ThestralUIDialog.Close>
            </YStack>
          </ThestralUIDialog.Content>
        </ThestralUIDialog.Portal>
      </ThestralUIDialog>
    </YStack>
  )
}
