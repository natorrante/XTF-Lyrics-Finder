import React from 'react';
import { AlertCircle, WifiOff, Key } from 'lucide-react';
import './ErrorAlert.css';

const ErrorAlert = ({ type, message }) => {
    const getIcon = () => {
        switch (type) {
            case 'API_KEY_INVALID':
                return <Key size={24} />;
            case 'NETWORK_ERROR':
            case 'OFFLINE':
                return <WifiOff size={24} />;
            default:
                return <AlertCircle size={24} />;
        }
    };

    const getTitle = () => {
        switch (type) {
            case 'API_KEY_INVALID':
                return 'Error de API Key';
            case 'NETWORK_ERROR':
                return 'Error de Conexión';
            case 'OFFLINE':
                return 'Sin Conexión';
            default:
                return 'Ocurrió un Error';
        }
    };

    return (
        <div className={`error-alert fade-in ${type === 'OFFLINE' ? 'offline' : ''}`}>
            <div className="error-icon">{getIcon()}</div>
            <div className="error-content">
                <h4 className="error-title">{getTitle()}</h4>
                <p className="error-message">{message}</p>
            </div>
        </div>
    );
};

export default ErrorAlert;
