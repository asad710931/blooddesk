'use client'
import { JSX } from "react/jsx-runtime";
interface SelectFieldProps {
    label: string;
    icon?: JSX.Element|null;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void|null;
    value:string,
    options: any;
    disable:boolean;
}
export const SelectOption = ({disable=false, label,icon,options=[],value='',onChange}: SelectFieldProps) => {
    return (
  <div>
  <label className="block text-gray-700 dark:text-slate-200 font-semibold mb-2 flex items-center">
    <span className="mr-2 text-slate-600 dark:text-slate-400">{icon}</span> {label}
  </label>

  <select
    className={`${
      !disable
        ? 'border-2 border-slate-700 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-gray-500 dark:focus:border-slate-400'
        : 'border-2 border-gray-400 dark:border-slate-700 bg-gray-100 dark:bg-slate-900 text-gray-500 dark:text-slate-500 cursor-not-allowed'
    } w-[100%] px-2 py-2.5 mb-4 rounded-md focus:outline-none transition-colors`}
    onChange={onChange}
    disabled={disable}
  >
    <option
      value={options[0]}
      className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
    >
      {value || 'Choose One'}
    </option>
    {options.map((li: any, index: number) => (
      <option
        key={index}
        value={li}
        className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
      >
        {index + 1}. {li}
      </option>
    ))}
  </select>
</div>

    );
};  