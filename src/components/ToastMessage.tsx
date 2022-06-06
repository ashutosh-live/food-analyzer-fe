import { useState } from "react";
import ImageLoader from "./ImageLoader";

const ToastMessage = ({
    action = '',
    message = '',
}) => {
    if (!action || action === '') return <div />;

    const [showToast, setShowToast] = useState(true);
    return (
        <>
         {showToast ? 
            <div className={`messagePopup ${action}Message showMessage`}>
                <div className="popContent">
                    <ImageLoader name={`${action}-white.svg`} className="tickIcon" />
                    <span>{message}</span>
                    <a className="closePop" onClick={() => setShowToast(false)}>
                        <ImageLoader name="cross-white.svg" />
                    </a>
                </div>
            </div>
            : null }
        </>
    );
};

export default ToastMessage;
