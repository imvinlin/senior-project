export async function downloadArchive(url: string, body?: string) {
  const response = await fetch(url, body === undefined ? undefined : {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => null) as { detail?: unknown } | null;
    throw new Error(typeof payload?.detail === "string" ? payload.detail : "Could not download raw data.");
  }
  const blob = await response.blob();
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "cancerlike-raw-data.zip";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
