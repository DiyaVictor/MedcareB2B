export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) return false;
  if (Notification.permission === 'granted') return true;
  if (Notification.permission === 'denied') return false;
  const permission = await Notification.requestPermission();
  return permission === 'granted';
}

export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!('serviceWorker' in navigator)) return null;
  try {
    const reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' });
    return reg;
  } catch {
    return null;
  }
}

export function sendNotification(title: string, options?: NotificationOptions) {
  if (Notification.permission !== 'granted') return;
  navigator.serviceWorker.ready.then((reg) => {
    reg.showNotification(title, {
      icon: '/favicon.svg',
      badge: '/favicon.svg',
      ...options,
    });
  });
}

export function schedulePatientAlertNotification(patientName: string, message: string) {
  sendNotification(`Patient Alert: ${patientName}`, {
    body: message,
    tag: `patient-alert-${Date.now()}`,
    requireInteraction: false,
  });
}
