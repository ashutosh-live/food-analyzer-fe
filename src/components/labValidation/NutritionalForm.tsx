import { useEffect, useState } from 'react';
import _ from 'underscore';
import Select from 'react-select';
import { NutritionalType } from '../../utils/types';
import { NUTRIONAL_SOURCE_LOOK_UP } from '../../utils/constants';

type NutritionalInfoProps = {
  nutritional: NutritionalType;
  updateFunc: (nutritionalObj: NutritionalType) => void;
};

const NutritionalForm = (props: NutritionalInfoProps) => {
  const emptyObj: NutritionalType = {
    calories: -1,
    proteins: -1,
    totalFat: -1,
    carbohydrates: -1,
    fiber: -1,
    sodium: -1,
    saturatedFats: -1,
    transFats: -1,
    sugar: -1,
    calcium: -1,
    iron: -1,
    potassium: -1,
    vitaminA: -1,
    vitaminC: -1,
    thiamin: -1,
    riboflavin: -1,
    niacin: -1,
    vitaminD: -1,
    vitaminB12: -1,
    nutritionalSource: -1,
    monounsaturatedFats: -1,
    polyunsaturatedFats: -1,
    cholesterol: -1,
    sugarAlcohols: -1,
    netCarbohydrates: -1,
    addedSugars: -1,
    nutriSourceLink: '',
  };

  const [nutritionalObj, setNutritionalObj] = useState(emptyObj);

  useEffect(() => {
    if (!_.isEmpty(props.nutritional)) {
      setNutritionalObj(props.nutritional);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // useEffect(() => {
  //   if (_.isEqual(nutritionalObj, emptyObj))
  //     setNutritionalObj(props.nutritional);
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [props]);

  useEffect(() => {
    props.updateFunc(nutritionalObj);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nutritionalObj]);

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    let value: any = parseFloat(event.currentTarget.value);

    if (isNaN(value)) {
      value = event.currentTarget.value;
    }

    setNutritionalObj({
      ...nutritionalObj,
      [event.currentTarget.name]: value,
    });
  };
  const handleStringChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setNutritionalObj({
      ...nutritionalObj,
      [event.currentTarget.name]: event.currentTarget.value,
    });
  };
  const handleSelectChange = (
    field: string,
    selectedOption: { value: number; label: string }
  ) => {
    setNutritionalObj({
      ...nutritionalObj,
      [field]: selectedOption.value,
    });
  };
  return (
    <div>
      <div className="tabsDetail-container">
        <ul className="tabsListing">
          <li>
            <label htmlFor="nutritionalSource">Source</label>
            <strong>
              <Select
                name="nutritionalSource"
                options={NUTRIONAL_SOURCE_LOOK_UP}
                onChange={(selectedOption) =>
                  handleSelectChange('nutritionalSource', selectedOption)
                }
                value={NUTRIONAL_SOURCE_LOOK_UP.filter(
                  (obj) => obj.value === nutritionalObj?.nutritionalSource
                )}
              />
            </strong>
          </li>
          <li>
            <label htmlFor="calories">Calories (Kcal/100G)</label>
            <span>
              <input
                name="calories"
                type="number"
                value={
                  +nutritionalObj.calories > -1 ? nutritionalObj.calories : ''
                }
                onChange={handleFormChange}
                readOnly={false}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="proteins">Proteins (g/100G)</label>
            <span>
              <input
                name="proteins"
                type="number"
                value={
                  +nutritionalObj.proteins > -1 ? nutritionalObj.proteins : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="carbohydrates">Carbohydrates (g/100G)</label>
            <span>
              <input
                name="carbohydrates"
                type="number"
                value={
                  +nutritionalObj.carbohydrates > -1
                    ? nutritionalObj.carbohydrates
                    : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="totalFat">Total Fat (g/100G)</label>
            <span>
              <input
                name="totalFat"
                type="number"
                value={
                  +nutritionalObj.totalFat > -1 ? nutritionalObj.totalFat : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="fiber">Fiber(g) per 100g</label>
            <span>
              <input
                name="fiber"
                type="number"
                value={+nutritionalObj.fiber > -1 ? nutritionalObj.fiber : ''}
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="sodium">Sodium (mg/100G)</label>
            <span>
              <input
                name="sodium"
                type="number"
                value={+nutritionalObj.sodium > -1 ? nutritionalObj.sodium : ''}
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="saturatedFats">Saturated Fats (g/100G)</label>
            <span>
              <input
                name="saturatedFats"
                type="number"
                value={
                  +nutritionalObj.saturatedFats > -1
                    ? nutritionalObj.saturatedFats
                    : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="transFats">Trans Fats (g/100G)</label>
            <span>
              <input
                name="transFats"
                type="number"
                value={
                  +nutritionalObj.transFats > -1 ? nutritionalObj.transFats : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="sugar">Sugar (g/100G)</label>
            <span>
              <input
                name="sugar"
                type="number"
                value={+nutritionalObj.sugar > -1 ? nutritionalObj.sugar : ''}
                onChange={handleFormChange}
              ></input>
            </span>
          </li>

          <li>
            <label htmlFor="calcium">Calcium (mg/100G)</label>
            <span>
              <input
                name="calcium"
                type="number"
                value={
                  +nutritionalObj.calcium > -1 ? nutritionalObj.calcium : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>

          <li>
            <label htmlFor="iron">Iron (mg/100G)</label>
            <span>
              <input
                name="iron"
                type="number"
                value={+nutritionalObj.iron > -1 ? nutritionalObj.iron : ''}
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="potassium">Potassium (mg/100G)</label>
            <span>
              <input
                name="potassium"
                type="number"
                value={
                  +nutritionalObj.potassium > -1 ? nutritionalObj.potassium : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="vitaminA">Vitamin A (mcg/100G)</label>
            <span>
              <input
                name="vitaminA"
                type="number"
                value={
                  +nutritionalObj.vitaminA > -1 ? nutritionalObj.vitaminA : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="vitaminC">Vitamin C (mg/100G)</label>
            <span>
              <input
                name="vitaminC"
                type="number"
                value={
                  +nutritionalObj.vitaminC > -1 ? nutritionalObj.vitaminC : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="thiamin">Thiamin (mg/100G)</label>
            <span>
              <input
                name="thiamin"
                type="number"
                value={
                  +nutritionalObj.thiamin > -1 ? nutritionalObj.thiamin : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="riboflavin">Riboflavin (mg/100G)</label>
            <span>
              <input
                name="riboflavin"
                type="number"
                value={
                  +nutritionalObj.riboflavin > -1
                    ? nutritionalObj.riboflavin
                    : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="niacin">Niacin (mg/100G)</label>
            <span>
              <input
                name="niacin"
                type="number"
                value={+nutritionalObj.niacin > -1 ? nutritionalObj.niacin : ''}
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="vitaminD">Vitamin D (mcg/100G)</label>
            <span>
              <input
                name="vitaminD"
                type="number"
                value={
                  +nutritionalObj.vitaminD > -1 ? nutritionalObj.vitaminD : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="vitaminB12">Vitamin B12 (mcg/100G)</label>
            <span>
              <input
                name="vitaminB12"
                type="number"
                value={
                  +nutritionalObj.vitaminB12 > -1
                    ? nutritionalObj.vitaminB12
                    : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="monounsaturatedFats">Monounsaturated Fats(g) Per 100g</label>
            <span>
              <input
                name="monounsaturatedFats"
                type="number"
                value={
                  +nutritionalObj.monounsaturatedFats > -1
                    ? nutritionalObj.monounsaturatedFats
                    : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="polyunsaturatedFats">Polyunsaturated Fats(g) Per 100g</label>
            <span>
              <input
                name="polyunsaturatedFats"
                type="number"
                value={
                  +nutritionalObj.polyunsaturatedFats > -1
                    ? nutritionalObj.polyunsaturatedFats
                    : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="cholesterol">Cholesterol(mg) Per 100g</label>
            <span>
              <input
                name="cholesterol"
                type="number"
                value={
                  +nutritionalObj.cholesterol > -1
                    ? nutritionalObj.cholesterol
                    : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="sugarAlcohols">Sugar Alcohols (Polyols)(g) Per 100g</label>
            <span>
              <input
                name="sugarAlcohols"
                type="number"
                value={
                  +nutritionalObj.sugarAlcohols > -1
                    ? nutritionalObj.sugarAlcohols
                    : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="netCarbohydrates">Net Carbohydrates(g) Per 100g</label>
            <span>
              <input
                name="netCarbohydrates"
                type="number"
                value={
                  +nutritionalObj.netCarbohydrates > -1
                    ? nutritionalObj.netCarbohydrates
                    : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>
          <li>
            <label htmlFor="addedSugars">Added Sugars (g) per 100g</label>
            <span>
              <input
                name="addedSugars"
                type="number"
                value={
                  +nutritionalObj.addedSugars > -1
                    ? nutritionalObj.addedSugars
                    : ''
                }
                onChange={handleFormChange}
              ></input>
            </span>
          </li>    
          <li>
            <label htmlFor="nutriSourceLink">Source link</label>
            <span>
              <input
                name="nutriSourceLink"
                type="text"
                value={nutritionalObj.nutriSourceLink? nutritionalObj.nutriSourceLink : '' }
                onChange = {handleStringChange}
              ></input>
            </span>
          </li>                                                                      
        </ul>
      </div>
    </div>
  );
};

export default NutritionalForm;
