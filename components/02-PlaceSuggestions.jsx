import React from 'react';
import tripService from '../api/tripService';

const PlaceSuggestions = ({ places, preferences, setSelectedPlace, setLocalInfo, setStep, setLoading, setError }) => {

    const handleSelectPlace = async (place) => {
        setLoading(true);
        setError('');
        try {
            setSelectedPlace(place);
            const response = await tripService.getLocalInfo(preferences, place);
            setLocalInfo(response.data.formatted);
            setStep(3);
        } catch (err) {
            setError('Failed to fetch local details. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="suggestions-container">
            <h2>Here are some destinations for you:</h2>
            <div className="places-list">
                {places.map((p, index) => (
                    <div key={index} className="place-card">
                        <h3>{p.place}</h3>
                        <p>{p.reason}</p>
                        <button onClick={() => handleSelectPlace(p.place)}>
                            Explore {p.place}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PlaceSuggestions;