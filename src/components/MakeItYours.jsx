import { useEffect, useRef, useState } from "react";

// slot: [kiri%, atas%, lebar%, tinggi%, rotasi] diukur dari file template asli
const TEMPLATES = [
  { name: "Pura Mangkunegaran", src: "/templates/pura.png", oval: true,
    slots: [[12.67, 8.78, 74.75, 22.1, 0], [8.58, 40.31, 53.58, 21.27, 0], [37.67, 64.47, 53.67, 21.27, 0]] },
  { name: "Kelenteng Tien Kok Sie", src: "/templates/kelenteng.png",
    slots: [[35.5, 33.84, 53.7, 21.32, -6.33], [11.25, 63.59, 53.7, 21.32, 5.37]] },
  { name: "Pasar Gede Hardjonagoro", src: "/templates/pasar-gede.png", oval: true,
    slots: [[8.75, 24.04, 82.33, 29.99, 0], [7.63, 61.96, 19.52, 14.95, -4.31], [55.95, 62.36, 35.43, 14.18, -1.46],
      [32.93, 69.74, 19.51, 14.18, -1.45], [11.04, 82.19, 19.52, 14.95, -4.31], [57, 81.89, 35.43, 14.18, 4.09]] },
  { name: "Kampung Sudiro Prajan", src: "/templates/sudiro.png",
    slots: [[42.17, 10.25, 53.58, 21.27, 0], [8.58, 66.53, 53.58, 21.27, 0]] },
];

// Satuan cqw = persen lebar panel oranye, supaya proporsinya sama dengan prototype.
// Desktop: panel 1086 x 735. HP: panel 581 x 1281.
const CSS = `
.miy { background:#FBFAE6; padding:40px 4.7%; font-family:'Plus Jakarta Sans',sans-serif; }
.miy-box { max-width:1280px; margin:0 auto; container-type:inline-size; }
.miy-panel { position:relative; background:#FF4C01; aspect-ratio:581/1281; }
.miy-panel > * { position:absolute; margin:0; box-sizing:border-box; }
.miy-title { left:6.37cqw; top:6.2cqw; font:400 9.3cqw/1.1 'Young Serif',serif; letter-spacing:-.045em; color:#FFFF01; white-space:nowrap; }
.miy-sub { left:6.37cqw; top:19.4cqw; width:80cqw; font-size:4cqw; line-height:5.85cqw; color:#fff; }
.miy-preview { left:3.96cqw; top:34.9cqw; width:92.1cqw; aspect-ratio:1200/1697; overflow:hidden; }
.miy-actions { left:6.37cqw; top:169.2cqw; width:87.3cqw; height:12.7cqw; display:grid; grid-template-columns:1fr 1fr; gap:.55cqw; background:#000; }
.miy-btn { min-height:44px; border:0; background:#FFFF01; color:#000; font:700 3.9cqw 'Plus Jakarta Sans',sans-serif; cursor:pointer; }
.miy-btn:active { filter:brightness(.9); }
.miy-desc { left:6.37cqw; top:186.2cqw; width:87.3cqw; padding:3.8cqw; background:#006CAA; color:#fff; font-size:3.95cqw; line-height:5.35cqw; }

.miy-layer { position:absolute; inset:0; }
.miy-layer > img { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:1; }
.miy-slot { position:absolute; }
.miy-pick { width:100%; height:100%; padding:0; border:0; background:#fff; cursor:pointer; overflow:hidden; color:#999; font-size:24px; }
.miy-pick img { width:100%; height:100%; object-fit:cover; display:block; }
.miy-del { position:absolute; top:2px; right:2px; z-index:2; width:28px; height:28px; border:2px solid #000; border-radius:50%; background:#fff; color:#000; font:700 16px/1 sans-serif; cursor:pointer; }
.miy-in { animation:miy-in .3s ease-out; }
.miy-out { animation:miy-out .3s ease-out forwards; }
@keyframes miy-in { from { transform:translateX(100%) } }
@keyframes miy-out { to { transform:translateX(-100%) } }

.miy-extra { display:flex; justify-content:center; align-items:center; gap:16px; min-height:44px; font-size:14px; }
.miy-extra button { background:none; border:0; text-decoration:underline; font:inherit; cursor:pointer; min-height:44px; }

@media (min-width:768px) {
  .miy { padding:80px 5.55% 40px; }
  .miy-panel { aspect-ratio:1086/735; }
  .miy-title { left:5.8cqw; top:8.3cqw; font-size:5.3cqw; }
  .miy-sub { left:5.7cqw; top:14.3cqw; width:32cqw; font-size:1.57cqw; line-height:3.1cqw; }
  .miy-preview { left:54.3cqw; top:3.95cqw; width:39.7cqw; }
  .miy-desc { left:5.5cqw; top:25.7cqw; width:38.5cqw; height:17.2cqw; padding:2.2cqw 1.8cqw; background:#0082CD; border:2px solid #000; font-size:1.88cqw; line-height:3.13cqw; }
  .miy-actions { left:5.5cqw; top:54cqw; width:41.2cqw; height:6cqw; grid-template-columns:15.7cqw 15.7cqw; justify-content:space-between; background:none; }
  .miy-btn { border:2px solid #000; font-size:1.55cqw; }
}
@media (prefers-reduced-motion:reduce) { .miy-in { animation:none } .miy-out { display:none } }
`;

