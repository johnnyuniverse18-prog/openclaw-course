export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">

        <div>
          <strong>Deep Claude</strong>

          <p style={{ opacity: 0.6, marginTop: 8 }}>
            Learn Claude. Work differently.
          </p>
        </div>

        <p style={{ opacity: 0.5 }}>
          &copy; {new Date().getFullYear()} Deep Claude
        </p>

      </div>
    </footer>
  );
}
