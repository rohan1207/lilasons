export default function manifest() {
  return {
    name: "Lilasons RR Realty Developers",
    short_name: "Lilasons",
    description:
      "Flats, row houses, N.A. plots and commercial spaces by Lilasons RR Realty Developers in Chhatrapati Sambhaji Nagar (Aurangabad).",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    icons: [
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
