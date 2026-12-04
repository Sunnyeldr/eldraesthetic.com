import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mixVideos} from '../assets/eldr-video-mix.mjs';
function clip(id, artistKey, day, title = artistKey, handle = '') {
  return {url: 'https://www.youtube.com/watch?v=' + String(id).padStart(11, '0'), artistKey, artist: artistKey, title, handle, published: '2026-12-' + String(day).padStart(2, '0')};
}
test('uses newest artist first, alternates artists, fills with next uploads', () => {
  const sunny = [clip(1,'sunny',20), clip(2,'sunny',19), clip(3,'sunny',18)];
  const jara = clip(4,'jara',16,'Jara_nox — Glóð','lokynvoi');
  const lokyn = clip(5,'jara',22,'LOKYNVØID† – New video feat. Jara_nox','lokynvoi');
  const rynva = clip(6,'rynva',10);
  const sunriva = clip(7,'sunriva',8);
  assert.deepEqual(mixVideos([...sunny, jara, lokyn, rynva], [sunriva, jara]).map(x => x.key), ['lokynvoid','sunny','jara','rynva','sunriva','sunny']);
  assert.equal(mixVideos([lokyn], [])[0].artist, 'LOKYNVØID†');
  assert.equal(mixVideos([jara], [])[0].artist, 'Jara_nox');
});
test('keeps fallback-only artists and rejects malformed links', () => {
  const shared = clip(1,'jara',14,'Track with no named artist','lokynvoi');
  const fallback = clip(2,'lokynvoid',9,'Eldr undir húð','lokynvoi');
  const labeled = {...fallback, title:'LOKYNVØID† – Eldr undir húð'};
  const result = mixVideos([shared, {...fallback, url:'https://example.com'}], [labeled]);
  assert.deepEqual(result.map(x => x.artist), ['Jara_nox / LOKYNVØID†','LOKYNVØID†']);
});
