import format from 'date-fns/format';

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
      <div>{date ? format(date, dateFormat || '') : 'N/A'}</div>
    </div>
  </div>
);

export default UserDateCell;
