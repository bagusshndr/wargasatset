import { SelectHTMLAttributes } from 'react';
import { Select } from './Select';

export function Dropdown(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <Select {...props} />;
}
