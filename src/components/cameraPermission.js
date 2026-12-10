export function shouldRequestCameraPermission(permission) {
  return !permission?.granted && permission?.canAskAgain !== false;
}

export function getCameraPermissionAction(permission) {
  if (permission?.granted) return 'granted';
  return permission?.canAskAgain === false ? 'settings' : 'request';
}
