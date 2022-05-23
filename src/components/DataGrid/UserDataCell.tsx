import moment from 'moment';

import ImageLoader from '../ImageLoader';
import { IMAGE_CATEGORY, GridCell } from '../../utils/types';

type UserDateCell = {
  cellData: GridCell;
};

const UserDateCell = ({
  cellData: { avatar, label, date, dateFormat },
}: UserDateCell) => (
  <div className="userSec">
    <span>
      <ImageLoader name={avatar} category={IMAGE_CATEGORY.AVATAR128} />
    </span>
    <div>
      <div>{label}</div>
      <div>{moment(date).format(dateFormat)}</div>
    </div>
  </div>
);

export default UserDateCell;
