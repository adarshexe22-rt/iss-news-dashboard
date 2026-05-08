import { useState, useEffect, useCallback, useRef } from 'react';
import { getISSLocation, getAstronauts } from '../api/iss';
import { getNearestLocation } from '../api/geocode';
import { calculateSpeed } from '../utils/haversine';
import { saveToStorage, getFromStorage } from '../utils/storage';

export const useISS = () => {
  const [position, setPosition] = useState(null);
  const [history, setHistory] = useState([]);
  const [speedHistory, setSpeedHistory] = useState([]);
  const [astronauts, setAstronauts] = useState(null);
  const [nearestLocation, setNearestLocation] = useState('Loading...');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const prevPositionRef = useRef(null);

  const fetchAstronauts = async () => {
    try {
      const data = await getAstronauts();
      setAstronauts(data);
    } catch (err) {
      console.error('Failed to fetch astronauts', err);
    }
  };

  const fetchLocation = useCallback(async () => {
    try {
      const data = await getISSLocation();
      const newPos = { ...data, id: Date.now() };
      
      let currentSpeed = 0;
      if (prevPositionRef.current) {
        currentSpeed = calculateSpeed(
          prevPositionRef.current.latitude,
          prevPositionRef.current.longitude,
          prevPositionRef.current.timestamp,
          newPos.latitude,
          newPos.longitude,
          newPos.timestamp
        );
      }
      
      newPos.speed = currentSpeed || 27500; // rough default if 0
      
      setPosition(newPos);
      prevPositionRef.current = newPos;
      
      setHistory(prev => {
        const updated = [...prev, newPos].slice(-15);
        return updated;
      });

      setSpeedHistory(prev => {
        const updated = [...prev, { time: new Date(newPos.timestamp * 1000).toLocaleTimeString(), speed: newPos.speed }].slice(-30);
        return updated;
      });

      const locationName = await getNearestLocation(newPos.latitude, newPos.longitude);
      setNearestLocation(locationName);
      
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch ISS location');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAstronauts();
    fetchLocation();
    
    const interval = setInterval(() => {
      fetchLocation();
    }, 15000); // 15 seconds
    
    return () => clearInterval(interval);
  }, [fetchLocation]);

  return {
    position,
    history,
    speedHistory,
    astronauts,
    nearestLocation,
    loading,
    error,
    refresh: fetchLocation
  };
};
