import * as React from 'react';
import { MultiSelect, NumberField, SearchSelect, Select, TextArea, TextField } from '../dist/index.js';

const options = [{ value: 'design', label: '디자인' }];

<TextField label="검색" variant="fill" />;
<TextField label="검색" variant="default" />;
<TextArea label="설명" variant="fill" />;
<NumberField label="수량" variant="fill" />;
<Select label="팀" options={options} variant="fill" />;

// @ts-expect-error variant accepts only "default" or "fill".
<TextField label="검색" variant="outline" />;
// @ts-expect-error variant accepts only "default" or "fill".
<NumberField label="수량" variant="filled" />;
// @ts-expect-error SearchSelect keeps its existing style and does not accept variant.
<SearchSelect label="팀 검색" options={options} variant="fill" />;
// @ts-expect-error MultiSelect keeps its existing style and does not accept variant.
<MultiSelect label="참여 팀" options={options} variant="fill" />;

// SearchSelect still accepts every other single-select property.
const searchProps: React.ComponentProps<typeof SearchSelect> = { label: '팀 검색', options, defaultValue: 'design', size: 'sm' };
<SearchSelect {...searchProps} />;
