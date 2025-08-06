import React from 'react';

// Define icons for different step types for a better visual experience
const icons = {
    travel: '🚗',
    spot: '📍',
    break: '☕',
    accommodation: '🏨',
    restaurant: '🍴',
    cuisine: '🍲',
};

// This component renders the entire schedule
const TripSchedule = ({ schedule }) => {
    // Handle cases where schedule is not yet loaded or is not a valid object
    if (!schedule || typeof schedule !== 'object' || !schedule.itinerary) {
        // You can show a loading indicator here or a message
        return (
            <div className="schedule-container">
                <h2>Your Custom Itinerary</h2>
                <p>Generating your itinerary...</p>
            </div>
        );
    }
    
    // Handle specific errors sent from the backend
    if (schedule.error) {
        return <div className="error-message">Error: {schedule.error}</div>;
    }

    return (
        <div className="schedule-container">
            <h2>Your Custom Itinerary</h2>
            {schedule.itinerary.map((day) => (
                <div key={day.day} className="day-container">
                    <h3>Day {day.day}</h3>
                    <div className="steps-timeline">
                        {day.steps.map((step, index) => (
                            <div key={index} className="step-card">
                                <div className="step-icon">{icons[step.type] || '•'}</div>
                                <div className="step-details">
                                    {/* Helper component to render each step type differently */}
                                    <StepRenderer step={step} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

// This helper component uses a switch statement to render the correct UI for each step type
const StepRenderer = ({ step }) => {
    switch (step.type) {
        case 'travel':
            return (
                <div>
                    <strong>Travel from {step.from} to {step.to}</strong>
                    <p>Time: {step.options[0].depart_time} - {step.options[0].arrival_time}</p>
                    {step.options.map((opt, i) => (
                        <span key={i} className="option-tag">
                            {opt.mode} ({opt.time}, approx. {opt.cost})
                        </span>
                    ))}
                </div>
            );
        case 'spot':
            return (
                <div>
                    <strong>Visit: {step.name}</strong>
                    <p>Time: {step.arrival_time} - {step.depart_time}</p>
                    <p className="reason"><em>"{step.reason}"</em></p>
                </div>
            );
        case 'break':
            return (
                <div>
                    <strong>Break: {step.activity}</strong>
                    <p>Time: {step.arrival_time} - {step.depart_time} ({step.duration})</p>
                </div>
            );
        case 'cuisine':
             return (
                <div>
                    <strong>Local Dish: {step.dish}</strong>
                    <p>Origin: {step.origin} | Recommended for: {step.time_to_consume}</p>
                </div>
            );
        case 'accommodation':
            return (
                <div>
                    <strong>Check-in to your Accommodation</strong>
                     <p>Arrival Time: {step.options[0].arrival_time}</p>
                     <div className="options-list">
                        <strong>Suggestions:</strong>
                        <ul>
                            {step.options.map((opt, i) => (
                                <li key={i}>{opt.name} - {opt.price_range}, {opt.rating} ⭐</li>
                            ))}
                        </ul>
                    </div>
                </div>
            );
        case 'restaurant':
            return (
                 <div>
                    <strong>Dine at: {step.options[0].name}</strong>
                     <p>Time: {step.options[0].arrival_time} - {step.options[0].depart_time}</p>
                     <div className="options-list">
                         <strong>Cuisines: </strong>
                         {step.options[0].cuisines_served.map((c, i) => <span key={i} className="option-tag">{c}</span>)}
                    </div>
                </div>
            );
        default:
            return <p>Unknown step in itinerary.</p>;
    }
};

export default TripSchedule;