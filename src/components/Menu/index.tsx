import { HistoryIcon, HouseIcon, MoonIcon, SettingsIcon, SunIcon } from 'lucide-react';
import styles from './styles.module.css';
import { useState, useEffect } from 'react';

export function Menu() {

  type AvailableThemes = 'dark' | 'light';

  const [theme, setTheme] = useState<AvailableThemes>(() => {
    const storageTheme = (localStorage.getItem('theme') as AvailableThemes || 'dark');
    return storageTheme;
  });

  const nextThemeIcon = {
    dark: <SunIcon />,
    light: <MoonIcon />
  }

  function handleThemeChange (
    event: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
  ) {
    event.preventDefault();

    setTheme(prevTheme => {
      const nextTheme = prevTheme === 'dark' ? 'light' : 'dark';
      return nextTheme;
    })
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return <div className={styles.menu}>
    <a href="#" className={styles.menuLink} aria-label='Ir para a Home' title='Ir para a Home'>
      <HouseIcon/>
    </a>

    <a href="#" className={styles.menuLink} aria-label='Ir para o Histórico' title='Ir para o Histórico'>
      <HistoryIcon/>
    </a>

    <a href="#" className={styles.menuLink} aria-label='Ir para Configurações' title='Ir para Configurações'>
      <SettingsIcon/>
    </a>

    <a href="#" className={styles.menuLink} aria-label='Mudar Tema' title='Mudar Tema' onClick={handleThemeChange}>
      {nextThemeIcon[theme]}
    </a>
  </div>
}