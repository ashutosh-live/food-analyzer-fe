export function checkPermission(
  permissionRoles: number[],
  authRoles: number[]
) {
  return (
    permissionRoles &&
    authRoles &&
    permissionRoles.some((v) => authRoles.includes(v))
  );
}
