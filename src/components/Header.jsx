import { CrownIcon, LogOutIcon } from './Icons.jsx'

// Top bar: blue with the logo on desktop. On phones the Home screen shows its own greeting row,
// so CSS hides this bar there.
export default function Header({ username, onLogout }) {
  return (
    <header className="header">
      <div className="header-brand">
        <CrownIcon size={28} />
        <span className="header-title">Svenska Quest</span>
      </div>
      <div className="header-user">
        <span className="header-greeting">
          Hej, <strong>{username}</strong>
        </span>
        <button type="button" className="btn btn--header" onClick={onLogout}>
          <LogOutIcon size={18} />
          Log out
        </button>
      </div>
    </header>
  )
}
