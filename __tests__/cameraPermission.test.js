const {
  getCameraPermissionAction,
  shouldRequestCameraPermission,
} = require('../src/components/cameraPermission');

describe('parcours de permission caméra du scanner', () => {
  it('demande la permission quand son état est inconnu ou redemandable', () => {
    expect(shouldRequestCameraPermission(null)).toBe(true);
    expect(shouldRequestCameraPermission({ granted: false, canAskAgain: true })).toBe(true);
    expect(getCameraPermissionAction({ granted: false, canAskAgain: true })).toBe('request');
  });

  it('ne redemande pas après un refus définitif et oriente vers les réglages', () => {
    const deniedPermanently = { granted: false, canAskAgain: false };
    expect(shouldRequestCameraPermission(deniedPermanently)).toBe(false);
    expect(getCameraPermissionAction(deniedPermanently)).toBe('settings');
  });

  it('ne déclenche pas de demande si la permission est accordée', () => {
    const granted = { granted: true, canAskAgain: true };
    expect(shouldRequestCameraPermission(granted)).toBe(false);
    expect(getCameraPermissionAction(granted)).toBe('granted');
  });
});
