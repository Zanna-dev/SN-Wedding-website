const INVITATION_OPENED_KEY = 'ns2026-invitation-opened'

export function getInvitationOpenedState(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return window.sessionStorage.getItem(INVITATION_OPENED_KEY) === 'true'
  } catch {
    return false
  }
}

export function rememberInvitationOpened() {
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.setItem(INVITATION_OPENED_KEY, 'true')
  } catch {
    // The invitation remains usable when browser storage is unavailable.
  }
}
