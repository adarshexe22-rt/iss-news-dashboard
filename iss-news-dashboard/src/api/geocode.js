import axios from 'axios';

export const getNearestLocation = async (lat, lon) => {
  try {
    const res = await axios.get(`https://nominatim.openstreetmap.org/reverse`, {
      params: {
        format: 'json',
        lat,
        lon,
        zoom: 3,
      }
    });
    if (res.data && res.data.name) {
      return res.data.name;
    }
    if (res.data && res.data.address) {
      const addr = res.data.address;
      return addr.country || addr.state || addr.ocean || "Ocean / Unknown Area";
    }
    return "Ocean / Unknown Area";
  } catch (err) {
    return "Ocean / Unknown Area";
  }
};
