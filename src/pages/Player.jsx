
import { useEffect } from 'react'
import Player from '../components/Player'
import playerSchema from '../player.schema'
import { GetURLParams } from '../functions/Utils'
import { defaultFont, isGoogleFont } from '../functions/GoogleFonts'
import style from '../assets/scss/player.module.scss'

const params = GetURLParams();

const rawOptions = new URLSearchParams(
  atob(params.get('options') || '')
);

if (!params.has('platform'))
  params.set('platform', 'system');

if (params.get('platform') === 'system') {
  const host = params.get('host') ?? rawOptions.get('host');
  const rawPort = params.get('port') ?? rawOptions.get('port');
  const parsedPort = rawPort !== null ? Number(rawPort) : null;
  const port = parsedPort !== null && !isNaN(parsedPort) ? parsedPort : null;

  const hasHostInOptions = rawOptions.has('host');
  const hasPortInOptions = rawOptions.has('port');

  if (hasHostInOptions || hasPortInOptions) {
    const url = new URL(window.location.href);

    if (hasHostInOptions) {
      rawOptions.delete('host');
      if (host) url.searchParams.set('host', host);
    }

    if (hasPortInOptions) {
      rawOptions.delete('port');
      if (port !== null) url.searchParams.set('port', String(port));
    }

    const remainingOptions = rawOptions.toString();
    if (remainingOptions)
      url.searchParams.set('options', btoa(remainingOptions));
    else
      url.searchParams.delete('options');

    window.history.replaceState({}, '', url)
  }
}

const options = Object.fromEntries(
  Object.entries(playerSchema)
    .filter(([key]) => key !== 'host' && key !== 'port')
    .map(([key, option]) => {
      const rawValue = rawOptions.get(key);

      if (rawValue === null) return [key, option.default];

      let value;
      switch (option.type) {
        case 'boolean':
          value = rawValue === 'true' || rawValue === '1';
          break;
        case 'number': {
          const parsedNumber = Number(rawValue);
          value = isNaN(parsedNumber) ? option.default : parsedNumber;
          break;
        }
        case 'select':
        case 'text':
        default:
          value = rawValue;
          break;
      }

      return [key, value];
    })
);

export default function Plugin() {
  const theme = options?.css;
  const selectedFont = options?.fontName?.trim() || defaultFont;

  useEffect(() => {
    if (!selectedFont || !isGoogleFont(selectedFont))
      return;

    const formattedFont = selectedFont.replace(/\s+/g, '+');
    const fontUrl = `https://fonts.googleapis.com/css2?family=${formattedFont}:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap`;

    let link = document.querySelector(`link[href="${fontUrl}"]`);

    if (!link) {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = fontUrl;
      // link.dataset.googleFont = selectedFont;
      document.head.appendChild(link);
    }

    return () => {
      if (link && link.parentNode)
        link.parentNode.removeChild(link);
    }
  }, [selectedFont]);

  useEffect(() => {
    if (!theme) return;

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.href = decodeURIComponent(theme);
    link.crossOrigin = 'anonymous';

    document.head.appendChild(link);

    return () => {
      if (link.parentNode)
        link.parentNode.removeChild(link);
    }
  }, [theme]);

  return (
    <div className={style?.music_player_page}>
      <Player options={options} />
    </div>
  )
}
