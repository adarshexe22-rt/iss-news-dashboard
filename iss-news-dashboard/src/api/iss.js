import axios from 'axios';

export const getISSLocation = async () => {
  const res = await axios.get('http://api.open-notify.org/iss-now.json');
  return {
    latitude: parseFloat(res.data.iss_position.latitude),
    longitude: parseFloat(res.data.iss_position.longitude),
    timestamp: res.data.timestamp,
  };
};

export const getAstronauts = async () => {
  const res = await axios.get('http://api.open-notify.org/astros.json');
  return {
    number: res.data.number,
    people: res.data.people,
  };
};
