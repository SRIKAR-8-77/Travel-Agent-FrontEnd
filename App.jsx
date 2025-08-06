import { useState } from 'react';
import './App.css';
import PreferencesForm from './components/01-PreferencesForm';
import PlaceSuggestions from './components/02-PlaceSuggestions';
import LocalInfo from './components/03-LocalInfo';
import TripSchedule from './components/04-TripSchedule';

function App() {
    const [step, setStep] = useState(1); // Manages which component to show
    const [preferences, setPreferences] = useState(null);
    const [places, setPlaces] = useState([]);
    const [selectedPlace, setSelectedPlace] = useState('');
    const [localInfo, setLocalInfo] = useState(null);
    const [schedule, setSchedule] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleReset = () => {
        setStep(1);
        setPreferences(null);
        setPlaces([]);
        setSelectedPlace('');
        setLocalInfo(null);
        setSchedule('');
        setError('');
    };

    return (
        <div className="container">
            <header>
                <h1>AI Trip Planner 🇮🇳</h1>
                <p>Your personalized Indian travel itinerary generator</p>
            </header>
            <main>
                {error && <div className="error-message">Error: {error}</div>}
                {loading && <div className="loader"></div>}

                {!loading && (
                    <>
                        {step === 1 && (
                            <PreferencesForm
                                setPreferences={setPreferences}
                                setPlaces={setPlaces}
                                setStep={setStep}
                                setLoading={setLoading}
                                setError={setError}
                            />
                        )}
                        {step === 2 && (
                            <PlaceSuggestions
                                places={places}
                                preferences={preferences}
                                setSelectedPlace={setSelectedPlace}
                                setLocalInfo={setLocalInfo}
                                setStep={setStep}
                                setLoading={setLoading}
                                setError={setError}
                            />
                        )}
                        {step === 3 && (
                            <LocalInfo
                                localInfo={localInfo}
                                selectedPlace={selectedPlace}
                                preferences={preferences}
                                setSchedule={setSchedule}
                                setStep={setStep}
                                setLoading={setLoading}
                                setError={setError}
                            />
                        )}
                        {step === 4 && <TripSchedule schedule={schedule} />}
                    </>
                )}
            </main>
            <footer>
                <button onClick={handleReset} className="reset-button">
                    Start Over
                </button>
            </footer>
        </div>
    );
}

export default App;