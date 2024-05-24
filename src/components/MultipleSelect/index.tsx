import React, { useCallback, useState } from 'react';
import ReactSelect from 'react-select';
import CreatableSelect from 'react-select/creatable';

type OptionType = {
  label: string;
  value: string | number;
};

export interface ReactMultiSelectInterface {
  target: {
    name: string | null;
    value: string;
  };
}

type MultiSelectProps = {
  name: string;
  selected: string[];
  options: OptionType[];
  placeholder?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;
  onChange: (event: ReactMultiSelectInterface) => void;
};

type MultiSelectTagProps = {
  name: string;
  value: string[];
  options: OptionType[];
  placeholder?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;
  onChange: (event: ReactMultiSelectInterface) => void;
};

export const MultipleSelect = (props: MultiSelectProps) => {
  const { options, name, selected, onChange, ...otherProps } = props;

  const onChangeFunction = (event: any) => {
    let value = (event && event.map((option) => option.value)) ?? [];
    onChange({ target: { name: name, value: (value?.length>0)? value.join(' ') : []} });
  };

  return (
    <>
      <ReactSelect
        {...otherProps}
        isMulti={true}
        name={name}
        value={selected.map((option) => ({ label: option, value: option }))}
        options={options}
        onChange={onChangeFunction}
      />
    </>
  );
};

export const MultipleSelectTag = (props: MultiSelectTagProps) => {
  const { options, name, value, onChange, className, ...otherProps } = props;

  const onChangeFunction = (event: any) => {
    let value = (event && event.map((option) => option.value)) ?? [];
    onChange({ target: { name: name, value: value.join(', ') } });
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
        value={
          value && value.map((option) => ({ label: option, value: option }))
        }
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
      options = options.slice().sort((a, b) => a.length - b.length);
    } catch (e) {}
    options.map((option) => {
      if (
        option.slice(0, keywordLength).toLowerCase() === keyword.toLowerCase()
      ) {
        searched.push({ label: option, value: option });
      } else {
        notSearched.push({ label: option, value: option });
      }
    });

    return [...searched, ...notSearched];
  }
  return [];
}

export default MultipleSelect;
