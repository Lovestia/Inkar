// СПИСОК ФОТОГРАФИЙ
// Добавляй/удаляй строки здесь. Названия должны соответствовать файлам в папке.
// Сортировка числовая: 1.jpg, 2.jpg, ... 10.jpg, 11.jpg.
window.PHOTOS = [
  "1.jpg",
  "2.jpg",
  "3.jpg",
  "4.jpg",
  "5.jpg",
  "6.jpg",
  "7.jpg",
  "8.jpg",
  "9.jpg",
  "10.jpg",
  "11.jpg",
  "12.jpg",
];
window.PHOTOS.sort((a, b) => {
  const na = Number(a.match(/\d+/)?.[0] || 0);
  const nb = Number(b.match(/\d+/)?.[0] || 0);
  return na - nb || a.localeCompare(b);
});
