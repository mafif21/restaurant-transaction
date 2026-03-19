export function ThemeScript() {
  const script = `
    try {
      const key = 'kusuma_rasa_theme';
      const saved = window.localStorage.getItem(key);
      const theme = saved === 'dark' ? 'business' : 'kusuma';
      document.documentElement.setAttribute('data-theme', theme);
    } catch (error) {}
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
