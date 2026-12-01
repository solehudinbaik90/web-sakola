import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { fonts, swatches } from '../../data/themeOptions';
import Lightbox from './Lightbox';

/** Panel pengaturan tema (setara panel demo Zekolla): warna, sudut, font, mode gelap. */
export default function ThemePanel() {
  const { settings, update, panelOpen, togglePanel, resetTheme, dark, toggleDark } = useTheme();
  const [shot, setShot] = useState(false);

  return (
    <>
      <div className="demo" style={{ right: panelOpen ? 0 : undefined }}>
        <div className="opendemo" role="button" tabIndex={0} aria-label="Pengaturan tema" onClick={togglePanel} onKeyDown={(e) => e.key === 'Enter' && togglePanel()}>
          <i className={panelOpen ? 'fas fa-times' : 'fas fa-cog spin'} />
        </div>
        <h3>Pengaturan Tema</h3>
        <p className="medium" style={{ marginBottom: 10 }}>
          Coba ubah warna, gaya sudut, dan font. Pengaturan tersimpan di browser Anda.
        </p>

        <div className="_field">
          <b>Skema Warna</b>
          <div className="theme-swatches">
            {swatches.map((c) => (
              <button key={c} type="button" className="swatch" title={c} aria-label={`Warna utama ${c}`} style={{ background: c }} onClick={() => update({ color1: c.toLowerCase() })} />
            ))}
          </div>
          <div className="theme-colors">
            <label>
              <span className="small">Utama</span>
              <input type="color" value={settings.color1} onChange={(e) => update({ color1: e.target.value })} />
            </label>
            <label>
              <span className="small">Aksen</span>
              <input type="color" value={settings.color2} onChange={(e) => update({ color2: e.target.value })} />
            </label>
          </div>
        </div>

        <div className="_field">
          <b>Gaya Sudut</b>
          <select value={settings.corner} onChange={(e) => update({ corner: e.target.value })}>
            <option value="flat">Flat</option>
            <option value="round">Round</option>
          </select>
        </div>

        <div className="_field">
          <b>Font Family</b>
          <select value={settings.font} onChange={(e) => update({ font: e.target.value })}>
            {fonts.map((f) => (
              <option key={f.label} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </div>

        <div className="_field">
          <b>Mode Tampilan</b>
          <button type="button" className="bttn" onClick={toggleDark}>
            <i className={dark ? 'fas fa-sun' : 'fas fa-moon'} /> {dark ? 'Mode Terang' : 'Mode Gelap'}
          </button>
        </div>

        <a
          href="#opsi-tema"
          className="pop"
          onClick={(e) => {
            e.preventDefault();
            setShot(true);
          }}
        >
          <img width="200" height="118" src="/img/demo/zekolla-theme-options-small.webp" alt="Contoh opsi tema" />
        </a>
        <button type="button" className="small theme-reset" onClick={resetTheme}>
          Kembalikan ke bawaan
        </button>
      </div>

      <Lightbox open={shot} onClose={() => setShot(false)}>
        <img style={{ display: 'block' }} width="1050" height="590" src="/img/demo/zekolla-theme-options.webp" alt="Contoh opsi tema" />
      </Lightbox>
    </>
  );
}
