import React, { useState } from 'react';
import tripService from '../api/tripService';

const PreferencesForm = ({ setPreferences, setPlaces, setStep, setLoading, setError }) => {
    const [formData, setFormData] = useState({
        travel_type: 'Adventure',
        budget_range: [10000, 20000],
        no_of_people: 2,
        group_type: 'Friends',
        duration: 5,
        interests: 'Mountains, Hiking, Local Culture',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const finalPreferences = {
                ...formData,
                no_of_people: parseInt(formData.no_of_people),
                duration: parseInt(formData.duration),
            };
            setPreferences(finalPreferences);
            const response = await tripService.generatePlaces(finalPreferences);
            setPlaces(response.data.places);
            setStep(2);
        } catch (err) {
            setError('Failed to fetch suggestions. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-container">
            <h2>Tell us your travel preferences</h2>
            <form onSubmit={handleSubmit}>
                <label>Travel Type:</label>
                <input name="travel_type" value={formData.travel_type} onChange={handleChange} required />

                <label>Number of People:</label>
                <input type="number" name="no_of_people" value={formData.no_of_people} onChange={handleChange} required />

                <label>Group Type (Friends, Family, Solo):</label>
                <input name="group_type" value={formData.group_type} onChange={handleChange} required />

                <label>Duration (in days):</label>
                <input type="number" name="duration" value={formData.duration} onChange={handleChange} required />

                <label>Interests (comma-separated):</label>
                <textarea name="interests" value={formData.interests} onChange={handleChange} required />

                <button type="submit">Find Destinations</button>
            </form>
        </div>
    );
};

export default PreferencesForm;