export default function MakeItYours() {
  const [view, setView] = useState({ index: 0, prev: null });
  const [photos, setPhotos] = useState({}); // { "template-slot": url }
  const [note, setNote] = useState("");
  const input = useRef(null);
  const target = useRef(null); // slot yang diklik; null = isi slot yang masih kosong
  const urls = useRef(new Set());

  useEffect(() => () => urls.current.forEach(URL.revokeObjectURL), []);

  const keys = TEMPLATES[view.index].slots.map((_, s) => `${view.index}-${s}`);
  const hasPhoto = keys.some((k) => photos[k]);

  function pick(slot) {
    target.current = slot;
    input.current.multiple = slot === null;
    input.current.click();
  }

  function release(url) {
    if (!url) return;
    URL.revokeObjectURL(url);
    urls.current.delete(url);
  }

  function addFiles(e) {
    const files = [...e.target.files].filter((f) => f.type.startsWith("image/"));
    e.target.value = ""; // supaya foto yang sama bisa dipilih lagi
    if (!files.length) return;
    const slots = target.current !== null ? [target.current] : keys.filter((k) => !photos[k]);
    if (!slots.length) {
      setNote("Semua bingkai sudah terisi. Klik foto untuk menggantinya.");
      return;
    }
    const next = { ...photos };
    slots.slice(0, files.length).forEach((key, i) => {
      release(next[key]);
      next[key] = URL.createObjectURL(files[i]);
      urls.current.add(next[key]);
    });
    setPhotos(next);
    setNote("");
  }

  function remove(list) {
    const next = { ...photos };
    list.forEach((k) => {
      release(next[k]);
      delete next[k];
    });
    setPhotos(next);
    setNote("");
  }

  function renderTemplate(t) {
    const data = TEMPLATES[t];
    return (
      <>
        <img src={data.src} alt={`Template ${data.name}`} />
        {data.slots.map(([x, y, w, h, r], s) => {
          const key = `${t}-${s}`;
          const url = photos[key];
          return (
            <div key={key} className="miy-slot"
              style={{ left: `${x - 0.6}%`, top: `${y - 0.4}%`, width: `${w + 1.2}%`, height: `${h + 0.8}%`, transform: `rotate(${r}deg)` }}>
              <button type="button" className="miy-pick" onClick={() => pick(key)}
                aria-label={`${url ? "Ganti" : "Tambah"} foto ${s + 1}`}>
                {url ? <img src={url} alt="" /> : "+"}
              </button>
              {url && (
                <button type="button" className="miy-del" onClick={() => remove([key])} aria-label={`Hapus foto ${s + 1}`}
                  style={data.oval && s === 0 ? { top: "12%", right: "14%" } : undefined}>
                  ×
                </button>
              )}
            </div>
          );
        })}
      </>
    );
  }

  return (
    <section id="template" className="miy">
      <style>{CSS}</style>
      <div className="miy-box">
        <div className="miy-panel">
          <h2 className="miy-title">Make It Yours</h2>
          <p className="miy-sub">Upload your photos to see them in this template’s bold style!!.</p>

          <div className="miy-preview">
            {view.prev !== null && (
              <div key={`old-${view.index}`} inert className="miy-layer miy-out">{renderTemplate(view.prev)}</div>
            )}
            <div key={view.index} className={`miy-layer ${view.prev !== null ? "miy-in" : ""}`}>
              {renderTemplate(view.index)}
            </div>
          </div>

          <div className="miy-actions">
            <button type="button" className="miy-btn" onClick={() => pick(null)}>Upload Foto</button>
            <button type="button" className="miy-btn"
              onClick={() => { setView(({ index }) => ({ index: (index + 1) % TEMPLATES.length, prev: index })); setNote(""); }}>
              Ganti Template
            </button>
          </div>

          <p className="miy-desc">
            Upload your favorite travel photos, choose a template, and decorate your own Plesir-inspired travel collage.
            Make every moment worth keeping!
          </p>
        </div>

        <div className="miy-extra" aria-live="polite">
          {note && <span>{note}</span>}
          {hasPhoto && <button type="button" onClick={() => remove(keys)}>Hapus semua foto</button>}
        </div>
      </div>
      <input ref={input} type="file" accept="image/*" onChange={addFiles} hidden />
    </section>
  );
}
