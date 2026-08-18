export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-top">
          <p className="display display-sm footer-word">For Fun FC</p>
          <p className="footer-line">A safe, welcoming community for disabled people.</p>
        </div>

        <div className="footer-bottom">
          <ul className="footer-contact">
            <li>
              <span className="mono footer-key">Email</span>
              <a href="mailto:itsmesupermanontheddm@gmail.com">itsmesupermanontheddm@gmail.com</a>
            </li>
            <li>
              <span className="mono footer-key">Phone</span>
              <a href="tel:9843024627">984-302-4627</a>
            </li>
          </ul>
          {/* TODO: replace with the organisation's real copyright / registration details */}
          <p className="footer-legal mono">
            © {new Date().getFullYear()} For Fun FC. Placeholder copyright line.
          </p>
        </div>
      </div>
    </footer>
  );
}
