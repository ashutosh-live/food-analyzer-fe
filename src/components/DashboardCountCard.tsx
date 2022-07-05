import ImageLoader from './ImageLoader';

type DashboardCountCardProps = {
  cardType: string;
  cardLabel: string;
  cardIcon: string;
  cardScore: number;
  active: string;
  handleScoreClick: VoidFunction;
  //cardProgress: string | number;
};
const DashboardCountCard = ({
  cardType,
  cardLabel,
  cardIcon,
  //cardProgress,
  cardScore,
  active,
  handleScoreClick,
}: DashboardCountCardProps) => (
  <div
    className={`blockSection ${active} ${cardType}`}
    onClick={handleScoreClick}
    aria-hidden
  >
    <div className="block-first">
      <div className="iconSet">
        <ImageLoader className="imgFirst img-fluid" name={cardIcon} />
      </div>
      {/* <div className="count">
          <span>
            <ImageLoader
              className="imgFirst img-fluid"
              name={`${cardProgress < 50 ? 'down' : 'up'}-arrow.svg`}
            />
          </span>
          <label className={cardProgress < 50 ? 'warn' : ''}>
            {cardProgress}%
          </label>
        </div> */}
      <div className="blockHead">
        <span>{cardLabel}</span>
        <h2>{cardScore}</h2>
      </div>
    </div>
  </div>
);
export default DashboardCountCard;
