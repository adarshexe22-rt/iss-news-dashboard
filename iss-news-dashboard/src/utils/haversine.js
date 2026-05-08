export function calculateSpeed(lat1, lon1, time1, lat2, lon2, time2) {
  if (!lat1 || !lon1 || !time1 || !lat2 || !lon2 || !time2) return 0;
  
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1); 
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2)
    ; 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const distance = R * c; // Distance in km
  
  // time is in seconds
  const timeDiffHours = Math.abs(time2 - time1) / 3600; 
  if (timeDiffHours === 0) return 0;
  
  return distance / timeDiffHours;
}

function deg2rad(deg) {
  return deg * (Math.PI/180);
}
