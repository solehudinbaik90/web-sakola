import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getPpdb } from '../services/dataService';
import { submitPpdb, validateFile } from '../services/ppdbService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import useMultiStepForm from '../hooks/useMultiStepForm';

function Field({ f }) {
  const id = f.name;
  const onFile = (e) => {
    const err = validateFile(e.target.files[0]);
    if (err) {
      alert(err);
      e.target.value = '';
    }
  };

  let control;
  if (f.kind === 'select') {
    control = (
      <select id={id} name={f.name} required={f.required} defaultValue="">
        {f.options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    );
  } else if (f.kind === 'textarea') {
    control = <textarea id={id} name={f.name} rows={f.rows} placeholder={f.placeholder} required={f.required} />;
  } else if (f.type === 'file') {
    control = <input type="file" id={id} name={f.name} accept={f.accept} required={f.required} onChange={onFile} />;
  } else {
    control = <input type={f.type || 'text'} id={id} name={f.name} placeholder={f.placeholder} required={f.required} />;
  }

  return (
    <div className="ppdb-row">
      <label className="ppdb-label" htmlFor={id}>
        {f.label} {f.required && <span>*</span>}
      </label>
      <div className="ppdb-field">
        {control}
        {f.help && <small className="ppdb-help">{f.help}</small>}
      </div>
    </div>
  );
}

/** Formulir pendaftaran PPDB bertahap (6 langkah). */
export default function Ppdb() {
  const ppdb = getPpdb();
  useDocumentTitle('PPDB');
  const wizard = useMultiStepForm(ppdb.steps.length);
  const [status, setStatus] = useState(null); // null | 'sending' | 'ok' | 'error'
  const [message, setMessage] = useState('');

  const onNext = () => {
    if (wizard.next()) {
      const el = document.getElementById('ppdb-form');
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 20, behavior: 'smooth' });
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!wizard.isLast) return onNext();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await submitPpdb(new FormData(form));
      setStatus('ok');
      setMessage(
        res.mode === 'demo'
          ? 'Pendaftaran berhasil dicatat (mode demo - data tersimpan di browser ini). Atur VITE_PPDB_ENDPOINT agar data dikirim ke server sekolah.'
          : 'Pendaftaran berhasil dikirim. Terima kasih, kami akan menghubungi Anda.'
      );
      form.reset();
      wizard.reset();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setStatus('error');
      setMessage(err.message || 'Pengiriman gagal. Silakan coba lagi.');
    }
  };

  return (
    <main className="container flexcon nm column gap-20" data-aos="fade-up" role="main">
      <div className="crumbs">
        <Link to="/">Beranda</Link> » PPDB
      </div>
      <h1 className="nm-all">{ppdb.title}</h1>
      <div className="wrap-post" dangerouslySetInnerHTML={{ __html: ppdb.intro }} />

      {status === 'ok' && <div className="sukses" role="status">{message}</div>}
      {status === 'error' && <div className="warning" role="alert">{message}</div>}

      <form id="ppdb-form" onSubmit={onSubmit} encType="multipart/form-data">
        <div className="ppdb-progress">
          <div className="ppdb-progress-bar" style={{ width: `${wizard.progress}%` }} />
        </div>

        <div className="ppdb-steps">
          {ppdb.steps.map((step, i) => (
            <div key={step.title} ref={wizard.registerStep(i)} className={`ppdb-step${i === wizard.current ? ' active' : ''} box-content`}>
              <div className="_title">
                <h2>{step.title}</h2>
              </div>
              {step.fields.map((f) => (
                <Field key={f.name} f={f} />
              ))}
            </div>
          ))}
        </div>

        <div className="ppdb-navigation">
          {!wizard.isFirst && (
            <button type="button" className="ppdb-prev" onClick={wizard.prev}>
              Kembali
            </button>
          )}
          {!wizard.isLast && (
            <button type="button" className="ppdb-next" onClick={onNext}>
              Selanjutnya
            </button>
          )}
          {wizard.isLast && (
            <button type="submit" className="ppdb-submit-btn" disabled={status === 'sending'}>
              {status === 'sending' ? 'Mengirim…' : 'Daftar Sekarang'}
            </button>
          )}
        </div>
      </form>
    </main>
  );
}
