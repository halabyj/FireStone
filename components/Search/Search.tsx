import React, { FC, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  TextInputProps,
} from 'react-native';
import { scale, verticalScale } from 'react-native-size-matters';

type ComponentProps = {
  onSearch?: () => void;
  placeholder?: string;
};

const Search: FC<ComponentProps> = ({ onSearch, placeholder = 'Search' }) => {
  const textInputRef = useRef<any>(null);
  const [search, setSearch] = useState('');

  const handleFocus = () => {
    if (textInputRef.current) {
      textInputRef.current.focus();
    }
  };

  const handleSearch = (searchValue: string) => {
    setSearch(searchValue);

    if (onSearch) {
      onSearch();
    }
  };
  return (
    <>
      <Pressable style={styles.searchInputContainer} onPress={handleFocus}>
        <TextInput
          placeholder={placeholder}
          ref={textInputRef}
          style={styles.searchInput}
          value={search}
          onChangeText={value => handleSearch(value)}
        />
      </Pressable>
    </>
  );
};

const styles = StyleSheet.create({
  searchInput: {
    flex: 1,
    marginLeft: scale(6),
    height: '100%',
    fontSize: 14,
    lineHeight: 14,
    color: '#686C7A',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(16),
    backgroundColor: '#F3F5F9',
    height: verticalScale(50),
    borderRadius: scale(15),
  },
});

export default Search;
