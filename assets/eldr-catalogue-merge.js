// Combine verified source links, not inferred streaming URLs.
// Direct matches verified against Spotify, keyed by Apple album ID. Keep both
// providers visible if the Spotify feed is cooling down or missing a release.
const verifiedSpotifyAlbums = {
  "6786009610": "4xCP7ykfCkz6Lo3gpNbFj3",
  "6786041481": "0hkrTbzJkZx8d3tcIrctPd",
  "6788526517": "5ukaZTEUMCtkyzSNnu02gH",
  "6791235861": "1FDfxVNKi5c6QK5HmFyo8s",
  "6817139865": "5RXHwe6GUE18oZZ5LnPjio",
  "6824188205": "1a2LtG9n4eM7jx8mt2mimq",
  "6826632617": "5jnjFEgF8qZx4dMdC1riys",
  "6836641715": "3TYKiQ9TLd7J6C8SosKp66",
  "6800382395": "1T2vfn3aHD9sGTkNWP2TPB",
  "6801480185": "5n8Q5K7e3c3f7pWGMimfGL",
  "6803203807": "3hC8eIsr2dIz76zWoZwMmW",
  "6800749925": "6Uv40APpazsZr1AcZyloit",
  "6803665754": "1Dv3TTRQGiXt5dqqLRFvoY",
  "6802398798": "3gDwNdevcBWNbC9WsErrva",
  "6807630896": "5B24h17CSMFiC3iaLiU4f4",
  "6811402883": "6adka7KZa42BWTegHOBZY4",
  "6819092340": "69N2GUyewf0K3gsyrWzHlf",
  "6819069777": "1K6D2Lc4aIg1eFUo54Odjr",
  "6819645054": "6E0VXDxnsr7hDsWcUlLusy",
  "6824675581": "1F3NEW2QnLmeYoU7YxcpW6",
  "6831666380": "1vCmEH2fGdg0P86LX0kSv4",
  "6832020226": "3n9jhiM2VWqeNN0xG15J6L",
  "6832967017": "0GTSlcqiZE3hGw1CrbA9DM",
  "6823564023": "22cXgthy62wk9Fq0T6FNg0",
  "6840169969": "44jgki5Qpcdp0KSjEC7RGZ",
  "6801693047": "0p9bLGHb9LxXM9baLc8xpv",
  "6801701742": "4Y4ZxfFfUgguTq9u0a5HXU",
  "6801693472": "4E8mpEVtNtmSEP0xPeyf5y",
  "6801693376": "0Yc41rXhD5jbVZj6f13PDx",
  "6801778230": "3KVullKpGyJRtd6VbeC4ey",
  "6804109595": "09DrgymFWHiaOASRae6hO1",
  "6804073409": "19DxQ1GWskOn6jQXdSi8GR",
  "6804169062": "1j7Lug6Nv8DrL4u5vrfGV9",
  "6804178264": "51cIEOguZlfNKQOYKzdEYZ",
  "6804874354": "3AMKu5ftkThrlUjdTzfLEq",
  "6811632540": "2QGnbhRiFiWq4bH2i0iuKX",
  "6811843202": "0tpslBi9JdhuNDHwm4nvoo",
  "6812728372": "0tNKPtxtwJ7h0F55Cc9ZsQ",
  "6813161613": "4udFILWmsPcEPNp9umiSaw",
  "6812528011": "4dbvO2oWmFLJGPbP1EnQvV",
  "6818747612": "0IvbkgaahmAKttuTb85n8y",
  "6819078834": "7eLJOcKvMHhTtdQtjxuBkp",
  "6819682683": "1oTdibYJhq3BOqXIhKpPJg",
  "6818125750": "4JwhHai4sjDYYTuCqi4Ur1",
  "6824276324": "1TwJrdqODhNcypfkoftx7C",
  "6826624434": "4Ym0O56EOZ72AXATQ4LHCD",
  "6835848704": "28CFcdIqYg0YQqFPvQH3qu",
  "6835033786": "2sKJ0zFlhHyRFZzNC1RlEv",
  "6840631874": "65YlBfCBSBnNWc1IdoHx7D",
  "6766080084": "3Zz78TigdLmpacwRNiDefE",
  "6767640135": "6JexWFqUm3BwZrpNruUVUY",
  "6768596204": "211etZQ5MlYwza6XTYe9vT",
  "6769027828": "6avKLg0mQNNPKthPkd9Wtn",
  "6770964848": "0UTaUQERMScF1iF2o9ASnz",
  "6773237969": "73cZMRZYlMtCyH5SViwAIS",
  "6775722095": "2esOSJBpAkz0gzHJQQ644o",
  "6777806861": "1OpszFFvjfiYkpdTCa7gBB",
  "6781843474": "7AJGt6UOK1AZlXo91TwnC6",
  "6778033473": "4nfRFE5d5oe70ds5AJBo3O",
  "6783026302": "4yQLSnUKkAIsAy3bIYPDJ0",
  "6787682387": "5HazsQzK9kKZpwqEH8O1be",
  "6786402174": "02CcFDMnfMbmxegy6hms2e",
  "6795700256": "7lqaH4q1PnZMuXyvYlfaA9",
  "6796012458": "1MAbTPz3iO7ex5P4W6ISLU",
  "6808842198": "5pEW8SBSAQ6izDav5Sqbvi",
  "6814396833": "2ArXrWIvKE4vwQSVmejLYw",
  "6825504459": "26Tjqz7QMjZ5vGfNvRuXhL",
  "6827801289": "0zamBHEzRgcxsfATxvfSa8",
  "6832191542": "1nSoH9EKaEDMuMIlRN1aqZ",
  "6830397516": "0SouVK132cmUKeOB9FQ3DI",
  "6839350628": "0jZFHgSZ7W9m531RAfL4jZ",
  "6810262173": "1N5Lw5ITqMxRBhniaRwCqn",
  "6814123106": "4ENmUu3syMwsm0IZZly0G3",
  "6819256436": "6PvHQgefAHexkgJxwEtUsc",
  "6801864590": "2TXxYDUh9aoHVkW4QAek1I",
  "6804469448": "7z8VCIlBEU8dLDVF7f21y9",
  "6804469899": "6E19jt65E28NE8WATi0ycr",
  "6764246508": "7y2OfCSjfaEVo2Z8nBXhqo",
  "6778460395": "7ie8MasoRlaOY3F4bzGywZ",
  "6780058412": "7zjI47Mg2iuQNpBxFxyW0J",
  "6790743668": "2kXz5z45f4vyxmWbNUYi1g",
  "6804295718": "7fUkFQg0v3HjFty6BBwr1o",
  "6808935128": "5mbQvjQkWwNmHfGbTfN9II"
};
function knownSpotifyAlbum(appleRelease) {
 const id = !appleRelease.appleTrackId && verifiedSpotifyAlbums[appleRelease.appleCollectionId];
 return id ? "https://open.spotify.com/album/" + id : null;
}
export function mergeCatalogues(spotify,snapshot,ids,registry){
 const norm=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
 const title=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/\s*[-–—]\s*(single|ep)\s*$/i,"").replace(/\s*\((?:feat\.?|ft\.?|featuring)\s+[^)]+\)\s*$/i,"").replace(/\s+/g," ").trim();
 const known=new Map(Object.entries(registry).map(([id,a])=>[norm(a.name),{id,name:a.name}]));
 const credit=s=>String(s||"").split(/\s+(?:&|×|x|feat\.?|ft\.?|featuring|and)\s+|,\s*/i).map(x=>x.trim()).filter(Boolean).map(name=>known.get(norm(name))||{id:"credit:"+norm(name),name});
 const key=a=>[...new Set(a.map(x=>norm(x.name)))].sort().join("|"),near=(a,b)=>Math.abs(Date.parse(a)-Date.parse(b))<=172800000,selected=a=>a.artistIds.some(id=>ids.includes(id));
 const appleMap=new Map();
 for(const [owner,rows] of Object.entries(snapshot||{})){
  if(!registry[owner]||!Array.isArray(rows))continue;
  for(const raw of rows){
   if(!raw||!/^\d{4}-\d{2}-\d{2}$/.test(raw.date||"")||!Number.isFinite(Date.parse(raw.date))||typeof raw.name!=="string"||!raw.name.trim())continue;
   const m=String(raw.url||"").match(/^https:\/\/music\.apple\.com\/(de|us)\/album\/(?:[^/?#]+\/)?(\d+)(?:\?i=(\d+))?$/);
   if(!m||raw.kind!==(m[3]?"track":"album"))continue;
   const artists=credit(raw.artist),artistIds=artists.filter(a=>registry[a.id]).map(a=>a.id);
   if(!artistIds.includes(owner))continue;
   const n=Number(raw.tracks)||1,cid=m[2],tid=m[3]||null,identity=tid?"track:"+cid+":"+tid:"album:"+cid;
   const type=tid?"track":n===1?"single":(/\s[-–—]\sEP$/i.test(raw.name)||n<=6?"ep":"album");
   const cover=/^https:\/\/(?:is\d+-ssl|is\d+|a\d+)\.mzstatic\.com\/[^ ]+$/.test(raw.artwork||"")?raw.artwork:null;
   const item={id:"apple:"+identity,name:raw.name.replace(/\s*[-–—]\s*(single|ep)\s*$/i,"").trim(),type,totalTracks:tid?1:n,date:raw.date,url:raw.url,appleUrl:raw.url,spotifyUrl:null,cover,artistIds:[...new Set(artistIds)],artists,appleCollectionId:cid,appleTrackId:tid,market:m[1],source:"apple"};
   const old=appleMap.get(identity);
   if(!old||m[1]==="de"&&old.market!=="de")appleMap.set(identity,item);
  }
 }
 const all=[...appleMap.values()],albums=new Map(all.filter(a=>!a.appleTrackId).map(a=>[a.appleCollectionId,a])),suppressed=new Set();
 for(const a of all.filter(a=>a.appleTrackId)){
   const p=albums.get(a.appleCollectionId);
   if(p?.type==="single"&&title(p.name)===title(a.name)&&near(p.date,a.date)){p.artists=[...new Map([...p.artists,...a.artists].map(x=>[norm(x.name),x])).values()];p.artistIds=[...new Set([...p.artistIds,...a.artistIds])];suppressed.add(a.id)}
 }
 const apple=all.filter(a=>!suppressed.has(a.id)&&selected(a)),used=new Set(),out=[];
 for(const s0 of spotify){
   const s={...s0,spotifyUrl:s0.url,appleUrl:null,source:"spotify"};
   if(!selected(s))continue;
   const available=apple.filter(a=>!used.has(a.id));
   const exact=available.filter(a=>knownSpotifyAlbum(a)===s.spotifyUrl);
   const matches=exact.length?exact:available.filter(a=>!knownSpotifyAlbum(a)&&a.type===s.type&&title(a.name)===title(s.name)&&near(a.date,s.date)&&(s.type==="track"||Number(a.totalTracks)===Number(s.totalTracks))&&key(a.artists)===key(s.artists));
   if(matches.length===1){const a=matches[0];used.add(a.id);s.appleUrl=a.appleUrl;s.appleCollectionId=a.appleCollectionId;s.appleTrackId=a.appleTrackId;s.cover=s.cover||a.cover;s.artistIds=[...new Set([...s.artistIds,...a.artistIds])];s.source="both"}
   out.push(s);
 }
 for(const a of apple)if(!used.has(a.id)){
   const spotifyUrl=knownSpotifyAlbum(a);
   out.push(spotifyUrl?{...a,url:spotifyUrl,spotifyUrl,source:"both"}:{...a});
 }
 const parents=new Map(out.filter(a=>a.type!=="track").map(a=>[a.id,a]));
 for(const a of out){
  if(a.type!=="track"){a.albumTrack=false;a.parentArtistIds=[];continue}
  const p=albums.get(a.appleCollectionId)||parents.get(a.sourceAlbumId);
  a.parentArtistIds=p&&p.type!=="single"?p.artistIds:[];
  a.albumTrack=a.parentArtistIds.some(id=>ids.includes(id));
  if(!a.cover&&p)a.cover=p.cover||out.find(x=>x.appleCollectionId===a.appleCollectionId&&x.type!=="track")?.cover||null;
 }
 return out.sort((a,b)=>b.date.localeCompare(a.date)||Number(a.type==="track")-Number(b.type==="track")||a.name.localeCompare(b.name)||a.id.localeCompare(b.id));
}
