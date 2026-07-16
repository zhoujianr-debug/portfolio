import { Mail, Github, Linkedin, Twitter, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white text-lg">✨</span>
              </div>
              <span className="text-xl font-bold text-text-primary">Portfolio</span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed max-w-sm">
              产品经理，专注出海业务，擅长从0到1打造产品。热爱数据分析和用户研究，致力于创造有价值的产品体验。
            </p>
          </div>

          <div>
            <h4 className="text-text-primary font-semibold mb-4">快速链接</h4>
            <ul className="space-y-3">
              {[
                { label: "项目", href: "/project" },
                { label: "竞品分析", href: "/competitive" },
                { label: "个人思考", href: "/thoughts" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-text-secondary hover:text-primary text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-text-primary font-semibold mb-4">联系方式</h4>
            <div className="flex gap-3">
              {[
                { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
                { icon: Github, href: "#", label: "GitHub" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Twitter, href: "#", label: "Twitter" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-surface-light flex items-center justify-center text-text-secondary hover:text-primary hover:bg-surface-lighter transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm flex items-center gap-2">
            © {currentYear} Portfolio. Made with 
            <Heart className="w-4 h-4 text-secondary fill-secondary" />
          </p>
          <div className="flex items-center gap-4 text-xs text-text-muted">
            <span>React + TypeScript</span>
            <span>·</span>
            <span>Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}