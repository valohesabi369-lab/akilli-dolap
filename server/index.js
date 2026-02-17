import express from 'express';
import cors from 'cors';
import {
  getUrunler,
  getUrunById,
  setUrunler,
  addUrun,
  updateUrun,
  deleteUrun,
  getKategoriler,
  getPuan,
  setPuan,
  getAlisverisListesi,
} from './store.js';
import { kullanimPuaniHesapla, todayISO } from './puanHesapla.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// --- Ürünler ---
app.get('/api/urunler', (req, res) => {
  res.json(getUrunler());
});

app.get('/api/urunler/:id', (req, res) => {
  const urun = getUrunById(req.params.id);
  if (!urun) return res.status(404).json({ hata: 'Ürün bulunamadı' });
  res.json(urun);
});

app.post('/api/urunler', (req, res) => {
  const urun = addUrun(req.body);
  res.status(201).json(urun);
});

app.put('/api/urunler/:id', (req, res) => {
  const urun = updateUrun(req.params.id, req.body);
  if (!urun) return res.status(404).json({ hata: 'Ürün bulunamadı' });
  res.json(urun);
});

app.delete('/api/urunler/:id', (req, res) => {
  const silindi = deleteUrun(req.params.id);
  if (!silindi) return res.status(404).json({ hata: 'Ürün bulunamadı' });
  res.status(204).send();
});

// Stok artır/azalt
app.patch('/api/urunler/:id/stok', (req, res) => {
  const { artir, azalt } = req.body;
  const urun = getUrunById(req.params.id);
  if (!urun) return res.status(404).json({ hata: 'Ürün bulunamadı' });

  if (artir != null) {
    const m = Math.max(0, Math.floor(Number(artir)));
    updateUrun(req.params.id, { miktar: urun.miktar + m });
  }
  if (azalt != null) {
    const m = Math.max(0, Math.floor(Number(azalt)));
    const yeniMiktar = Math.max(0, urun.miktar - m);
    const puan = kullanimPuaniHesapla(urun.sonKullanmaTarihi);
    setPuan(getPuan() + puan);
    updateUrun(req.params.id, {
      miktar: yeniMiktar,
      sonKullanımTarihi: todayISO(),
    });
  }

  const guncel = getUrunById(req.params.id);
  res.json(guncel);
});

// --- Alışveriş listesi (miktar <= minimumStok) ---
app.get('/api/alisveris-listesi', (req, res) => {
  res.json(getAlisverisListesi());
});

// --- Kategoriler ---
app.get('/api/kategoriler', (req, res) => {
  res.json(getKategoriler());
});

// --- Puan ---
app.get('/api/puan', (req, res) => {
  res.json({ puan: getPuan() });
});

app.put('/api/puan', (req, res) => {
  const puan = setPuan(req.body.puan);
  res.json({ puan });
});

app.listen(PORT, () => {
  console.log(`Akıllı Dolap API http://localhost:${PORT}`);
});
