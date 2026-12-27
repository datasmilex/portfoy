export const EMAIL = 'iletisim@yunovax.com.tr';
export const WHATSAPP = '905068638306';
export const WHATSAPP_LABEL = '0506 863 83 06';

/*
 * Project fields:
 *  image          – 1024x500 cover in /public/projects (optional); { tr, en } for one per language
 *  icon           – square app icon, shown centred when there is no cover
 *  hidden         – keep the data but leave the project off the site
 *  tester         – { groupUrl, optInUrl, storeUrl } shows the "become a tester" button
 *  testing / comingSoon / inProgress – status label; leave href out until there is a public page
 *  robloxPlaceId  – live visits / players are fetched from /api/stats
 *  playStoreId    – live install count is fetched from /api/stats
 *  stats          – manual numbers shown as-is, e.g. [{ value: '500+', label: { tr: 'oyun', en: 'games' } }]
 */
export const PROJECTS = [
  {
    id: 'muzikors',
    group: 'web',
    title: 'Muzikors',
    kind: { tr: 'Kafe & restoran · Sosyal jukebox', en: 'Cafés & restaurants · Social jukebox' },
    description: {
      tr: 'Mekânlar için sosyal müzik kutusu: misafir karekodu okutur, şarkı ister, sıradakine oy verir.',
      en: 'A social jukebox for venues: guests scan a QR code, request songs and vote on what plays next.',
    },
    href: 'https://muzikors.com.tr',
    linkLabel: 'muzikors.com.tr',
    external: true,
    image: '/projects/muzikors.webp',
  },
  {
    id: 'yxclean',
    group: 'mobile',
    title: 'YX Clean',
    kind: { tr: 'Android uygulaması', en: 'Android app' },
    description: {
      tr: 'Galerini kaydırarak temizle: sola sil, sağa tut, telefonda yer aç.',
      en: 'Clean your gallery by swiping: left to delete, right to keep, free up space.',
    },
    playStoreId: 'yxclean.apk',
    href: 'https://play.google.com/store/apps/details?id=yxclean.apk',
    linkLabel: 'Google Play',
    external: true,
    image: '/projects/yxclean.png',
  },
  {
    id: 'cvox',
    hidden: true,
    group: 'mobile',
    title: 'CVox',
    kind: { tr: 'Android uygulaması', en: 'Android app' },
    description: {
      tr: 'Deneyimini konuşarak anlat, CVox onu işe uygun bir CV’ye dönüştürsün.',
      en: 'Talk about your experience and CVox turns it into a job-ready CV.',
    },
    comingSoon: true,
    icon: '/projects/cvox.png',
  },
  {
    id: 'jumpup',
    group: 'games',
    title: 'Jump Up',
    kind: { tr: 'Android oyunu', en: 'Android game' },
    description: {
      tr: 'Dokun, zıpla, durmadan tırman. Refleks ve zamanlamaya dayalı mobil oyun.',
      en: 'Tap, jump, climb forever. A reflex-and-timing mobile game.',
    },
    playStoreId: 'com.jumpup.up',
    href: 'https://play.google.com/store/apps/details?id=com.jumpup.up',
    linkLabel: 'Google Play',
    external: true,
    image: '/projects/jumpup.png',
  },
  {
    id: 'drainingalake',
    group: 'games',
    title: 'Draining a Lake',
    kind: { tr: 'Android oyunu', en: 'Android game' },
    description: {
      tr: 'Gölü kaşık kaşık boşalt, dibinde saklananları keşfet.',
      en: 'Drain the lake spoon by spoon and uncover what hides at the bottom.',
    },
    playStoreId: 'com.drainingalake.game',
    href: 'https://play.google.com/store/apps/details?id=com.drainingalake.game',
    linkLabel: 'Google Play',
    external: true,
    image: '/projects/drainingalake.png',
  },
  {
    id: 'patikutu',
    group: 'games',
    title: 'Patikutu',
    kind: { tr: 'Android · Kedi bulmacası', en: 'Android · Cat puzzle' },
    description: {
      tr: 'Uykucu kedileri kutuya sığdır. Aynı renkler yan yana gelirse kavga çıkar!',
      en: 'Fit the sleepy cats into the box. Keep matching colors apart or they’ll fight!',
    },
    testing: true,
    tester: {
      groupUrl: 'https://groups.google.com/g/yunovax-testers',
      optInUrl: 'https://play.google.com/apps/testing/com.patikutu.game',
      storeUrl: 'https://play.google.com/store/apps/details?id=com.patikutu.game',
    },
    image: { tr: '/projects/patikutu-tr.webp', en: '/projects/patikutu-en.webp' },
  },
  {
    id: 'lastlooter',
    group: 'games',
    title: 'Last Looter',
    kind: { tr: 'Android · 2D nişancı', en: 'Android · 2D shooter' },
    description: {
      tr: 'İnternetsiz 2D Soğuk Savaş nişancı oyunu. Göremediğin düşman ekranda yoktur.',
      en: 'Offline 2D Cold War shooter. If you can’t see them, they’re not on your screen.',
    },
    comingSoon: true,
    image: { tr: '/projects/lastlooter-tr.webp', en: '/projects/lastlooter-en.webp' },
  },
  {
    id: 'thepier',
    group: 'games',
    title: 'The Pier',
    kind: { tr: 'Roblox · Psikolojik korku', en: 'Roblox · Psychological horror' },
    description: {
      tr: 'Sisle kaplı bir okyanusun ortasında, nereye uzandığı bilinmeyen bir iskelede geçen atmosferik deneyim.',
      en: 'An atmospheric experience set on a pier that stretches into a fog-covered ocean, leading who knows where.',
    },
    href: 'https://www.roblox.com/games/104035534286177/The-Pier',
    linkLabel: 'Roblox',
    external: true,
    inProgress: true,
    hasLore: true,
    robloxPlaceId: '104035534286177',
  },
  {
    id: 'yxshot',
    group: 'web',
    title: 'YX Shot',
    kind: { tr: 'Android uygulaması & web aracı', en: 'Android app & web tool' },
    description: {
      tr: 'Reels ve kısa videoları filigransız, yüksek çözünürlükte tek dokunuşla indiren araç.',
      en: 'A one-tap tool that downloads Reels and short videos in high resolution, without watermarks.',
    },
    playStoreId: 'com.yxshot.instasaver',
    href: 'https://play.google.com/store/apps/details?id=com.yxshot.instasaver',
    linkLabel: 'Google Play',
    external: true,
    image: '/projects/yxshot.png',
  },
  {
    id: 'yxgames',
    group: 'web',
    title: 'YX Games',
    kind: { tr: 'Web oyun platformu', en: 'Web game platform' },
    description: {
      tr: 'Yüzlerce HTML5 oyununu tek çatı altında toplayan, tarayıcıdan ücretsiz oynanan oyun platformu.',
      en: 'A free browser game platform that gathers hundreds of HTML5 games under one roof.',
    },
    href: 'https://yxgames.site',
    linkLabel: 'yxgames.site',
    external: true,
    image: '/projects/yxgames.png',
  },
];

