import { Check, ChevronRight, Search } from '@thestralui/local-icons'
import { useState } from 'react'
import { ContextMenu, Menu } from 'thestralui'

export function RecordMenuItems({ context = false }: { context?: boolean }) {
  const Actions = context ? ContextMenu : Menu
  const [pinned, setPinned] = useState(true)
  const [archived, setArchived] = useState(false)
  return (
    <>
      <Actions.Item textValue="Inspect record">
        <Actions.ItemTitle>Inspect record</Actions.ItemTitle>
        <Actions.ItemIcon>
          <Search size={14} />
        </Actions.ItemIcon>
      </Actions.Item>
      <Actions.Separator />
      <Actions.Item disabled textValue="Read only">
        <Actions.ItemTitle>Read only</Actions.ItemTitle>
      </Actions.Item>
      <Actions.Item destructive textValue="Remove record">
        <Actions.ItemTitle color="red">Remove record</Actions.ItemTitle>
      </Actions.Item>
      <Actions.Sub>
        <Actions.SubTrigger key="destinations" textValue="Move to">
          <Actions.ItemTitle>Move to</Actions.ItemTitle>
          <ChevronRight size={16} />
        </Actions.SubTrigger>
        <Actions.Portal>
          <Actions.SubContent p="2" bg="background">
            <Actions.Label>Destinations</Actions.Label>
            <Actions.Item textValue="Inbox">
              <Actions.ItemTitle>Inbox</Actions.ItemTitle>
            </Actions.Item>
          </Actions.SubContent>
        </Actions.Portal>
      </Actions.Sub>
      <Actions.Separator />
      <Actions.CheckboxItem
        checked={pinned}
        onCheckedChange={setPinned}
        textValue="Pinned"
      >
        <Actions.ItemTitle>Pinned</Actions.ItemTitle>
        <Actions.ItemIndicator>
          <Check size={14} />
        </Actions.ItemIndicator>
      </Actions.CheckboxItem>
      <Actions.CheckboxItem
        checked={archived}
        onCheckedChange={setArchived}
        textValue="Archived"
      >
        <Actions.ItemTitle>Archived</Actions.ItemTitle>
        <Actions.ItemIndicator>
          <Check size={14} />
        </Actions.ItemIndicator>
      </Actions.CheckboxItem>
    </>
  )
}
