# Meghalaya hero film: sources and build record

Built Dec 5, 2026. A short, muted, looping film for the Cloudpeak hero, cut from five real Pexels clips, all showing Meghalaya.

## Final files

| File | Format | Size | Duration | Dimensions | Frame rate | Audio |
| --- | --- | --- | --- | --- | --- | --- |
| meghalaya-film.mp4 | H.264 | 2,034,366 bytes | 10.9 s | 960x540 | 30 fps | None |
| meghalaya-film.webm | VP9 | 1,754,806 bytes | 10.9 s | 960x540 | 30 fps | None |

Both files are under the 2.5 MB budget. The WebM is smaller than the MP4 this time. The previous hero files (dawki-river-hero.mp4 and dawki-river-hero.webm) were kept untouched.

## Scenes in order

1. 0.0 to 2.5 s: wide misty Khasi hills at dawn.
2. 2.1 to 4.6 s: winding road beside a lake in the hills.
3. 4.2 to 6.7 s: grassy trail hillside, ground level (Markham Valley).
4. 6.3 to 8.8 s: tall waterfall plunging into a turquoise pool (Nohkalikai area).
5. 8.4 to 10.9 s: misty hills at sunset, the closing shot.

Joins are 0.4 s cross-dissolves. No colour grading was applied: only scale and frame rate filters, so colours stay natural, with no orange-teal grade and no fake fog. Each source segment is 2.5 s taken from seconds 2.0 to 4.5 of its clip. Frames from every segment were viewed to confirm the subject before assembly, and the first, middle, and last frames of the finished film were viewed to confirm the cut.

## Source clips

### 1. Aerial View of Lush Rolling Hills in Meghalaya

- Pexels page: https://www.pexels.com/video/aerial-view-of-lush-rolling-hills-in-meghalaya-28998957/
- Author: Vikash Singh
- Title: Aerial View of Lush Rolling Hills in Meghalaya
- Description on the page: "Drone footage showcasing the serene misty landscapes of Meghalaya's hills at sunrise."
- Source file: 3840x2160, 21 s, 60 fps, uploaded Oct 19, 2024
- Scene: 1, wide atmospheric Khasi hills
- Verification: page title, description, tags, and thumbnail frame read and viewed.

### 2. Road beside a lake in the Meghalaya hills

- Pexels video ID: 28998960 (page text not retrieved, see the verification note below)
- Direct file used: https://videos.pexels.com/video-files/28998960/12541945_3840_2160_60fps.mp4
- Author: Vikash Singh (inferred from batch membership, not read from the page)
- Title: not retrieved
- Source file: 3840x2160, 60 fps, uploaded Oct 19, 2024 as part of the same batch as clips 1, 4, and 5
- Scene: 2, winding mountain road
- Verification: the clip sits in the same numbered upload batch (28998957 to 28998963) as four page-verified Meghalaya clips by the same author on the same date, it appears in the Pexels "Meghalaya Videos" and "Meghalaya Road" search results, and its frames were viewed: a winding road curving past a lake with a black-and-white striped barrier, green hills, and a building on the hill, consistent with the Umiam Lake road near Shillong. Its exact lake is not identified in the material retrieved.

### 3. Markham Valley hillside, Meghalaya

- Pexels video ID: 34199051 (page text not retrieved, see the verification note below)
- Direct file used: https://videos.pexels.com/video-files/34199051/14495264_3840_2160_30fps.mp4
- Author: not recorded (page not retrieved)
- Title: not retrieved
- Source file: 3840x2160, 8.33 s, 30 fps
- Scene: 3, forest and trail detail
- Verification: the clip appears in the Pexels "Meghalaya Videos" search results, its thumbnail file name reads "markhamvalley-meghalaya-northeastindia-travelvlog", Markham Valley is a real location in the West Khasi Hills of Meghalaya, and its frames were viewed: a grassy, rocky hillside with trees, shot at ground level. No page title, description, tags, or author was retrieved for this clip.

### 4. Stunning Waterfall in Lush Meghalaya Landscape

- Pexels page: https://www.pexels.com/video/stunning-waterfall-in-lush-meghalaya-landscape-28998961/
- Author: Vikash Singh
- Title: Stunning Waterfall in Lush Meghalaya Landscape
- Description on the page: "A breathtaking aerial view of a waterfall amidst Meghalaya's lush greenery."
- Source file: 3840x2160, 13 s, 29.97 fps, uploaded Oct 19, 2024
- Scene: 4, distinctive Meghalaya waterfall (Nohkalikai)
- Verification: page title, description, tags, and thumbnail frame read and viewed.

### 5. Serene Aerial View of Meghalaya's Hills at Sunset

- Pexels page: https://www.pexels.com/video/serene-aerial-view-of-meghalaya-s-hills-at-sunset-28998963/
- Author: Vikash Singh
- Title: Serene Aerial View of Meghalaya's Hills at Sunset
- Description on the page: "Breathtaking aerial view of Meghalaya hills with clouds at sunset, showcasing nature's beauty."
- Source file: 3840x2160, 17 s, 59.94 fps, uploaded Oct 19, 2024
- Scene: 5, satisfying final shot
- Verification: page title, description, tags, and thumbnail frame read and viewed.

