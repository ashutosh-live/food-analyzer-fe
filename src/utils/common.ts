export function checkPermission(
  permissionRoles: string[],
  authRoles: string[] | undefined
) {
  return (
    permissionRoles &&
    authRoles &&
    permissionRoles.some((v) => authRoles.includes(v))
  );
}
