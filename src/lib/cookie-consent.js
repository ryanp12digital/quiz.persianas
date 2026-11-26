// Aviso de cookies (padrão da agência): medição ligada desde a primeira visita;
// "Recusar" guarda a recusa, apaga os cookies de medição e recarrega a página.
export const CONSENT_KEY = 'quiz-cookie-consent';

const TRACKING_COOKIE = /^(_ga|_gid|_gat|_gcl|_gac|_fbp$|_fbc$)/;

export function readConsent() {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === 'accepted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(value) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
    return window.localStorage.getItem(CONSENT_KEY) === value;
  } catch {
    return false;
  }
}

// Apaga os cookies de medição no host e em cada domínio pai.
export function clearTrackingCookies() {
  const names = document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((n) => TRACKING_COOKIE.test(n));
  const parts = window.location.hostname.split('.');
  const domains = [undefined];
  for (let i = 0; i < parts.length - 1; i += 1) {
    domains.push(parts.slice(i).join('.'));
  }
  names.forEach((name) => {
    domains.forEach((domain) => {
      const d = domain ? `; domain=${domain}` : '';
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
    });
  });
}

// Recusar: grava, apaga cookies e recarrega só se a recusa foi gravada de fato
// e as tags já estavam carregadas (não dá para descarregar um container).
export function denyConsent() {
  const persisted = writeConsent('denied');
  clearTrackingCookies();
  if (persisted && window.__quizTagsOn) window.location.reload();
  return persisted;
}

export function acceptConsent() {
  return writeConsent('accepted');
}
