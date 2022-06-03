import { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { useAppDispatch } from '../hooks';
import { removeNotification } from '../slices/toast';

const ToastNotification = () => {
  const dispatch = useAppDispatch();
  const [toast, setToast] = useState((state) => state.toast);
  useEffect(() => {
    dispatch(removeNotification());
  });
  toast.dismiss();
  toast[`{toast.toastClass}`](toast.data);
  return (
    <div>
      <ToastContainer className="" autoClose={7000} />
    </div>
  );
};
export default ToastNotification;
