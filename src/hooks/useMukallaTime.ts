import { useEffect, useState } from 'react';

interface MukallaClockState {
  time: string;
  todayCode: string;
}

function readMukallaClock(includeSeconds: boolean): MukallaClockState {
  try {
    const now = new Date();
    const time = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Aden',
      hour: '2-digit',
      minute: '2-digit',
      ...(includeSeconds ? { second: '2-digit' as const } : {}),
      hour12: false,
    }).format(now);

    const dateParts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Aden',
      day: '2-digit',
      month: 'short',
      year: '2-digit',
    })
      .formatToParts(now)
      .reduce<Record<string, string>>((acc, p) => {
        acc[p.type] = p.value;
        return acc;
      }, {});

    const todayCode = `${dateParts.day ?? '27'}${(dateParts.month ?? 'DEC').toUpperCase()}${dateParts.year ?? '26'}`;
    return { time, todayCode };
  } catch {
    return { time: 'UTC+3', todayCode: 'TODAY' };
  }
}

/**
 * Shared live clock hook for Al-Mukalla (Asia/Aden, UTC+3).
 */
export function useMukallaTime({
  enabled = true,
  includeSeconds = false,
}: {
  enabled?: boolean;
  includeSeconds?: boolean;
} = {}): MukallaClockState {
  const [state, setState] = useState<MukallaClockState>(() => ({
    time: includeSeconds ? '--:--:--' : '--:--',
    todayCode: '27DEC26',
  }));

  useEffect(() => {
    if (!enabled) return;

    const update = () => setState(readMukallaClock(includeSeconds));
    update();
    const intervalMs = includeSeconds ? 1000 : 30000;
    const timer = window.setInterval(update, intervalMs);
    return () => window.clearInterval(timer);
  }, [enabled, includeSeconds]);

  return state;
}
