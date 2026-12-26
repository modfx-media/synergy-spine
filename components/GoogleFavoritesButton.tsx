type GoogleFavoritesTheme = "light" | "dark";
type GoogleFavoritesLabel = "default" | "source" | "creator";

type GoogleFavoritesButtonProps = {
  theme?: GoogleFavoritesTheme;
  label?: GoogleFavoritesLabel;
  className?: string;
};

export default function GoogleFavoritesButton({
  theme = "light",
  label = "source",
  className = "",
}: GoogleFavoritesButtonProps) {
  return (
    <div
      {...{ "google-favorites-btn": "" }}
      data-theme={theme}
      data-label={label}
      className={className}
    />
  );
}