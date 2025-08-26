import React from "react";

const EMOJIS = ["😀","😁","😂","😉","😊","😍","🤩","😎","😇","😅","😢","🙏","🔥","🎉","👍","👏","🤝","💡","✅","❌"];

const EmojiPickerLite = ({ onPick }) => {
  return (
    <div className="absolute z-20 mt-2 bg-white border rounded shadow p-2 grid grid-cols-8 gap-1 text-lg">
      {EMOJIS.map((e) => (
        <button
          key={e}
          type="button"
          className="hover:bg-gray-100 rounded"
          onClick={() => onPick(e)}
          aria-label={`Insert ${e}`}
        >
          {e}
        </button>
      ))}
    </div>
  );
};

export default React.memo(EmojiPickerLite);
