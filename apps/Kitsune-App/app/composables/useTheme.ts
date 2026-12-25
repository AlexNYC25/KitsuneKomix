
type Theme = 'light' | 'dark' | 'ocean' | 'forest'



export function useTheme() {
  const theme = useCookie<Theme>('app-theme', {
    default: () => 'ocean'
  })

  function setTheme(value: Theme) {
    theme.value = value

    if (import.meta.client) {
      document.documentElement.dataset.theme = value;
    }
  }

  return {
    theme,
    setTheme
  }
}