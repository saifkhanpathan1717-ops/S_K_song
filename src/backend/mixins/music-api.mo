import List    "mo:core/List";
import Map     "mo:core/Map";
import Set     "mo:core/Set";
import Types   "../types/music";
import MusicLib "../lib/music";

mixin (
  songs          : List.List<Types.Song>,
  playlists      : List.List<Types.Playlist>,
  favorites      : Map.Map<Types.UserId, Set.Set<Types.SongId>>,
  users          : Map.Map<Types.UserId, Types.User>,
  nextSongId     : { var value : Nat },
  nextPlaylistId : { var value : Nat },
) {

  // ── Init: seed songs on first call if empty ───────────────────────────────

  MusicLib.seedSongs(songs, nextSongId);

  // ── Music Library ─────────────────────────────────────────────────────────

  public query func getAllSongs() : async [Types.Song] {
    MusicLib.getAllSongs(songs)
  };

  public query func getSongById(id : Types.SongId) : async ?Types.Song {
    MusicLib.getSongById(songs, id)
  };

  public query func searchSongs(term : Text) : async [Types.Song] {
    MusicLib.searchSongs(songs, term)
  };

  public query func filterByGenre(genre : Text) : async [Types.Song] {
    MusicLib.filterByGenre(songs, genre)
  };

  // ── Playlists ─────────────────────────────────────────────────────────────

  public shared ({ caller }) func createPlaylist(name : Text, description : Text) : async Types.Playlist {
    MusicLib.createPlaylist(playlists, nextPlaylistId, caller, name, description)
  };

  public shared ({ caller }) func deletePlaylist(id : Types.PlaylistId) : async Bool {
    MusicLib.deletePlaylist(playlists, caller, id)
  };

  public shared ({ caller }) func addSongToPlaylist(playlistId : Types.PlaylistId, songId : Types.SongId) : async Bool {
    MusicLib.addSongToPlaylist(playlists, caller, playlistId, songId)
  };

  public shared ({ caller }) func removeSongFromPlaylist(playlistId : Types.PlaylistId, songId : Types.SongId) : async Bool {
    MusicLib.removeSongFromPlaylist(playlists, caller, playlistId, songId)
  };

  public query func getMyPlaylists(owner : Types.UserId) : async [Types.Playlist] {
    MusicLib.getPlaylistsByUser(playlists, owner)
  };

  public query func getPlaylistById(id : Types.PlaylistId) : async ?Types.Playlist {
    MusicLib.getPlaylistById(playlists, id)
  };

  // ── Favorites ─────────────────────────────────────────────────────────────

  public shared ({ caller }) func favoriteSong(songId : Types.SongId) : async () {
    MusicLib.favoriteSong(favorites, caller, songId)
  };

  public shared ({ caller }) func unfavoriteSong(songId : Types.SongId) : async () {
    MusicLib.unfavoriteSong(favorites, caller, songId)
  };

  public query ({ caller }) func getMyFavorites() : async [Types.SongId] {
    MusicLib.getFavorites(favorites, caller)
  };

  // ── User Profile ──────────────────────────────────────────────────────────

  public shared ({ caller }) func getOrCreateUser() : async Types.User {
    MusicLib.getOrCreateUser(users, caller)
  };

  public query ({ caller }) func getMe() : async ?Types.User {
    MusicLib.getUser(users, caller)
  };
};
