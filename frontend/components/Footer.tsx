export default function Footer({ name }: { name: string }) {
  return (
    <footer className="border-t border-white/5 px-4 py-8 text-center text-xs text-muted">
      © {new Date().getFullYear()} {name}. Built with Next.js, Node.js &amp; MongoDB.
    </footer>
  );
}
