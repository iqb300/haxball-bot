var room = HBInit({
  roomName: "x3",
  maxPlayers: 12,
  public: true,
  noPlayer: true
});

room.onPlayerChat = function(player, message) {
  if (message === "!59396175") {
    room.setPlayerAdmin(player.id, true);
    room.sendAnnouncement(player.name + " ahora es admin.");
    return false;
  }
};