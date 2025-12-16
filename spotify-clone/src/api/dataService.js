// src/api/dataService.js
const API_URL = 'https://523ffe4a7313833c.mokky.dev';

export const fetchTracks = async () => {
  const res = await fetch(`${API_URL}/spoti`);
  if (!res.ok) {
    throw new Error('Ошибка загрузки треков');
  }
  return res.json();
};
