// 静的経由地（例）
let waypoints = [
  { lat: 35.681236, lng: 139.767125 }, // A
  { lat: 35.689592, lng: 139.700413 }  // B
];

function getCurrentWaypoint() {
  return waypoints.length > 0 ? waypoints[0] : null;
}

function removeCurrentWaypoint() {
  waypoints.shift();
}
