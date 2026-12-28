# BluOS API – library tree

How the answers of the [library functions](bluos-api.md#12-library-functions) (`GET /library/v1/…`) lead to each other (`LocalMusic` or a USB drive). Parameters, answers and limits in detail: [`bluos-api.md`](bluos-api.md#12-library-functions), chapter 12. The same library through `/Browse`: [`bluos-api-browse.md`](bluos-api-browse.md).

- **Box:** one form of answer, named by what it lists, with its endpoint (below `/library/v1`) and, in italics, its elements: `›` = child element, `(…)` = attributes. The root of every answer also carries `id`, `service` and the parameters of the request; `composer`, `discno`, `albumartist` and `compilation` come only with their tags.
- **Arrow:** the next request with its filter; its parameters take the **values** of elements of the previous answer (URL-encoded), e.g. `artist=` the text of `<art>`. Unlike `/Browse` there are no keys: the client builds every request. Each request also carries `service`.

```mermaid
flowchart TB
  svc(["<b>GET /library/v1/…</b><br/>service=LocalMusic or USB id"])
  idx["<b>Section index</b><br/>Albums, Songs, Composers<br/><i>section (name, length)</i>"]
  dec["<b>Decade index</b><br/>Albums<br/><i>section (name = decade, length)</i>"]
  gen["<b>Genre list</b><br/>Genres<br/><i>genres (length) › genre</i>"]
  ars["<b>Artist sections</b><br/>Artists<br/><i>section (name) › art (isFavourite)</i>"]
  arf["<b>Favourite artists</b><br/>Artists<br/><i>art (isFavourite)</i>"]
  cos["<b>Composer sections</b><br/>Composers<br/><i>section (name) › composer</i>"]
  cop["<b>Composer pages</b><br/>Composers<br/><i>composer; nextlink</i>"]
  als["<b>Album sections</b><br/>Albums<br/><i>section (name) › album (tracks, date) › title, art</i>"]
  alf["<b>Album pages</b><br/>Albums<br/><i>album (isFavourite) › alb, art; nextlink</i>"]
  ala["<b>Albums of an artist</b><br/>Albums<br/><i>artist (name) › album (tracks, date) = title</i>"]
  alc["<b>Albums with cover</b><br/>Albums<br/><i>album (tracks, date) › title, art, cover</i>"]
  sgs["<b>Song sections</b><br/>Songs<br/><i>section (name) › song › art, alb, title, quality, fn; nextlink</i>"]
  sgf["<b>Favourite songs</b><br/>Songs<br/><i>song (isFavourite) › art, alb, title, track, date, time, quality, fn</i>"]
  sgt["<b>Songs with technical data</b><br/>Songs<br/><i>song (samplerate, samplebits, channels, bitrate, atype)<br/>› songID, art, alb, title, track, discno, date, time,<br/>composer, albumartist, compilation, quality, fn</i>"]
  pls["<b>Library playlists</b><br/>Playlists<br/><i>name (id, image, isFavourite) = playlist name</i>"]
  srch["<b>Search result</b><br/>Search, 25 hits per kind<br/><i>artists › artist › name<br/>albums › album (tracks) › title, art, cover<br/>songs › song › title, art, alb, fn, track, discno,<br/>time, date, quality, composer</i>"]
  fol["<b>Folder list</b><br/>Folders<br/><i>subfolders › folder; with path: songs</i>"]
  img(["<b>Cover</b><br/>/Artwork, /library/v1/Artwork"])

  svc -->|"section=all, length=1"| idx
  svc -->|"section=all, length=1, sort=decade"| dec
  svc --> gen
  svc -->|"section=letter or all"| ars
  svc -->|"category=FAVOURITES"| arf
  svc -->|"section=letter"| cos
  svc -->|"no filter"| cop
  svc -->|"section=letter or all;<br/>quality=hr, cd, mqa + section"| als
  svc -->|"recent=1, category=FAVOURITES"| alf
  svc -->|"section=letter"| sgs
  svc -->|"category=FAVOURITES"| sgf
  svc -->|"start, end"| sgt
  svc -->|"imported=1, category=FAVOURITES"| pls
  svc -->|"expr=text"| srch
  svc -->|"no path: shares"| fol
  idx -->|"section=name of a section"| als
  idx -->|"section=name of a section"| sgs
  idx -->|"section=name of a section"| cos
  gen -->|"genre=genre + section"| als
  gen -->|"genre=genre + section"| ars
  gen -->|"genre=genre + section"| cos
  gen -->|"genre=genre + section"| sgs
  gen -->|"genre=genre + start, end"| sgt
  ars -->|"artist=art"| ala
  arf -->|"artist=art"| ala
  ars -->|"artist=art"| sgt
  arf -->|"artist=art"| sgt
  srch -->|"artist=name of an artist"| ala
  cos -->|"composer=composer"| alc
  cop -->|"composer=composer"| alc
  cos -->|"composer=composer"| sgt
  cop -->|"composer=composer"| sgt
  als -->|"album=title, artist=art"| alc
  alf -->|"album=alb, artist=art"| alc
  ala -->|"album=title, artist=name"| alc
  srch -->|"album=title, artist=art"| alc
  als -->|"album=title, artist=art"| sgt
  alf -->|"album=alb, artist=art"| sgt
  ala -->|"album=title, artist=name"| sgt
  alc -->|"album=title, artist=art"| sgt
  fol -->|"path=folder"| fol
  alf -->|nextlink| alf
  sgs -->|nextlink| sgs
  cop -->|nextlink| cop
  alc -->|"cover"| img
  srch -->|"cover of an album"| img
  pls -->|"image"| img
  sgt -->|"fn=fn"| img
```

- **Further filters:** `quality` (`hr`, `cd`, `mqa`) and `genre` also narrow the albums of `artist`, `recent` and `category=FAVOURITES` (see chapter 12); not drawn as arrows. Alone, `quality` and `genre` answer empty (songs: except with `start`).
- **Decade index:** the end of its path: no parameter lists the albums of a decade; their years come from `date` in the section lists.
- **Search result:** an album hit may carry the track artist in `art` instead of the album artist.
- **Paging:** `nextlink` is the full URL of the next page, invoked as it is; for the songs of a section it begins at the first song again (player bug), and the list by `start` and `end` has none.
- **Library version:** the `id` on the root of every answer; the same value as `mid` of [`/Status`](bluos-api.md#get-status).
- **No play URLs:** the answers have no play, queue or favourite URLs; take them from `/Browse` (album, track, playlist and context menu items).
- **Library playlists:** their tracks only through `/Browse`; `Songs?playlist=` answers empty.
