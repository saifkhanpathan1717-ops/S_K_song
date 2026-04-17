import List  "mo:core/List";
import Map   "mo:core/Map";
import Set   "mo:core/Set";
import Types "types/music";
import MusicApi "mixins/music-api";

actor {
  let songs     : List.List<Types.Song>     = List.empty();
  let playlists : List.List<Types.Playlist> = List.empty();
  let favorites : Map.Map<Types.UserId, Set.Set<Types.SongId>> = Map.empty();
  let users     : Map.Map<Types.UserId, Types.User>            = Map.empty();

  let nextSongId     = { var value : Nat = 0 };
  let nextPlaylistId = { var value : Nat = 0 };

  include MusicApi(songs, playlists, favorites, users, nextSongId, nextPlaylistId);
};