## Licence

All five clips are Pexels videos under the Pexels licence: free to use for personal and commercial purposes, no attribution required, and not to be resold unaltered as stock. Attribution is given in this file anyway. No clip was altered beyond trimming, scaling, frame rate conversion, and the cross-dissolves.

## Build commands

ffmpeg 8.1.2. Segments were pulled straight from the Pexels file URLs with range seeking, so only the needed seconds were downloaded, not the full 4K originals.

Segment extraction (one command per clip, same shape each time):

```
ffmpeg -y -ss 2 -i "https://videos.pexels.com/video-files/28998957/12542043_3840_2160_60fps.mp4" -t 2.5 -vf "scale=960:540,fps=30" -an -c:v libx264 -crf 20 -preset veryfast seg-1-hills.mp4
ffmpeg -y -ss 2 -i "https://videos.pexels.com/video-files/28998960/12541945_3840_2160_60fps.mp4" -t 2.5 -vf "scale=960:540,fps=30" -an -c:v libx264 -crf 20 -preset veryfast seg-2-road.mp4
ffmpeg -y -ss 2 -i "https://videos.pexels.com/video-files/34199051/14495264_3840_2160_30fps.mp4" -t 2.5 -vf "scale=960:540,fps=30" -an -c:v libx264 -crf 20 -preset veryfast seg-3-trail.mp4
ffmpeg -y -ss 2 -i "https://videos.pexels.com/video-files/28998961/12541939_3840_2160_30fps.mp4" -t 2.5 -vf "scale=960:540,fps=30" -an -c:v libx264 -crf 20 -preset veryfast seg-4-falls.mp4
ffmpeg -y -ss 2 -i "https://videos.pexels.com/video-files/28998963/12542049_3840_2160_60fps.mp4" -t 2.5 -vf "scale=960:540,fps=30" -an -c:v libx264 -crf 20 -preset veryfast seg-5-sunset.mp4
```

Assembly with 0.4 s cross-dissolves (first pass at crf 21 came out at 3.0 MB, over budget, so the final pass used crf 24):

```
ffmpeg -y -i seg-1-hills.mp4 -i seg-2-road.mp4 -i seg-3-trail.mp4 -i seg-4-falls.mp4 -i seg-5-sunset.mp4 -filter_complex "[0:v][1:v]xfade=transition=fade:duration=0.4:offset=2.1[x1];[x1][2:v]xfade=transition=fade:duration=0.4:offset=4.2[x2];[x2][3:v]xfade=transition=fade:duration=0.4:offset=6.3[x3];[x3][4:v]xfade=transition=fade:duration=0.4:offset=8.4,format=yuv420p[v]" -map "[v]" -c:v libx264 -crf 24 -preset medium -movflags +faststart -an meghalaya-film.mp4
```

WebM encode from the finished MP4:

```
ffmpeg -y -i meghalaya-film.mp4 -c:v libvpx-vp9 -crf 33 -b:v 0 -deadline good -cpu-used 2 -an meghalaya-film.webm
```

## Verification notes and gaps

- Clips 2 and 3 (the road and the Markham Valley trail) are the weak point of this film. Their Pexels page text could not be retrieved: Pexels returns 403 for bare video ID URLs, and web search did not surface their canonical page URLs. They are included on convergent evidence only: batch membership and search listing for the road clip, and the explicit file name plus search listing for the Markham Valley clip, with frames viewed for both. If page-level proof is required, re-check these two clips or replace them.
- No Dawki river video was found on Pexels. Scene 4 is the Nohkalikai waterfall, not the Dawki river. The old dawki-river-hero film is kept as is, and its location is still unconfirmed.
- A verified spare was not used: "Tallest Plunge Waterfall In Sheer Mountains - NohKaLikai Falls In Meghalaya, Near Cherrapunji, India. Aerial Drone Shot" by Vikash Singh, https://www.pexels.com/video/tallest-plunge-waterfall-in-sheer-mountains-nohkalikai-falls-in-meghalaya-near-cherrapunji-india-aerial-drone-shot-28444617/ (3840x2160, 17 s, 60 fps). It shows the same waterfall as scene 4, so using it would have repeated the subject.
- Rejected during research: "Serene Mountain Road in Lush Green Forest" by shiva rijal (portrait 9:16, location not stated as Meghalaya); "A view of the mountains and trees covered in fog" by SEM CHRISTIAN (generic tags across many Indian hill stations, location not confirmed); "Foggy Road Through a Misty Forest Landscape" by Arief Hendriawan (tags point to Bandung, Indonesia); "Breathtaking Waterfall in Meghalaya, India" by Vishwajeet Raj (portrait 9:16, waterfall, kept as a spare only); "Scenic Aerial View of Meghalaya's Misty Hills" by Vikash Singh (verified Meghalaya, but too similar in mood to scene 1, not needed).
- No AI-generated footage was used. No clip from outside Meghalaya was knowingly used. No fake scenes.
