import React from "react";
import "../css/WarningMessage.css";

const WarningMessage = ({ message, onClose }) => {
    return (
        <div className="warningOverlay">

            <div className="warningBox">

                <div className="warningTitle">
                    Warning
                </div>

                <div className="warningMessage">
                    {message}
                </div>

                <button
                    className="warningCloseBtn"
                    onClick={onClose}
                >
                    Close
                </button>

            </div>
        
        </div>
    );
};

export default WarningMessage;