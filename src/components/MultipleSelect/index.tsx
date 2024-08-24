import React, { useCallback, useState } from 'react';
import ReactSelect from 'react-select';
import CreatableSelect from 'react-select/creatable';

export type OptionType = {
  label: string;
  value: string | number;
};

export interface ReactMultiSelectInterface {
  target: {
    name: string | null;
    value: OptionType[];
  };
}

type MultiSelectProps = {
  name: string;
  selected: OptionType[];
  options: OptionType[];
  placeholder?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;
  onChange: (event: ReactMultiSelectInterface) => void;
};

type MultiSelectTagProps = {
  name: string;
  value: OptionType[];
  options: OptionType[];
  placeholder?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;
  onChange: (event: ReactMultiSelectInterface) => void;
};

export const MultipleSelect = (props: MultiSelectProps) => {
  const { options, name, selected, onChange, ...otherProps } = props;

  const onChangeFunction = (selectedOptions: any) => {
    let value =
      (selectedOptions &&
        selectedOptions.map((option: OptionType) => option)) ??
      [];
    onChange({ target: { name: name, value: value } });
  };

  return (
    <>
      <ReactSelect
        {...otherProps}
        isMulti={true}
        name={name}
        value={selected}
        options={options}
        onChange={onChangeFunction}
      />
    </>
  );
};

export const MultipleSelectTag = (props: MultiSelectTagProps) => {
  const { options, name, value, onChange, className, ...otherProps } = props;

  const onChangeFunction = (selectedOptions: any) => {
    let value =
      (selectedOptions &&
        selectedOptions.map((option: OptionType) => option)) ??
      [];
    onChange({ target: { name: name, value: value } });
  };

  const [searchKeyword, setSearchKeyword] = useState<string>('');

  const handleInputChange = useCallback((typedOption) => {
    if (typedOption.length > 0) {
      setSearchKeyword(typedOption);
    } else {
      setSearchKeyword('');
    }
  }, []);

  return (
    <>
      <CreatableSelect
        {...otherProps}
        className={`${className ?? ''} ${
          searchKeyword.length > 0 ? '' : 'hide-options'
        }`}
        isMulti={true}
        onInputChange={handleInputChange}
        value={value}
        options={GetSortedValue(options, searchKeyword)}
        onChange={onChangeFunction}
      />
    </>
  );
};

function GetSortedValue(options: any, keyword: string): any[] {
  if (keyword && keyword.length > 0 && options) {
    const keywordLength = keyword.length;
    const searched: any[] = [],
      notSearched: any[] = [];
    try {
      options = options.slice().sort((a, b) => a.label.length - b.label.length);
    } catch (e) {}
    options.map((option) => {
      if (
        option.label.slice(0, keywordLength).toLowerCase() ===
        keyword.toLowerCase()
      ) {
        searched.push(option);
      } else {
        notSearched.push(option);
      }
    });

    return [...searched, ...notSearched];
  }
  return options;
}

export default MultipleSelect;
