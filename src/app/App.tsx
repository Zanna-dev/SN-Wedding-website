import { lazy, Suspense, useState } from 'react'
import { InvitationCover } from '../components/InvitationCover'
import { weddingContent } from '../content/wedding'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useTheme } from '../hooks/useTheme'

const loadInvitation = () => import('./Invitation')
const Invitation = lazy(loadInvitation)

export default function App() {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'open'>('sealed')
  const reduced = useReducedMotion()
  const { dark, toggle } = useTheme()

  function open(skip = false) {
    if (skip || reduced) { setStage('open'); return }
    setStage('opening')
    window.setTimeout(() => setStage('open'), 650)
  }

  return <>
    {stage !== 'sealed' && <div inert={stage !== 'open'}>
      <Suspense fallback={stage === 'open' ? <p role="status">Opening invitation…</p> : null}>
        <Invitation dark={dark} toggle={toggle} opened={stage === 'open'} />
      </Suspense>
    </div>}
    {stage !== 'open' && <InvitationCover content={weddingContent} opening={stage === 'opening'}
      onOpen={() => open()} onSkip={() => open(true)} />}
  </>
}

