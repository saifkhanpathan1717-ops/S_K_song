import Array     "mo:core/Array";
import List      "mo:core/List";
import Map       "mo:core/Map";
import Set       "mo:core/Set";
import Time      "mo:core/Time";
import Text      "mo:core/Text";
import Principal "mo:core/Principal";
import Types     "../types/music";

module {

  // ── Seed data ────────────────────────────────────────────────────────────

  public func seedSongs(songs : List.List<Types.Song>, nextId : { var value : Nat }) {
    if (songs.size() > 0) return; // already seeded

    let samples : [(Text, Text, Text, Text, Nat, Text, Text)] = [
      // (title, artist, album, genre, duration, audioUrl, coverUrl)
      ("Blinding Lights",      "The Weeknd",     "After Hours",          "Pop",        200, "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",  "https://picsum.photos/seed/song1/300/300"),
      ("Levitating",           "Dua Lipa",        "Future Nostalgia",    "Pop",        203, "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",  "https://picsum.photos/seed/song2/300/300"),
      ("Stay",                 "The Kid LAROI",   "F*CK LOVE 3",         "Pop",        141, "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",  "https://picsum.photos/seed/song3/300/300"),
      ("Bohemian Rhapsody",    "Queen",           "A Night at the Opera","Rock",       355, "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",  "https://picsum.photos/seed/song4/300/300"),
      ("Hotel California",     "Eagles",          "Hotel California",    "Rock",       391, "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",  "https://picsum.photos/seed/song5/300/300"),
      ("Smells Like Teen Spirit","Nirvana",       "Nevermind",           "Rock",       301, "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",  "https://picsum.photos/seed/song6/300/300"),
      ("One More Time",        "Daft Punk",       "Discovery",           "Electronic", 320, "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",  "https://picsum.photos/seed/song7/300/300"),
      ("Strobe",               "deadmau5",        "For Lack of a Better Name","Electronic",601,"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3","https://picsum.photos/seed/song8/300/300"),
      ("HUMBLE.",              "Kendrick Lamar",  "DAMN.",               "Hip-Hop",    177, "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",  "https://picsum.photos/seed/song9/300/300"),
      ("God's Plan",           "Drake",           "Scorpion",            "Hip-Hop",    198, "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", "https://picsum.photos/seed/song10/300/300"),
      ("So What",              "Miles Davis",     "Kind of Blue",        "Jazz",       562, "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", "https://picsum.photos/seed/song11/300/300"),
      ("Take Five",            "Dave Brubeck",    "Time Out",            "Jazz",       324, "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3", "https://picsum.photos/seed/song12/300/300"),
    ];

    for ((title, artist, album, genre, duration, audioUrl, coverUrl) in samples.values()) {
      let song : Types.Song = {
        id       = nextId.value;
        title;
        artist;
        album;
        genre;
        duration;
        audioUrl;
        coverUrl;
      };
      songs.add(song);
      nextId.value += 1;
    };
  };

  // ── Music Library ────────────────────────────────────────────────────────

  public func getAllSongs(songs : List.List<Types.Song>) : [Types.Song] {
    songs.toArray()
  };

  public func getSongById(songs : List.List<Types.Song>, id : Types.SongId) : ?Types.Song {
    songs.find(func(s) { s.id == id })
  };

  public func searchSongs(songs : List.List<Types.Song>, term : Text) : [Types.Song] {
    let lower = term.toLower();
    songs.filter(func(s : Types.Song) : Bool {
      s.title.toLower().contains(#text lower) or
      s.artist.toLower().contains(#text lower) or
      s.album.toLower().contains(#text lower)
    }).toArray()
  };

  public func filterByGenre(songs : List.List<Types.Song>, genre : Text) : [Types.Song] {
    let lower = genre.toLower();
    songs.filter(func(s : Types.Song) : Bool {
      s.genre.toLower() == lower
    }).toArray()
  };

  // ── Playlists ────────────────────────────────────────────────────────────

  public func createPlaylist(
    playlists   : List.List<Types.Playlist>,
    nextId      : { var value : Nat },
    owner       : Types.UserId,
    name        : Text,
    description : Text,
  ) : Types.Playlist {
    let playlist : Types.Playlist = {
      id          = nextId.value;
      name;
      description;
      ownerId     = owner;
      songIds     = [];
      createdAt   = Time.now();
    };
    playlists.add(playlist);
    nextId.value += 1;
    playlist
  };

  public func deletePlaylist(
    playlists : List.List<Types.Playlist>,
    caller    : Types.UserId,
    id        : Types.PlaylistId,
  ) : Bool {
    let sizeBefore = playlists.size();
    let filtered = playlists.filter(func(p : Types.Playlist) : Bool {
      not (p.id == id and p.ownerId.equal(caller))
    });
    playlists.clear();
    playlists.append(filtered);
    playlists.size() < sizeBefore
  };

  public func addSongToPlaylist(
    playlists  : List.List<Types.Playlist>,
    caller     : Types.UserId,
    playlistId : Types.PlaylistId,
    songId     : Types.SongId,
  ) : Bool {
    var found = false;
    playlists.mapInPlace(func(p : Types.Playlist) : Types.Playlist {
      if (p.id == playlistId and p.ownerId.equal(caller)) {
        // only add if not already present
        let alreadyIn = p.songIds.any(func(sid) { sid == songId });
        if (not alreadyIn) {
          found := true;
          { p with songIds = p.songIds.concat([songId]) }
        } else {
          found := true;
          p
        }
      } else { p }
    });
    found
  };

  public func removeSongFromPlaylist(
    playlists  : List.List<Types.Playlist>,
    caller     : Types.UserId,
    playlistId : Types.PlaylistId,
    songId     : Types.SongId,
  ) : Bool {
    var found = false;
    playlists.mapInPlace(func(p : Types.Playlist) : Types.Playlist {
      if (p.id == playlistId and p.ownerId.equal(caller)) {
        found := true;
        { p with songIds = p.songIds.filter<Types.SongId>(func(sid) { sid != songId }) }
      } else { p }
    });
    found
  };

  public func getPlaylistsByUser(
    playlists : List.List<Types.Playlist>,
    owner     : Types.UserId,
  ) : [Types.Playlist] {
    playlists.filter(func(p : Types.Playlist) : Bool {
      p.ownerId.equal(owner)
    }).toArray()
  };

  public func getPlaylistById(
    playlists : List.List<Types.Playlist>,
    id        : Types.PlaylistId,
  ) : ?Types.Playlist {
    playlists.find(func(p) { p.id == id })
  };

  // ── Favorites ────────────────────────────────────────────────────────────

  public func favoriteSong(
    favorites : Map.Map<Types.UserId, Set.Set<Types.SongId>>,
    user      : Types.UserId,
    songId    : Types.SongId,
  ) {
    switch (favorites.get(user)) {
      case (?set) { set.add(songId) };
      case null   {
        let set = Set.empty<Types.SongId>();
        set.add(songId);
        favorites.add(user, set);
      };
    };
  };

  public func unfavoriteSong(
    favorites : Map.Map<Types.UserId, Set.Set<Types.SongId>>,
    user      : Types.UserId,
    songId    : Types.SongId,
  ) {
    switch (favorites.get(user)) {
      case (?set) { set.remove(songId) };
      case null   {};
    };
  };

  public func getFavorites(
    favorites : Map.Map<Types.UserId, Set.Set<Types.SongId>>,
    user      : Types.UserId,
  ) : [Types.SongId] {
    switch (favorites.get(user)) {
      case (?set) { set.toArray() };
      case null   { [] };
    };
  };

  // ── User Profile ─────────────────────────────────────────────────────────

  public func getOrCreateUser(
    users  : Map.Map<Types.UserId, Types.User>,
    caller : Types.UserId,
  ) : Types.User {
    switch (users.get(caller)) {
      case (?u) { u };
      case null {
        // Derive a short username from the principal text
        let txt = caller.toText();
        let username = if (txt.size() > 8) {
          Text.fromArray(txt.toArray().sliceToArray(0, 8)) # "..."
        } else { txt };
        let user : Types.User = {
          principal = caller;
          username;
          createdAt = Time.now();
        };
        users.add(caller, user);
        user
      };
    };
  };

  public func getUser(
    users  : Map.Map<Types.UserId, Types.User>,
    caller : Types.UserId,
  ) : ?Types.User {
    users.get(caller)
  };
};
