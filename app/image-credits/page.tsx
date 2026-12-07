import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Image and video credits | Cloudpeak',
  description:
    'Every photograph and video on Cloudpeak, with its creator, source page, licence, and what was changed.',
  alternates: {
    canonical: 'https://cloudpeak.in/image-credits',
  },
};

const LICENCES: Record<string, string> = {
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC0 1.0': 'https://creativecommons.org/publicdomain/zero/1.0/',
  'Public domain': 'https://creativecommons.org/publicdomain/mark/1.0/',
};

// The new media library, public/media/. Full records live in public/media/MANIFEST.md.
const NEW_MEDIA: {
  name: string;
  creator: string;
  licence: string;
  source: string;
  local: string;
  changed: string;
  placement: string;
}[] = [
  {
    name: 'Laitlum Canyon hero',
    creator: 'Medhi jyoti',
    licence: 'CC BY 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Laitlum_Canyon,_Meghalaya.jpg',
    local: 'public/media/hero/laitlum-canyon-hero.webp',
    changed: 'Resized to 2400px, converted to WebP, EXIF stripped. Portrait mobile crop made locally.',
    placement: 'Homepage hero, Laitlum destination page.',
  },
  {
    name: 'Laitlum Canyon panoramic',
    creator: 'ANKAN',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Laitlum_Canyon.jpg',
    local: 'public/media/destinations/laitlum-panoramic.webp',
    changed: 'Resized to 1600px, converted to WebP, EXIF stripped. ShareAlike applies to this adapted version.',
    placement: 'Chapter 01, wide photographic chapter.',
  },
  {
    name: 'Umngot River, Dawki',
    creator: 'Vikramjit Kakati',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Umngot_river,_Dawki.jpg',
    local: 'public/media/destinations/umngot-river.webp',
    changed: 'Resized to 1600px, converted to WebP, EXIF stripped. ShareAlike applies to this adapted version.',
    placement: 'Chapter 02, Dawki destination page hero.',
  },
  {
    name: 'Living root bridge',
    creator: 'Harsh25thakkar',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:The_living_root_bridge.jpg',
    local: 'public/media/trails/living-root-bridge.webp',
    changed: 'Resized to 1600px, converted to WebP, EXIF stripped. ShareAlike applies to this adapted version.',
    placement: 'Chapter 04, Nongriat destination page. A single-tier bridge, never the Double Decker.',
  },
  {
    name: 'Police Bazar Road, Shillong',
    creator: 'ANKAN',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Police_Bazar_Road,_Shillong_in_Morning.jpg',
    local: 'public/media/documentary/police-bazar-road.webp',
    changed: 'Autorotated to portrait, resized to 1600px, converted to WebP, EXIF stripped. ShareAlike applies to this adapted version.',
    placement: 'Chapter 05, Shillong destination page.',
  },
  {
    name: 'Nohkalikai Falls',
    creator: 'Rupak Sarkar',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Nohkalikai_falls,_Meghalaya.jpg',
    local: 'public/media/destinations/nohkalikai-falls.webp',
    changed: 'Resized to 1600px, converted to WebP, EXIF stripped. ShareAlike applies to this adapted version.',
    placement: 'Chapter 06, Sohra destination page hero.',
  },
  {
    name: 'Mawphlang Sacred Forest',
    creator: 'Daniel Romanson',
    licence: 'CC0 1.0',
    source: 'https://commons.wikimedia.org/wiki/File:Mawphlang_Sacred_Forest_of_India.jpg',
    local: 'public/media/destinations/mawphlang-forest.webp',
    changed: 'Resized to 1600px, converted to WebP, EXIF stripped. No attribution required, credited as a courtesy.',
    placement: 'Chapter 03. The entrance sign, not the forest interior.',
  },
  {
    name: 'Shillong at night',
    creator: 'Prabhat114',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Shillong_at_Night,_Shillong,_Meghalaya.jpg',
    local: 'public/media/documentary/shillong-night.webp',
    changed: 'Resized to 1600px, converted to WebP, EXIF stripped. ShareAlike applies to this adapted version.',
    placement: 'Chapter 05, Shillong night feature.',
  },
  {
    name: 'Boating at Dawki (video)',
    creator: 'Sunitasaikia',
    licence: 'CC BY 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Boating_@_Dawki,_Shillong.webm',
    local: 'public/media/video/dawki-boating.mp4 and dawki-boating.webm',
    changed: 'Rescaled to 960x540, converted to H.264 and VP9, no audio, metadata stripped.',
    placement: 'Chapter 02, Dawki destination page. Dawki footage only.',
  },
  {
    name: 'Beauty of Shillong (video)',
    creator: 'Massifs',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Beauty_of_Shillong.webm',
    local: 'public/media/video/shillong-vertical.mp4 and shillong-vertical.webm',
    changed: 'Rescaled to 720x1280, converted to H.264 and VP9, no audio, metadata stripped. Portrait kept, never stretched.',
    placement: 'Chapter 05, portrait video panel.',
  },
  {
    name: 'Prut Falls, Cherrapunji (video)',
    creator: 'Lifeingreens',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Prut_falls,_Cherrapunji_Meghalaya,_India.webm',
    local: 'public/media/video/prut-falls.mp4 and prut-falls.webm',
    changed: 'Rescaled to 720x1280, converted to H.264 and VP9, no audio, metadata stripped. Portrait kept. The 41.93 MB original is not kept in the repo; re-download it from the source page if a new transcode is ever needed.',
    placement: 'Chapter 06, Sohra waterfall story only.',
  },
];

