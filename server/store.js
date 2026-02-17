import { VARSAYILAN_KATEGORILER } from './data/model.js';

const state = {
  urunler: [],
  kategoriler: [...VARSAYILAN_KATEGORILER],
  puan: 0,
};

function clampMinZero(n) {
  const num = Number(n);
  if (isNaN(num)) return 0;
  return Math.max(0, Math.floor(num));
}

export function getUrunler() {
  return state.urunler;
}

export function setUrunler(urunler) {
  state.urunler = urunler;
  return state.urunler;
}

export function getUrunById(id) {
  return state.urunler.find((u) => u.id === id);
}

export function addUrun(urun) {
  const miktar = clampMinZero(urun.miktar ?? 0);
  const now = new Date().toISOString();
  const yeni = {
    id: urun.id || crypto.randomUUID(),
    ad: urun.ad?.trim() || 'İsimsiz',
    kategori: urun.kategori || 'diger',
    miktar,
    birim: urun.birim || 'adet',
    sonKullanmaTarihi: urun.sonKullanmaTarihi || null,
    minimumStok: urun.minimumStok != null ? clampMinZero(urun.minimumStok) : null,
    not: urun.not?.trim() || '',
    olusturulmaTarihi: now,
    guncellemeTarihi: now,
  };
  state.urunler.push(yeni);
  return yeni;
}

export function updateUrun(id, guncellemeler) {
  const idx = state.urunler.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  const miktar = guncellemeler.miktar !== undefined ? clampMinZero(guncellemeler.miktar) : state.urunler[idx].miktar;
  const minimumStok = guncellemeler.minimumStok !== undefined ? clampMinZero(guncellemeler.minimumStok) : state.urunler[idx].minimumStok;
  state.urunler[idx] = {
    ...state.urunler[idx],
    ...guncellemeler,
    miktar,
    minimumStok,
    guncellemeTarihi: new Date().toISOString(),
  };
  return state.urunler[idx];
}

export function deleteUrun(id) {
  const idx = state.urunler.findIndex((u) => u.id === id);
  if (idx === -1) return false;
  state.urunler.splice(idx, 1);
  return true;
}

export function getKategoriler() {
  return state.kategoriler;
}

export function getPuan() {
  return state.puan;
}

export function setPuan(value) {
  state.puan = Math.floor(Number(value));
  if (!Number.isFinite(state.puan)) state.puan = 0;
  return state.puan;
}

/** miktar <= minimumStok olan ürünler */
export function getAlisverisListesi() {
  return state.urunler.filter((u) => u.minimumStok != null && u.miktar <= u.minimumStok);
}
