import { useRef, useState } from 'react'

export function useCallInspection() {
  const [pinnedId, setPinnedId] = useState(null)
  const disclosure = useRef(null)

  function pinFromTree(id) {
    setPinnedId(id)
    disclosure.current.open = true
  }

  return { pinnedId, setPinnedId, disclosure, pinFromTree }
}
