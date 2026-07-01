import { Link } from 'react-router-dom'
import { Twitter, Github, Linkedin, Instagram, Mail, MapPin, Phone, ArrowRight } from 'lucide-react'
import Logo from '../ui/Logo'

const footerLinks = {
  Marketplace: [
    { name: 'Investor Zone', href: '/category/sap' },
    { name: 'App Zone', href: '/category/gaming-app' },
    { name: 'Hot Deals', href: '/category/sale' },
    { name: 'Courses', href: '/category/java-course' },
    { name: 'Bakthi Services', href: '/category/yatra' },
  ],
  Company: [
    { name: 'About Us', href: '/about' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press Kit', href: '/press' },
    { name: 'Bite Thanks', href: '/category/sivapatham' },
    { name: 'Contact', href: '/contact' },
  ],
  Support: [
    { name: 'Help Center', href: '/help' },
    { name: 'Documentation', href: '/docs' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Refund Policy', href: '/refund' },
  ],
  Sellers: [
    { name: 'Become a Seller', href: '/seller/signup' },
    { name: 'Seller Dashboard', href: '/seller/dashboard' },
    { name: 'Seller Guidelines', href: '/seller/guidelines' },
    { name: 'Commission', href: '/seller/pricing' },
    { name: 'Resources', href: '/seller/resources' },
  ],
}

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-bg-border bg-bg-surface/40 backdrop-blur-md overflow-hidden">
      {/* Decorative top line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.4) 30%, rgba(255, 214, 10, 0.4) 50%, rgba(176, 38, 255, 0.4) 70%, transparent)',
        }}
      />

      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        {/* Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-16 border-b border-bg-border">
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-neon mb-3">
              // Newsletter
            </div>
            <h3 className="font-display font-bold text-3xl md:text-4xl text-gradient-mango leading-tight">
              Stay sharp.
              <br />
              Stay updated.
            </h3>
            <p className="text-ink-muted mt-3 max-w-md">
              Get weekly drops of new templates, exclusive deals, and developer resources straight to your inbox.
            </p>
          </div>

          <div className="flex items-end">
            <div className="w-full">
              <div
                className="flex items-center gap-2 p-2 rounded-xl"
                style={{
                  background: 'rgba(14, 14, 24, 0.85)',
                  border: '1px solid rgba(0, 240, 255, 0.3)',
                  boxShadow: '0 0 24px rgba(0, 240, 255, 0.15)',
                }}
              >
                <Mail size={18} className="text-cyan-neon ml-3" />
                <input
                  type="email"
                  placeholder="machi@mangobite.in"
                  className="flex-1 bg-transparent text-ink placeholder:text-ink-dim outline-none py-2 px-2"
                />
                <button
                  className="px-5 py-2.5 rounded-lg font-display font-bold text-bg-base text-sm whitespace-nowrap transition-all duration-200 inline-flex items-center gap-2"
                  style={{
                    background: 'linear-gradient(135deg, #FFD60A, #F2B807)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 24px rgba(255, 214, 10, 0.5)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  Subscribe
                  <ArrowRight size={14} strokeWidth={2.5} />
                </button>
              </div>
              <p className="text-[11px] text-ink-dim mt-2 font-mono">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 py-16">
          {/* Brand */}
          <div className="col-span-2">
            <Logo size="lg" />
            <p className="text-sm text-ink-muted mt-5 leading-relaxed max-w-xs">
              Premium digital assets marketplace. Build faster with code scripts, templates, and software solutions trusted by 10,000+ developers.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[
                { Icon: Twitter, label: 'Twitter', color: '#00F0FF' },
                { Icon: Github, label: 'Github', color: '#FFD60A' },
                { Icon: Linkedin, label: 'Linkedin', color: '#00F0FF' },
                { Icon: Instagram, label: 'Instagram', color: '#B026FF' },
              ].map(({ Icon, label, color }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center border border-bg-border transition-all duration-200"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = color
                    e.currentTarget.style.boxShadow = `0 0 16px ${color}40`
                    e.currentTarget.querySelector('svg').style.color = color
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = ''
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.querySelector('svg').style.color = ''
                  }}
                >
                  <Icon size={15} strokeWidth={2} className="text-ink-muted transition-colors duration-200" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-bold text-sm text-ink mb-4 uppercase tracking-wider">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-sm text-ink-muted hover:text-cyan-neon transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-t border-bg-border">
          <div className="flex items-center gap-3 text-sm">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-cyan-neon/10 border border-cyan-neon/30 flex-shrink-0">
              <MapPin size={16} className="text-cyan-neon" strokeWidth={2} />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim">Location</div>
              <div className="text-ink leading-snug">RMZ Millenia Business Park II,<br/>10th Floor, Perungudi, Chennai 600096</div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-mango/10 border border-mango/30 flex-shrink-0">
              <Mail size={16} className="text-mango" strokeWidth={2} />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim">Email</div>
              <div className="text-ink">hr@mangobite.com</div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-purple-neon/10 border border-purple-neon/30 flex-shrink-0">
              <Phone size={16} className="text-purple-neon" strokeWidth={2} />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim">Support</div>
              <div className="text-ink">+91 98765 43210</div>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-bg-border">
          <div className="flex items-center gap-4 text-[11px] font-mono uppercase tracking-widest text-ink-dim">
            <span>© 2026 MangoBite</span>
            <span className="text-cyan-neon">●</span>
            <span>Taare Zameen Par</span>
          </div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-dim">
            Crafted in Chennai, India 🥭
          </div>
        </div>
      </div>
    </footer>
  )
}
