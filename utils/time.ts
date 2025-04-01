import dayjs from 'dayjs';

export function formatReadableTimeAgo({ time }: { time: number }) {
  if (!time) {
    return '';
  }
  const start = dayjs(time);
  const end = dayjs();
  const diffHours = end.diff(start, 'h');
  if (diffHours > 24) {
    return start.format('YYYY/MM/DD HH:MM');
  }
  if (diffHours >= 1) {
    return `${diffHours}h ago`;
  }
  const diffMinute = end.diff(start, 'm');
  if (diffMinute >= 1) {
    return `${diffMinute}min ago`;
  }
  return `${end.diff(start, 's')}s`;
}

export function formatDate(timestamp: number | null) {
  if (!timestamp) {
    return '-';
  }
  // Convert seconds to milliseconds by multiplying by 1000
  const milliseconds = timestamp * 1000;
  return dayjs(milliseconds).format('MM/DD/YYYY');
}

export function calculateCountdown(
  currentTimestamp: number,
  endTimestamp: number,
) {
  const diffInSeconds = Math.max(0, endTimestamp - currentTimestamp);

  const days = Math.floor(diffInSeconds / (24 * 60 * 60));
  const hours = Math.floor((diffInSeconds % (24 * 60 * 60)) / (60 * 60));
  const minutes = Math.floor((diffInSeconds % (60 * 60)) / 60);

  return {
    days,
    hours,
    minutes,
    // 可选：格式化的字符串
    formatted: `${days}d : ${hours.toString().padStart(2, '0')}h : ${minutes.toString().padStart(2, '0')}m`,
  };
}
