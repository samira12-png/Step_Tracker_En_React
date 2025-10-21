import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'; // Fichier CSS personnalisé

const StepTracker = () => {
  const [steps, setSteps] = useState('');
  const [results, setResults] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const calculateStats = () => {
    // Validation des saisies
    if (steps === '' || steps < 0) {
      alert('Veuillez entrer un nombre de pas valide (positif)');
      return;
    }

    setIsCalculating(true);
    
    // Simulation d'un délai de calcul pour l'animation
    setTimeout(() => {
      const stepsNumber = parseInt(steps);
      
      // Calcul des statistiques
      const distance = (stepsNumber * 0.78) / 1000; // en km
      const calories = stepsNumber * 0.04; // en kcal
      const duration = stepsNumber / 100; // en minutes
      
      // Détermination du niveau d'activité
      let activityLevel;
      let activityIcon;
      if (stepsNumber < 5000) {
        activityLevel = 'Sédentaire';
        activityIcon = '🛋️';
      } else if (stepsNumber < 10000) {
        activityLevel = 'Actif';
        activityIcon = '🚶';
      } else {
        activityLevel = 'Très actif';
        activityIcon = '🏃';
      }

      // Calcul du pourcentage de l'objectif (10 000 pas)
      const goalPercentage = Math.min((stepsNumber / 10000) * 100, 100);

      // Détermination de la couleur de la barre de progression
      let progressColor;
      if (stepsNumber < 5000) {
        progressColor = 'danger';
      } else if (stepsNumber < 10000) {
        progressColor = 'warning';
      } else {
        progressColor = 'success';
      }

      setResults({
        distance: distance.toFixed(2),
        calories: calories.toFixed(1),
        duration: duration.toFixed(1),
        activityLevel,
        activityIcon,
        goalPercentage,
        progressColor,
        steps: stepsNumber
      });
      
      setIsCalculating(false);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      calculateStats();
    }
  };

  return (
    <div className="step-tracker-container position-relative d-flex justify-content-center align-items-center vh-100">
      <div className="background-animation">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
      </div>
      
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            {/* En-tête avec animation */}
            <div className="text-center mb-5">
              <div className="app-header animated-fade-in">
                <h1 className="app-title">StepTracker</h1>
                <p className="app-subtitle">Suivi des pas</p>
                <div className="header-icon">👣</div>
              </div>
            </div>
            
            {/* Formulaire de saisie */}
            <div className="card custom-card input-card animated-slide-up">
              <div className="card-body">
                <div className="mb-3">
                  <label htmlFor="stepsInput" className="form-label input-label">
                    Entrez le nombre de pas effectués :
                  </label>
                  <div className="input-group custom-input-group">
                    <input
                      type="number"
                      className="form-control custom-input"
                      id="stepsInput"
                      value={steps}
                      onChange={(e) => setSteps(e.target.value)}
                      onKeyPress={handleKeyPress}
                      min="0"
                      placeholder="Ex: 10000"
                    />
                    <button 
                      className="btn custom-btn calculate-btn" 
                      type="button"
                      onClick={calculateStats}
                      disabled={isCalculating}
                    >
                      {isCalculating ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Calcul...
                        </>
                      ) : (
                        'Calculer'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Affichage des résultats */}
            {results && (
              <div className="results-container animated-fade-in">
                {/* Cartes de statistiques */}
                <div className="row mb-4">
                  <div className="col-md-6 col-lg-3 mb-3">
                    <div className="card custom-card stats-card distance-card animated-card">
                      <div className="card-body text-center">
                        <div className="stats-icon">📏</div>
                        <h5 className="card-title stats-title">Distance</h5>
                        <p className="card-text stats-value">{results.distance} km</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 col-lg-3 mb-3">
                    <div className="card custom-card stats-card calories-card animated-card">
                      <div className="card-body text-center">
                        <div className="stats-icon">🔥</div>
                        <h5 className="card-title stats-title">Calories brûlées</h5>
                        <p className="card-text stats-value">{results.calories} kcal</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 col-lg-3 mb-3">
                    <div className="card custom-card stats-card duration-card animated-card">
                      <div className="card-body text-center">
                        <div className="stats-icon">⏱️</div>
                        <h5 className="card-title stats-title">Durée estimée</h5>
                        <p className="card-text stats-value">{results.duration} min</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 col-lg-3 mb-3">
                    <div className="card custom-card stats-card activity-card animated-card">
                      <div className="card-body text-center">
                        <div className="stats-icon">{results.activityIcon}</div>
                        <h5 className="card-title stats-title">Niveau d'activité</h5>
                        <p className="card-text stats-value">{results.activityLevel}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Barre de progression */}
                <div className="card custom-card progress-card animated-card">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="card-title mb-0">Objectif : 10 000 pas</h5>
                      <span className="steps-badge">{results.steps.toLocaleString()} pas</span>
                    </div>
                    <div className="progress custom-progress mb-2">
                      <div 
                        className={`progress-bar custom-progress-bar bg-${results.progressColor}`}
                        role="progressbar"
                        style={{ width: `${results.goalPercentage}%` }}
                        aria-valuenow={results.goalPercentage}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      >
                        {results.goalPercentage.toFixed(0)}%
                      </div>
                    </div>
                    <div className="progress-labels d-flex justify-content-between">
                      <small>0</small>
                      <small>5 000</small>
                      <small>10 000</small>
                    </div>
                  </div>
                </div>

                {/* Message de félicitations */}
                {results.steps >= 10000 && (
                  <div className="card custom-card celebration-card animated-bounce">
                    <div className="card-body text-center">
                      <div className="celebration-icon">🎉</div>
                      <h5 className="celebration-title">Félicitations !</h5>
                      <p className="celebration-text">Vous avez atteint votre objectif quotidien !</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepTracker;