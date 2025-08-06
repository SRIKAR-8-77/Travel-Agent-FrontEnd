import React, { useState } from 'react';
import tripService from '../api/tripService';

const LocalInfo = ({ localInfo, selectedPlace, preferences, setSchedule, setStep, setLoading, setError }) => {
    const [selectedAttractions, setSelectedAttractions] = useState([]);
    const [selectedCuisines, setSelectedCuisines] = useState([]);

    const handleAttractionToggle = (attraction) => {
        setSelectedAttractions((prev) =>
            prev.some(item => item.name === attraction.name)
                ? prev.filter((item) => item.name !== attraction.name)
                : [...prev, attraction]
        );
    };

    const handleCuisineToggle = (cuisine) => {
        setSelectedCuisines((prev) =>
             prev.some(item => item.dish === cuisine.dish)
                ? prev.filter((item) => item.dish !== cuisine.dish)
                : [...prev, cuisine]
        );
    };

    const handleGenerateSchedule = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await tripService.getSchedule(preferences, selectedPlace, selectedAttractions, selectedCuisines);
            setSchedule(response.data.formatted);
            setStep(4);
        } catch (err) {
            setError('Failed to generate the schedule. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="local-info-container">
            <h2>Explore {selectedPlace}</h2>
            <p>Select the attractions and cuisines you'd like to include in your trip.</p>
            <div className="selections">
                <div className="attractions">
                    <h3>Top Attractions</h3>
                    {localInfo.top_attractions.map((attr, i) => (
                        <div key={i} className="checkbox-item">
                            <input
                                type="checkbox"
                                id={`attr-${i}`}
                                onChange={() => handleAttractionToggle(attr)}
                            />
                            <label htmlFor={`attr-${i}`}>{attr.name} - <em>{attr.why_visit}</em></label>
                        </div>
                    ))}
                </div>
                <div className="cuisines">
                    <h3>Local Cuisines</h3>
                    {localInfo.local_cuisine.map((cui, i) => (
                        <div key={i} className="checkbox-item">
                            <input
                                type="checkbox"
                                id={`cui-${i}`}
                                onChange={() => handleCuisineToggle(cui)}
                            />
                            <label htmlFor={`cui-${i}`}>{cui.dish} - <em>{cui.description}</em></label>
                        </div>
                    ))}
                </div>
            </div>
            <button onClick={handleGenerateSchedule} disabled={selectedAttractions.length === 0}>
                Generate My Itinerary
            </button>
        </div>
    );
};

export default LocalInfo;