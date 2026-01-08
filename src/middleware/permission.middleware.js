
export const checkPermission = (requiredPermission) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const hasPermission = req.user.roles?.some(roleAssignment => {
      const role = roleAssignment.roleId;
      return role?.permissions?.some(perm => perm.permissionKey === requiredPermission);
    });

    const hasDirectPermission = req.user.directPermissions?.some(
      perm => perm.permissionKey === requiredPermission
    );

    if (hasPermission || hasDirectPermission) {
      return next();
    }

    return res.status(403).json({
      message: `Access Denied: Missing required permission ${requiredPermission}`
    });
  };
};
