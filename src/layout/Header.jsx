import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { menu } from '../data';
import { defaultTheme } from '../data/themeOptions';
import { getSite } from '../services/dataService';
import { useTheme } from '../context/ThemeContext';
import SocialLinks from '../components/common/SocialLinks';

function isActive(pathname, to) {
  if (to === '/') return pathname === '/';
  return pathname === to || pathname.startsWith(`${to}/`);
}

export default function Header() {
  const site = getSite();
  const { pathname } = useLocation();
  const { dark, toggleDark, settings } = useTheme();
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState(null);

  // tutup menu mobile saat pindah halaman
  useEffect(() => {
    setOpen(false);
    setOpenSub(null);
  }, [pathname]);

  // bila warna utama diubah, logo gambar diganti logo teks (seperti panel demo asli)
  const customColor = settings.color1.toLowerCase() !== defaultTheme.color1;

  return (
    <header id="header" className="flexcon column container">
      <div className="top-header flexcon gap-10 align-center justify-between">
        <button type="button" className={`toggle-menu bttn${open ? ' swap' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <i className={open ? 'fas fa-times' : 'fas fa-bars'} />
        </button>

        <div className="top-logo flexcon column nm">
          {customColor ? (
            <>
              <Link className="logo-text" to="/">
                <b>{site.name}</b>
              </Link>
              <p className="logo-text elipsis clamp2">{site.tagline}</p>
            </>
          ) : (
            <Link className="logo-img" to="/">
              <img className="logo-web" src={dark ? '/img/logo-white.webp' : '/img/logo.webp'} alt={`${site.name} logo`} width="390" height="70" />
            </Link>
          )}
        </div>

        <div className="top-right flexcon gap-15 align-center">
          <div className="top-contact flexcon col-gap-15 justify-end wrap">
            {site.contact.map((c) => (
              <div className="_item flexcon align-center gap-5" key={c.label}>
                <i className={c.icon} style={c.icon.includes('whatsapp') ? { fontSize: 18 } : undefined} />
                <a className="flexcon column nm _content" href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  <span className="small">{c.label}</span>
                  <b className="medium">{c.value}</b>
                </a>
              </div>
            ))}
          </div>

          <SocialLinks />

          <div className="dark-mode">
            <div className="light-dark" role="button" tabIndex={0} aria-label="Ganti mode terang/gelap" onClick={toggleDark} onKeyDown={(e) => e.key === 'Enter' && toggleDark()}>
              <i className={dark ? 'fas fa-moon' : 'fas fa-sun'} />
            </div>
          </div>
        </div>
      </div>

      <nav className={`top-menu${open ? ' _open' : ''}`}>
        <ul>
          {menu.map((item, idx) => {
            const childActive = item.children && item.children.some((c) => isActive(pathname, c.to));
            const active = item.children ? childActive : isActive(pathname, item.to);
            const subOpen = openSub === idx;
            return (
              <li key={item.label} className={`${active ? (item.children ? 'current-menu-ancestor' : 'current_page_item') : ''}${subOpen ? ' _active' : ''}`.trim()}>
                <Link to={item.to} title={item.label}>
                  {item.icon ? <i className={item.icon} /> : null}
                  {item.label}
                </Link>
                {item.children ? (
                  <>
                    <ul className="sub-menu">
                      {item.children.map((c) => (
                        <li key={c.to}>
                          <Link to={c.to} title={c.label}>
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <button type="button" className="submenu-toggle" aria-label={`Buka submenu ${item.label}`} aria-expanded={subOpen} onClick={() => setOpenSub(subOpen ? null : idx)}>
                      <i className={subOpen ? 'fas fa-chevron-up' : 'fas fa-chevron-down'} />
                    </button>
                  </>
                ) : null}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
