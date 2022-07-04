import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getUserProfile, getRolesList } from '../../slices/user';
import Profile from './Profile';

const UserWrapper = () => {
  // useEffect(() => {
  //   dispatch(getUserProfile(userId));
  //   dispatch(getRolesList());
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [userId > 0]);
  // const userDetails = useAppSelector((state) =>
  //   isProfile ? state.auth.userDetails : state.user.userDetails
  // );
  // return (
  //   <Profile
  //     // ref={profileRef}
  //     userDetails={userDetails}
  //   />
  // );
};

export default UserWrapper;
