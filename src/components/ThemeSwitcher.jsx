import { useTheme } from '../ThemeContext.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme()
  const { text } = useLanguage()
  const light = theme === 'light'
  const label = light ? text.ui.darkTheme : text.ui.lightTheme
  return (
    <button
      className="theme-switcher"
      type="button"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
    >
      <span className="theme-icon" aria-hidden="true">
        {light ? '☾' : '☀︎'}
      </span>
      <span className="theme-label" aria-hidden="true">
        {label}
      </span>
    </button>
  )
}
