// app/jeu/page.jsx
export default function Jeu() {
  return (
    <iframe
      src="/game/test.html"
      style={{ width: "100%", height: "100vh", border: "none" }}
      allow="fullscreen; autoplay"
    />
  );
}