// The earlier image library, public/images/. Full records live in public/images/MANIFEST.md.
const EARLIER_LIBRARY: { file: string; where: string; by: string; licence: string; source: string }[] = [
  { file: 'shillong-main.webp', where: 'Shillong, from Don Bosco Museum', by: 'ANKAN', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Shillong_City_View.jpg' },
  { file: 'sohra-main.webp', where: 'Nohkalikai Falls, near Sohra', by: 'ANKAN', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Nohkalikai_Falls_%282%29.jpg' },
  { file: 'dawki-boats.webp', where: 'Umngot River, Dawki', by: 'Madhumita Das', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Boats_at_Dawki_River%2C_Meghalaya.jpg' },
  { file: 'nongriat-main.webp', where: 'Double Decker Living Root Bridge, Nongriat', by: 'Chiranjeeb Baul', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Double_decker_living_root_bridge_01.jpg' },
  { file: 'laitlum-main.webp', where: 'Laitlum Canyon', by: 'ANKAN', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Laitlum_Canyon_%282%29.jpg' },
  { file: 'mawphlang-main.webp', where: 'Mawphlang sacred grove', by: 'Joydeep Chakraborty', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Ancient_monoliths_in_Mawphlang_sacred_grove_Jan_2026.jpg' },
  { file: 'shnongpdeng-main.webp', where: 'Shnongpdeng, Umngot River', by: 'Diablo0769', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:UMNGOT_RIVER.jpg' },
  { file: 'dawki-hero-mobile.webp', where: 'Umngot River, Dawki', by: 'ANKAN', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Clear_Water_of_Umngot_River.jpg' },
  { file: 'dawki-umngot-hero.webp', where: 'Umngot River, Dawki', by: 'ANKAN', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Clear_Water_of_Umngot_River.jpg' },
  { file: 'wards-lake-winter.webp', where: "Ward's Lake, Shillong", by: 'P.Varun Teja', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Ward%27s_Lake_Shillong.jpg' },
  { file: 'dawki-hero-2000.webp', where: 'Umngot River, Dawki', by: 'ANKAN', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Clear_Water_of_Umngot_River.jpg' },
  { file: 'dawki-hero-mobile-2000.webp', where: 'Umngot River, Dawki', by: 'ANKAN', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Clear_Water_of_Umngot_River.jpg' },
  { file: 'shillong-city-2.webp', where: 'Shillong city at sunset', by: 'Narayanrai011', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:City_Shillong.jpg' },
  { file: 'shillong-valley.webp', where: 'Shillong city from a hill viewpoint', by: 'Rahulyadav96', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Shillong_valley.jpg' },
  { file: 'shillong-peak-panorama.webp', where: 'Shillong from Shillong Peak', by: 'debanutosh', licence: 'CC0 1.0', source: 'https://commons.wikimedia.org/wiki/File:A_BIRDS_EYE_VIEW_OF_SHILLONG_FROM_SHILLONG_PEAK.jpg' },
  { file: 'shillong-police-bazar.webp', where: 'Police Bazar Road, Shillong', by: 'ANKAN', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Police_Bazar_Road,_Shillong_in_Morning.jpg' },
  { file: 'sohra-stairs.webp', where: 'Sohra valley trail', by: 'Jyoti Chiring', licence: 'CC BY 4.0', source: 'https://commons.wikimedia.org/wiki/File:Stairway_descending_into_a_lush_forested_valley_in_Cherrapunji_(Sohra),_Meghalaya.jpg' },
  { file: 'sohra-plains-view.webp', where: 'Cherrapunji escarpment, looking south', by: 'Nomratasaha', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:FromCherrapunji,_Meghalaya.jpg' },
  { file: 'sohra-monsoon-road.webp', where: 'Duwan Sing Syiem View Point, Sohra', by: 'PP Yoonus', licence: 'Public domain', source: 'https://commons.wikimedia.org/wiki/File:Duwan_Sing_Syiem_View_Point_Dympep_Cherrapunjee_1046.JPG' },
  { file: 'dawki-river-2.webp', where: 'Umngot River, Dawki', by: 'Joydeep Chakraborty', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Dawki_Lake,_Meghalaya,_India_1.jpg' },
  { file: 'dawki-bridge.webp', where: 'Dawki suspension bridge', by: 'ANKAN', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Dawki_Bridge_and_Umngot_River.jpg' },
  { file: 'dawki-boats-aerial.webp', where: 'Umngot River, Dawki, from above', by: 'Jyotishkardey', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:The_Umngot_River_Boating_at_Dawki.jpg' },
  { file: 'nongriat-bridge-2.webp', where: 'Umshiang Double-Decker Root Bridge, Nongriat', by: 'Ganesh Mohan T', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Umshiang_Double-Decker_Root_Bridge_01.jpg' },
  { file: 'umkar-root-bridge.webp', where: 'Umkar Living Root Bridge, near Shillong', by: 'Wann Majaw', licence: 'CC0 1.0', source: 'https://commons.wikimedia.org/wiki/File:Umkar_Living_Root_Bridge.jpg' },
  { file: 'mawphlang-grove-2.webp', where: 'Mawphlang sacred grove', by: 'ChanduBandi', licence: 'CC BY 4.0', source: 'https://commons.wikimedia.org/wiki/File:Monoliths_at_mawphlang_sacred_forest.jpg' },
  { file: 'khasi-hills-valley.webp', where: 'Khasi Hills valley', by: 'Rpsingh34', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Khasi_hills.jpg' },
  { file: 'laitlum-panorama.webp', where: 'Laitlum Canyon viewpoint', by: 'JyotiPN', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Panoramic_shot_of_Laitlum,_Shillong,_2026.jpg' },
  { file: 'laitlum-ridge-2.webp', where: 'Laitlum Canyon viewpoint', by: 'JyotiPN', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Laitlum_in_monsoon_season.jpg' },
  { file: 'khasi-hills-road.webp', where: 'Mountain road in the Khasi Hills', by: 'Vijayakumarblathur', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Meghalaya_Roads.jpg' },
  { file: 'shillong-road.webp', where: 'Mountain road near Shillong', by: 'TheSomdeep', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Roads_at_Shillong,_Meghalaya,_India.jpg' },
  { file: 'sohra-road.webp', where: 'Mountain road at Cherrapunji (Sohra)', by: 'JANENDER SINGH', licence: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:CHERRAPUNJI_ROADS_ON_BEAUTIFUL_MOUNTAINS.jpg' },
];

export default function ImageCredits() {
  return (
    <div className="bg-cloudPaper text-pineInk">
      <div className="max-w-measure mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-pineMuted">
          <Link href="/" className="hover:text-umngotTeal">Home</Link>
          {' / '}Image credits
        </p>
        <h1 className="h-display mt-6">Image and video credits.</h1>
        <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-6">
          Every photograph and video on Cloudpeak, with its creator, its source page, its
          licence, and what was changed. All files were downloaded as originals from Wikimedia
          Commons, verified against the Commons API, and stored locally. Nothing is hotlinked,
          and no photograph is AI-generated.
        </p>
        <div className="border-t border-stoneBorder mt-8 pt-6 space-y-3 text-base text-pineMuted leading-relaxed">
          <p>
            Adapted CC BY-SA 4.0 versions are shared under the same licence. Displaying a
            photograph on its own page does not make the whole Cloudpeak website ShareAlike,
            and no photographer endorses Cloudpeak.
          </p>
          <p>
            Sourced destination images are photographs from other people. They are not
            Cloudpeak field evidence and are never presented as such. Field evidence is
            labelled separately, with its own check date.
          </p>
        </div>

        <h2 className="h-section mt-14">New media library</h2>
        <p className="text-base text-pineMuted leading-relaxed mt-3">
          Eight photographs and three videos, downloaded December 5, 2026. The full record,
          including original dimensions and dates, is in public/media/MANIFEST.md.
        </p>
        <ul className="mt-8 space-y-8">
          {NEW_MEDIA.map((asset) => (
            <li key={asset.name} className="border-t border-stoneBorder pt-6">
              <h3 className="text-lg font-bold">{asset.name}</h3>
              <p className="text-base text-pineMuted leading-relaxed mt-2">
                {asset.creator} ·{' '}
                <a href={LICENCES[asset.licence]} target="_blank" rel="noreferrer" className="text-umngotTealDark underline underline-offset-2 hover:text-umngotTeal">
                  {asset.licence}
                </a>{' '}
                ·{' '}
                <a href={asset.source} target="_blank" rel="noreferrer" className="text-umngotTealDark underline underline-offset-2 hover:text-umngotTeal">
                  Source page
                </a>
              </p>
              <p className="font-mono text-[12px] leading-relaxed text-pineMuted mt-2">{asset.local}</p>
              <p className="text-base text-pineMuted leading-relaxed mt-2">{asset.changed}</p>
              <p className="text-base text-pineMuted leading-relaxed mt-1">Used for: {asset.placement}</p>
            </li>
          ))}
        </ul>

        <h2 className="h-section mt-14">Earlier image library</h2>
        <p className="text-base text-pineMuted leading-relaxed mt-3">
          Thirty-one photographs, downloaded December 4 and 5, 2026. All were converted to
          WebP, resized, and saved with no EXIF data. The full record is in
          public/images/MANIFEST.md.
        </p>
        <ul className="mt-8 space-y-6">
          {EARLIER_LIBRARY.map((img) => (
            <li key={img.file} className="border-t border-stoneBorder pt-5">
              <p className="font-mono text-[13px] font-semibold">{img.file}</p>
              <p className="text-base text-pineMuted leading-relaxed mt-1">
                {img.where} · {img.by} ·{' '}
                <a href={LICENCES[img.licence]} target="_blank" rel="noreferrer" className="text-umngotTealDark underline underline-offset-2 hover:text-umngotTeal">
                  {img.licence}
                </a>{' '}
                ·{' '}
                <a href={img.source} target="_blank" rel="noreferrer" className="text-umngotTealDark underline underline-offset-2 hover:text-umngotTeal">
                  Source page
                </a>
              </p>
            </li>
          ))}
        </ul>

        <h2 className="h-section mt-14">Earlier film</h2>
        <p className="text-base text-pineMuted leading-relaxed mt-3">
          The first homepage film, five Meghalaya clips via Pexels, is recorded in
          public/videos/VIDEO_SOURCES.md. It is no longer shown on the homepage. The old
          Dawki river film in the same folder has a location that was never confirmed as
          Meghalaya, so it is not used as destination footage.
        </p>
        <p className="text-base text-pineMuted leading-relaxed mt-4">
          Found a wrong credit? Email{' '}
          <a href="mailto:cloudpeakindia@gmail.com" className="text-umngotTealDark underline underline-offset-2 hover:text-umngotTeal">
            cloudpeakindia@gmail.com
          </a>{' '}
          and it gets fixed.
        </p>
      </div>
    </div>
  );
}