export const PROJECT_GROUPS = [
  { id: 'games', label: { tr: 'Oyunlar', en: 'Games' } },
  { id: 'web', label: { tr: 'Web', en: 'Web' } },
  { id: 'mobile', label: { tr: 'Mobil uygulamalar', en: 'Mobile apps' } },
];

export const CAPABILITIES = [
  { label: { tr: 'Tasarım', en: 'Design' }, items: { tr: 'Figma, Photoshop, fotoğrafçılık, video kurgu', en: 'Figma, Photoshop, photography, video editing' } },
  { label: { tr: 'Ürün', en: 'Product' }, items: 'FlutterFlow, Supabase, Vercel' },
  { label: { tr: 'Oyun', en: 'Games' }, items: { tr: 'Lua, oyun mekanikleri, ses tasarımı', en: 'Lua, game mechanics, sound design' } },
  { label: { tr: 'Araçlar', en: 'Tools' }, items: { tr: 'VS Code, Blender, üretken yapay zekâ akışları', en: 'VS Code, Blender, generative AI workflows' } },
];

export const SPOTIFY_ARTIST_ID = '6P3mJteUET8bvp876ri6Ox';

/*
 * Photo gallery: put images in /public/gallery and list them here.
 * The section stays hidden while this list is empty.
 * Example: { src: '/gallery/01.jpg', alt: { tr: 'Gün batımı', en: 'Sunset' } }
 */
export const GALLERY = [];

export const VSCO_URL = 'https://vsco.co/yunovax/gallery';

export const SOCIALS = [
  { name: 'Instagram', url: 'https://www.instagram.com/yunovax/' },
  { name: 'YouTube', url: 'https://www.youtube.com/@yunovax' },
  { name: 'Spotify', url: 'https://open.spotify.com/intl-tr/artist/6P3mJteUET8bvp876ri6Ox' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/yunus-emre-gedik-176a9331a' },
  { name: 'Threads', url: 'https://www.threads.net/@yunovax' },
  { name: 'VSCO', url: VSCO_URL },
  { name: 'Pinterest', url: 'https://tr.pinterest.com/yunovax/' },
];

export const COMMUNITIES = [
  { name: { tr: 'Discord sunucusu', en: 'Discord server' }, url: 'https://discord.com/invite/Bgpnjzx2bc' },
  { name: { tr: 'Roblox grubu', en: 'Roblox group' }, url: 'https://www.roblox.com/communities/3958018/yunovax#!/about' },
];
