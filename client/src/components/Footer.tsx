export default function Footer() {
  return (
    <footer className="py-8 px-6 md:px-8 border-t border-border">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm text-muted-foreground" data-testid="text-copyright">
          © {new Date().getFullYear()} Harry. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
