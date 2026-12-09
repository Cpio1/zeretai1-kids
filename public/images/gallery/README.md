# Фотографии галереи

- `photo-NN.webp` — полноразмерные фото для просмотрщика (WebP, ширина до 1600 px).
- `thumbs/photo-NN.webp` — уменьшенные копии (ширина 640 px) для сетки и ленты миниатюр.

Список и подписи на казахском и русском — в `src/config/gallery.ts`.
В сетке фото показываются в пропорции 4:3 (точку кадрирования задаёт `position`),
в просмотрщике — целиком.

Конвертация нового фото (метаданные, включая геолокацию, удаляются):

```bash
cwebp -q 82 -m 6 -metadata none photo.jpg -resize 1600 0 -o photo-11.webp
cwebp -q 78 -m 6 -metadata none photo.jpg -resize 640 0 -o thumbs/photo-11.webp
```
