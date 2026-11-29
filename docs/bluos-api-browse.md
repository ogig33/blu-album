# BluOS API – browse tree of the local library

How the answers of [`GET /Browse`](bluos-api.md#get-browse) lead to each other in the local library (`LocalMusic`; a USB drive answers the same, without favourites). Keys, attributes and answers in detail: [`bluos-api.md`](bluos-api.md#8-browse-and-search), chapter 8. The same library through `/library/v1`: [`bluos-api-library.md`](bluos-api-library.md).

- **Box:** one answer, named by what it lists, with the `type` of its `<browse>` root; a context menu box lists the `type` of its actions.
- **Arrow:** the next request; `key=` takes the attribute of an item (or of the root) of the previous answer, unchanged. Arrows to "URL to invoke" are no `/Browse` request: the URL is invoked as it is.
- **Inline context menus:** with `withContextMenuItems=1` every item of the playlists, genres, albums, artists, tracks and songs carries the actions of its context menu as `<contextMenu>`; menus, sections and composers have none.

```mermaid
flowchart TB
  top["<b>GET /Browse</b><br/>Top menu<br/>type=menu"]
  src["<b>Source menu</b><br/>type=menu"]
  bpl["<b>BluOS playlists</b><br/>type=playlists"]
  srch["<b>Search menu</b><br/>type=menu"]
  gen["<b>Genre list</b><br/>type=genres"]
  genm["<b>Genre menu</b><br/>type=menu"]
  fav["<b>Favourites menu</b><br/>type=menu"]
  secs["<b>Section list</b><br/>type=sections<br/>#, A–Z, other scripts"]
  lpl["<b>Library playlists</b><br/>type=playlists"]
  arl["<b>Artist list</b><br/>type=artists"]
  col["<b>Composer list</b><br/>type=composers"]
  art["<b>Artist menu</b><br/>type=menu"]
  com["<b>Composer menu</b><br/>type=menu"]
  alb["<b>Album list</b><br/>type=albums"]
  sng["<b>Song list</b><br/>type=tracks"]
  albt["<b>Album</b><br/>type=tracks"]
  plt["<b>Playlist</b><br/>type=tracks"]
  cmgen["<b>Genre context menu</b><br/>addAll-now, addAll-shuffle"]
  cmalb["<b>Album context menu</b><br/>favourite-add / -delete, add-now, add-shuffle,<br/>addAll-next, addAll-last"]
  cmart["<b>Artist context menu</b><br/>favourite-add / -delete, addAll-last, addAll-shuffle"]
  cmlpl["<b>Library playlist context menu</b><br/>add-now, add-shuffle, add-next, add-last,<br/>favourite-add / -delete"]
  cmbpl["<b>BluOS playlist context menu</b><br/>add-now, add-shuffle, add-next, add-last, delete"]
  cmsng["<b>Song context menu</b><br/>favourite-add / -delete, add-now, add-next, add-last"]
  cmbsng["<b>BluOS song context menu</b><br/>add-now, add-next, add-last"]
  act(["<b>URL to invoke</b><br/>/Add, /Load, /Delete, /AddFavourite, /DeleteFavourite"])

  top -->|"key=browseKey of a source"| src
  top -->|"key=browseKey of Playlists"| bpl
  top -->|"playURL of an input"| act
  src -->|"key=searchKey, q=text"| srch
  src -->|"key=browseKey of Genres"| gen
  src -->|"key=browseKey of Favourites<br/>(library only)"| fav
  src -->|"key=browseKey of Albums, Artists, Songs, Composers"| secs
  src -->|"key=browseKey of Playlists"| lpl
  gen -->|"key=browseKey of a genre"| genm
  genm -->|"key=browseKey of Albums, Artists, Songs, Composers"| secs
  secs -->|"key=browseKey of a section"| alb
  secs -->|"key=browseKey of a section"| arl
  secs -->|"key=browseKey of a section"| sng
  secs -->|"key=browseKey of a section"| col
  srch -->|"key=browseKey of Albums"| alb
  srch -->|"key=browseKey of Artists"| arl
  srch -->|"key=browseKey of Songs"| sng
  srch -->|"key=browseKey of Composers"| col
  fav -->|"key=browseKey of Albums"| alb
  fav -->|"key=browseKey of Artists"| arl
  fav -->|"key=browseKey of Songs"| sng
  fav -->|"key=browseKey of Playlists"| lpl
  arl -->|"key=browseKey of an artist"| art
  col -->|"key=browseKey of a composer"| com
  art -->|"key=browseKey of Albums"| alb
  art -->|"key=browseKey of Songs"| sng
  com -->|"key=browseKey of Albums"| alb
  com -->|"key=browseKey of Songs"| sng
  alb -->|"key=browseKey of an album"| albt
  lpl -->|"key=browseKey of a playlist"| plt
  bpl -->|"key=browseKey of a playlist"| plt
  alb -->|"key=nextKey"| alb
  arl -->|"key=nextKey"| arl
  col -->|"key=nextKey"| col
  sng -->|"key=nextKey"| sng
  plt -->|"key=nextKey"| plt
  gen -->|"key=contextMenuKey of a genre"| cmgen
  alb -->|"key=contextMenuKey of an album"| cmalb
  arl -->|"key=contextMenuKey of an artist"| cmart
  lpl -->|"key=contextMenuKey of a playlist"| cmlpl
  bpl -->|"key=contextMenuKey of a playlist"| cmbpl
  albt -->|"key=contextMenuKey of a track"| cmsng
  plt -->|"key=contextMenuKey of a track<br/>(library playlist)"| cmsng
  plt -->|"key=contextMenuKey of a track<br/>(BluOS playlist)"| cmbsng
  sng -->|"key=contextMenuKey of a song"| cmsng
  alb -->|"playURL of an album"| act
  lpl -->|"playURL of a playlist"| act
  bpl -->|"playURL of a playlist"| act
  albt -->|"playURL of the album;<br/>playURL, autoplayURL of a track"| act
  plt -->|"playURL of the playlist;<br/>playURL, autoplayURL of a track"| act
  sng -->|"playURL, autoplayURL of a song<br/>(in a section: playURL only)"| act
  cmgen -->|actionURL| act
  cmalb -->|actionURL| act
  cmart -->|actionURL| act
  cmlpl -->|actionURL| act
  cmbpl -->|actionURL| act
  cmsng -->|actionURL| act
  cmbsng -->|actionURL| act
```

- **Section list:** sections by the first character: `#` (digits, signs), `A`–`Z`, one section per letter of another script (e.g. `Д`, `Μ`); only sections with entries. No other grouping (decades: `/library/v1/Albums`, not `/Browse`).
- **Album, Playlist:** there is no album or playlist answer of its own: the `browseKey` answers the tracks, the root's `playURL` plays all of them (`/Add` for an album, `/Load` for a playlist). Album details (year, format, discs) come from `/library/v1/Songs`.
- **Song list:** songs have no `browseKey` (no link to their album); in a section they have no `autoplayURL` and no `duration` either.
- **Favourites:** a context menu offers `favourite-add` or `favourite-delete` by the current state; the album list of an artist menu has no favourite state (always `favourite-add`).
