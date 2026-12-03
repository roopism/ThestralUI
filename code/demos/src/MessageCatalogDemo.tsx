import { Button, Dialog, MessageProvider } from 'thestralui'

export function MessageCatalogDemo() {
  return (
    <MessageProvider messages={{ 'dialog.close': 'Fermer' }}>
      <Dialog>
        <Dialog.Trigger asChild>
          <Button>Ouvrir les réglages</Button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Content>
            <Dialog.Title>Réglages</Dialog.Title>
            <Dialog.Description>Préférences de langue</Dialog.Description>
            <Dialog.Close>×</Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>
    </MessageProvider>
  )
}
