export const isAdmin = ({ req }: any) => req.user?.role === "administrator";
export const isStaff = ({ req }: any) => ["administrator", "content-manager", "shipping", "support"].includes(req.user?.role);
export const canEditContent = ({ req }: any) => ["administrator", "content-manager"].includes(req.user?.role);
export const canShip = ({ req }: any) => ["administrator", "shipping"].includes(req.user?.role);
export const canSupport = ({ req }: any) => ["administrator", "support"].includes(req.user?.role);
