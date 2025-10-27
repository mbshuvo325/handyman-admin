export type Role = "super admin" | "admin" | "manager";

export const canAccess = (userRole: Role, allowedRoles: Role[]) => {
  return allowedRoles.includes(userRole);
};