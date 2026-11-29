# BluOS API – library tree

How the answers of the [library functions](bluos-api.md#11-library-functions) (`GET /library/v1/…`) lead to each other (`LocalMusic` or a USB drive). Parameters, answers and limits in detail: [`bluos-api.md`](bluos-api.md#11-library-functions), chapter 11. The same library through `/Browse`: [`bluos-api-browse.md`](bluos-api-browse.md).

- **Box:** one answer, named by what it lists, with its endpoint (below `/library/v1`).
- **Arrow:** the next request; its parameters take the **values** of elements of the previous answer (URL-encoded), e.g. `artist=` the text of `<art>`. Unlike `/Browse` there are no keys: the client builds every request. Each request also carries `service`.

```mermaid
flowchart TB
  svc(["<b>GET /library/v1/…</b><br/>service=LocalMusic or USB id"])
  idx["<b>Section index</b><br/>Albums, Songs, Composers<br/>section=all&length=1"]
  dec["<b>Decade index</b><br/>Albums?section=all&length=1&sort=decade"]
  gen["<b>Genre list</b><br/>Genres"]
  arl["<b>Artist list</b><br/>Artists"]
  col["<b>Composer list</b><br/>Composers"]
  alb["<b>Album list</b><br/>Albums"]
  sng["<b>Song list</b><br/>Songs"]
  one["<b>Album</b><br/>Albums?album=…&artist=…<br/>with cover"]
  albs["<b>Songs of an album</b><br/>Songs?album=…&artist=…<br/>with technical data"]
  pls["<b>Library playlists</b><br/>Playlists"]
  srch["<b>Search result</b><br/>Search<br/>artists, albums, songs (25 each)"]
  fol["<b>Folder list</b><br/>Folders"]
  img(["<b>Cover</b><br/>/Artwork, /library/v1/Artwork"])
  brw(["<b>No play URLs</b><br/>play, queue, favourite:<br/>URLs from /Browse"])

  svc -->|"section=all, length=1"| idx
  svc -->|"section=all, length=1, sort=decade"| dec
  svc --> gen
  svc -->|"section=letter or all,<br/>category=FAVOURITES"| arl
  svc -->|"section=letter, or no filter (pages)"| col
  svc -->|"section=letter or all, recent=1,<br/>category=FAVOURITES"| alb
  svc -->|"section=letter, all=1,<br/>category=FAVOURITES"| sng
  svc -->|"imported=1, category=FAVOURITES"| pls
  svc -->|"expr=text"| srch
  svc -->|"no path: shares"| fol
  idx -->|"section=name of a section"| alb
  idx -->|"section=name of a section"| sng
  idx -->|"section=name of a section"| col
  gen -->|"genre=genre + section"| alb
  gen -->|"genre=genre + section"| arl
  gen -->|"genre=genre + section"| col
  gen -->|"genre=genre + section"| sng
  arl -->|"artist=art"| alb
  arl -->|"artist=art"| sng
  col -->|"composer=composer"| alb
  col -->|"composer=composer"| sng
  alb -->|"album=title, artist=art"| one
  alb -->|"album=title, artist=art"| albs
  srch -->|"artist=name of an artist"| alb
  srch -->|"album=title, artist=art"| one
  fol -->|"path=folder"| fol
  alb -->|nextlink| alb
  sng -->|nextlink| sng
  col -->|nextlink| col
  one -->|"cover"| img
  srch -->|"cover of an album"| img
  pls -->|"image"| img
  albs -->|"fn=fn"| img
  alb -.-> brw
  albs -.-> brw
  pls -.->|"tracks: Songs?playlist= answers empty"| brw
```

- **Album list, Song list:** one box for all forms of the list; the arrows name the filter. `quality` (`hr`, `cd`, `mqa`) and `genre` narrow a list with `section` (and the other forms named in chapter 11); alone they answer empty.
- **Decade index:** the end of its path: no parameter lists the albums of a decade; their years come from `date` in the section lists.
- **Search result:** an album hit may carry the track artist in `art` instead of the album artist.
- **Paging:** `nextlink` is the full URL of the next page, invoked as it is.
- **Library version:** the `id` on the root of every answer; the same value as `mid` of [`/Status`](bluos-api.md#get-status).
- **No play URLs:** the answers have no play, queue or favourite URLs; take them from `/Browse` (album, track, playlist and context menu items).
