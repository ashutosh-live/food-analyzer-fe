import format from 'date-fns/format';

import ImageLoader from '../ImageLoader';
import { IMAGE_CATEGORY } from '../../utils/types';
import type { UserDateCellProps } from '../../utils/types';

const UserDateCell: UserDateCellProps = ({
  cellData: { avatar, label, date },
  dateFormat,
}) => (
  <div className="userSec">
    {label ? (
      <>
        <span>
          <ImageLoader
            name={avatar ? avatar : 'no-image.png'}
            category={IMAGE_CATEGORY.AVATAR64}
          />
        </span>
        <label>
          <h3>{label}</h3>
          {date && <p>{format(+date, dateFormat)}</p>}
        </label>
      </>
    ) : (
      <span className="no-data-col">N/A</span>
    )}
  </div>
);

export default UserDateCell;
