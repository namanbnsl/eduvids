export function YoutubeUploadFailure({ error }: { error?: string }) {
  // Only translate known workflow failures; never render raw provider errors.
  let detail: string | undefined;
  switch (error) {
    case "Could not schedule YouTube upload":
      detail = "The upload could not be scheduled.";
      break;
    case "YouTube upload could not be confirmed. Check the channel before retrying.":
      detail = "The upload could not be confirmed.";
      break;
  }

  return (
    <p
      className="mt-2 text-sm text-muted-foreground"
      role="status"
      title={detail}
    >
      Couldn&apos;t post this to YouTube. You can still download or share the
      video above.
    </p>
  );
}
