import Common "common";

module {
  public type SongId    = Common.SongId;
  public type PlaylistId = Common.PlaylistId;
  public type UserId    = Common.UserId;
  public type Timestamp = Common.Timestamp;

  // ── Music Library ────────────────────────────────────────────────────────

  public type Song = {
    id        : SongId;
    title     : Text;
    artist    : Text;
    album     : Text;
    genre     : Text;
    duration  : Nat;   // seconds
    audioUrl  : Text;
    coverUrl  : Text;
  };

  // ── Playlists ────────────────────────────────────────────────────────────

  public type Playlist = {
    id          : PlaylistId;
    name        : Text;
    description : Text;
    ownerId     : UserId;
    songIds     : [SongId];
    createdAt   : Timestamp;
  };

  // ── Favorites ────────────────────────────────────────────────────────────

  public type FavoriteEntry = {
    userId : UserId;
    songId : SongId;
  };

  // ── User Profile ─────────────────────────────────────────────────────────

  public type User = {
    principal : UserId;
    username  : Text;
    createdAt : Timestamp;
  };
};
