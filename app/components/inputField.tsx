import { JSX } from "react/jsx-runtime";

interface InputFieldProps {
    label: string;
    icon?: JSX.Element;
    type: string;
    placeholder: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    disable?:boolean;
}

export const InputField = ({disable=false, label='',icon=<></>, type="text", placeholder=label, value, onChange,
}: InputFieldProps) => {
    return (
<div className="mb-4">
  <label className="block text-gray-700 dark:text-slate-200 font-semibold mb-2 flex items-center">
    <span className="mr-2 text-slate-600 dark:text-slate-400">{icon}</span> {label}
  </label>

  <input
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    className={`${
      !disable
        ? 'border-2 border-slate-700 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-gray-500 dark:focus:border-slate-400'
        : 'border-2 border-gray-400 dark:border-slate-700 bg-gray-100 dark:bg-slate-900 text-gray-500 dark:text-slate-500 cursor-not-allowed'
    } w-[100%] px-2 py-2.5 rounded-md placeholder:text-gray-400 dark:placeholder:text-slate-400 focus:outline-none transition-colors`}
    disabled={disable}
  />
</div>

    );
};  