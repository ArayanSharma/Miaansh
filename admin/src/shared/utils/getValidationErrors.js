export const getValidationErrors = (error) => {
  const errors = error?.response?.data?.errors;

  if (!Array.isArray(errors)) {
    return [];
  }

  return errors
    .filter(
      (item) =>
        item &&
        typeof item.field === "string" &&
        typeof item.message === "string"
    )
    .map((item) => ({
      field: item.field || "root.server",
      message: item.message,
    }));
};

export const applyValidationErrors = (error, setError) => {
  const errors = getValidationErrors(error);

  errors.forEach(({ field, message }) => {
    setError(field, {
      type: "server",
      message,
    });
  });

  return errors.length > 0;
};
