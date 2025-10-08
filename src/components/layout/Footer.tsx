import Link from 'next/link';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com',
      icon: FiGithub,
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com',
      icon: FiLinkedin,
    },
    {
      name: 'Email',
      href: 'mailto:your.email@example.com',
      icon: FiMail,
    },
  ];

  return (
    <footer className="bg-gray-50 dark:bg-slate-800 border-t border-gray-200 dark:border-gray-700">
      <div className="container-padding section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-4">
              Portfolio
            </div>
            <p className="body-base text-foreground-muted max-w-sm">
              Full-Stack Developer passionate about creating innovative solutions
              and beautiful user experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-1">
            <h3 className="heading-sm text-foreground mb-4">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/" className="body-base text-foreground-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Home
              </Link>
              <Link href="/projects" className="body-base text-foreground-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Projects
              </Link>
              <Link href="/about" className="body-base text-foreground-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                About
              </Link>
              <Link href="/contact" className="body-base text-foreground-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-1">
            <h3 className="heading-sm text-foreground mb-4">Get In Touch</h3>
            <p className="body-base text-foreground-muted mb-4">
              Open to new opportunities and interesting projects.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white dark:bg-slate-700 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-foreground-muted hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-200 hover:scale-110"
                    aria-label={social.name}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex justify-center">
            <p className="body-sm text-foreground-muted">
              © {currentYear} Portfolio. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
