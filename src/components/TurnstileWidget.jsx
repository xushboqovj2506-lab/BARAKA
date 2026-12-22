import { useEffect, useRef } from 'react';

const TURNSTILE_SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

export default function TurnstileWidget({ siteKey, onToken }) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);

  useEffect(() => {
    if (!siteKey || !containerRef.current) return undefined;

    let disposed = false;
    const renderWidget = () => {
      if (disposed || !window.turnstile || !containerRef.current) return;
      if (widgetIdRef.current !== null) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }

      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme: 'dark',
        size: 'flexible',
        callback: token => onToken(token),
        'expired-callback': () => onToken(''),
        'error-callback': () => onToken('')
      });
    };

    let script = document.querySelector('script[data-baraka-turnstile]');
    const handleError = () => {
      if (!disposed) onToken('');
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      if (!script) {
        script = document.createElement('script');
        script.src = TURNSTILE_SCRIPT_URL;
        script.async = true;
        script.defer = true;
        script.dataset.barakaTurnstile = 'true';
      }
      script.addEventListener('load', renderWidget);
      script.addEventListener('error', handleError);
      if (!script.isConnected) document.head.appendChild(script);
    }

    return () => {
      disposed = true;
      script?.removeEventListener('load', renderWidget);
      script?.removeEventListener('error', handleError);
      if (widgetIdRef.current !== null && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, onToken]);

  return <div ref={containerRef} className="turnstile-widget" aria-label="Xavfsizlik tekshiruvi" />;
}
