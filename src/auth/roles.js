export const ROLE_CLAIM = "https://sivoter.app/roles";

export const ROLES = {
  ADMIN: "admin",
  JURADO: "jurado",
};

export function getUserRoles(user) {
  return user?.[ROLE_CLAIM] || [];
}

export function hasRole(user, role) {
  const roles = getUserRoles(user);
  return roles.includes(role);
}