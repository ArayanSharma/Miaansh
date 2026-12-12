const AUTH_EXPIRED_EVENT = "auth:expired";

export const emitAuthExpired = () => {
  window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
};

export const subscribeAuthExpired = (callback) => {
  window.addEventListener(AUTH_EXPIRED_EVENT, callback);

  return () => {
    window.removeEventListener(AUTH_EXPIRED_EVENT, callback);
  };
};
