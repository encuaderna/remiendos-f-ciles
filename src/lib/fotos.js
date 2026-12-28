// Reduce la foto antes de guardarla: el navegador tiene unos 5 MB en total.
export function reducirFoto(file, ancho = 1000, calidad = 0.72) {
  return new Promise((resolve) => {
    if (!file?.type.startsWith("image/")) return resolve(null);
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const e = Math.min(1, ancho / img.width);
      const c = document.createElement("canvas");
      c.width = img.width * e; c.height = img.height * e;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", calidad));
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    img.src = url;
  });
}
export const leerLista = (clave) => { try { const v = JSON.parse(localStorage.getItem(clave)); return Array.isArray(v) ? v : []; } catch { return []; } };
export const guardarLista = (clave, v) => { try { localStorage.setItem(clave, JSON.stringify(v)); return true; } catch { return false; } };
