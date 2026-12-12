export const downloadBlob = (
  blob,
  filename = "download"
) => {
  if (!(blob instanceof Blob)) {
    throw new TypeError("Invalid download data");
  }

  const safeFilename = filename.replace(
    /[\\/:*?"<>|\u0000-\u001F]/g,
    "_"
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = safeFilename;

  document.body.appendChild(link);

  link.click();

  link.remove();

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
};
