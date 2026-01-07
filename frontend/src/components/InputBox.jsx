export function InputBox({ label, onChange, placeholder }) {
  return (
    <div className="flex flex-col text-left px-2">
      <div className="font-bold py-3">{label}</div>

      <input
        className="border border-slate-950 rounded px-3 py-2 "
        type="text"
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}
