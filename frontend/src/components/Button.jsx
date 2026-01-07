export function Button({ label, onClick }) {
  return (
    <div>
      <div className=" text-center py-2 pt-4 px-1">
        <button
          onClick={onClick}
          className="border boder-white rounded bg-gray-800 hover:bg-gray-900 w-full py-1 text-white "
        >
          {label}
        </button>
      </div>
    </div>
  );
}
