import { personal } from '../data/content'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">Made with ♥ by {personal.name} · {year}</p>
        <a href="#hero" className="footer__top">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
