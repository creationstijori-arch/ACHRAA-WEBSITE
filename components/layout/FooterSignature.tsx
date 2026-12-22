export function FooterSignature() {
  return (
    <div className="footer-signature relative isolate overflow-hidden" aria-hidden>
      <div className="footer-signature__glow pointer-events-none absolute inset-0 -z-10" />

      <div className="footer-signature__ornament">
        <span className="footer-signature__line footer-signature__line--left" />
        <span className="footer-signature__dot" />
        <span className="footer-signature__diamond" />
        <span className="footer-signature__dot" />
        <span className="footer-signature__line footer-signature__line--right" />
      </div>

      <div className="flex justify-center">
        <p className="footer-signature__word font-display">
          <span className="footer-signature__metal">ACHRAA</span>
        </p>
      </div>
    </div>
  );
}
