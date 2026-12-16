/**
 * iOS asks for permission before it shares phone tilt. The request must come
 * straight from a tap, so call this first in the click handler that turns the
 * particles on. Returns true when tilt is available, and false when it is not
 * (the particles then follow the pointer or a finger instead).
 */
export async function requestTiltAccess(): Promise<boolean> {
  const DeviceOrientation = (globalThis as { DeviceOrientationEvent?: unknown }).DeviceOrientationEvent as
    | { requestPermission?: () => Promise<'granted' | 'denied'> }
    | undefined;
  if (!DeviceOrientation) return false;
  if (typeof DeviceOrientation.requestPermission !== 'function') return true;
  try {
    return (await DeviceOrientation.requestPermission()) === 'granted';
  } catch {
    return false;
  }
}
