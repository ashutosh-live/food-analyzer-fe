import { useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { useAppDispatch, useAppSelector } from '../hooks';
import { removeNotification } from '../slices/toast';

const ToastNotification = () => {
  const toastState = useAppSelector((state) => state.toast.toastState);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (toastState.toastType === 'notify') {
      toast.success(toastState.data.message, {
        onClose: () => dispatch(removeNotification()),
      });
    }
  }, [dispatch, toastState]);

  return (
    <div>
      <ToastContainer className="" autoClose={5000} />
    </div>
  );
};
export default ToastNotification;
