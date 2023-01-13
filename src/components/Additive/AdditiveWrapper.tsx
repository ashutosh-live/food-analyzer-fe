import { useParams } from 'react-router-dom';
import AdditiveDetail from './AdditiveDetail';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { useEffect } from 'react';

import {
  getReplacementGridData,
  getSynonyms,
  getTabPropsValues,
  getLanguagesLookUp,
  searchPlantsReplacementSuggestion,
  getReplacementGroupGridData,
  getProductCategoriesLookUp,
  getFoodCategoriesLookUp,
} from '../../slices/additiveDetail';
import PlantReplacement from './PlantReplacement';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import AdditiveSynonyms from './AdditiveSynonyms';
import AdditiveLog from './AdditiveLog';
import { ADDITIVE_LOG_PERMISSION } from '../../utils/constants';
import PriorReplacements from './PriorReplacements';
import ReplacementGroups from './ReplacementGroups';

const AdditiveWrapper = () => {
  const dispatch = useAppDispatch();
  const additiveId = +(useParams().additiveId || 0);
  useEffect(() => {
    (async () => {
      dispatch(showOverlay());
      dispatch(getTabPropsValues('additiveDetail', additiveId));
      await dispatch(getSynonyms(additiveId));
      await dispatch(getReplacementGridData(additiveId));
      await dispatch(searchPlantsReplacementSuggestion(additiveId, {}));
      await dispatch(getReplacementGroupGridData(additiveId));
      dispatch(hideOverlay());
      dispatch(getLanguagesLookUp());
      dispatch(getProductCategoriesLookUp());
      dispatch(getFoodCategoriesLookUp());
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additiveId]);
  const { additiveFunctionality } = useAppSelector(
    (state) => state.additiveDetail
  );
  const authRoles = useAppSelector((state) => state.auth.authRolesLabel);

  return (
    <section className="middle-wrapper">
      <div className="container-fluid">
        <AdditiveDetail additiveId={additiveId} />
        <AdditiveSynonyms additiveId={additiveId} />
        <PlantReplacement
          additiveId={additiveId}
          functionality={additiveFunctionality}
        />
        <PriorReplacements additiveId={additiveId} />
        <ReplacementGroups additiveId={additiveId} functionality={additiveFunctionality}/>
        {ADDITIVE_LOG_PERMISSION.some((v) => authRoles?.includes(v)) && (
          <AdditiveLog additiveId={additiveId} />
        )}
      </div>
    </section>
  );
};

export default AdditiveWrapper;
