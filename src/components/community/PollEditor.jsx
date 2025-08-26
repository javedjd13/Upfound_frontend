import React, { useCallback } from "react";

const PollEditor = ({ poll, setPoll }) => {
  const updateQuestion = useCallback((val) => {
    setPoll((p) => ({ ...(p || { options: ["", ""] }), question: val }));
  }, [setPoll]);

  const updateOption = useCallback((idx, val) => {
    setPoll((p) => {
      const base = p || { question: "", options: ["", ""] };
      const opts = [...base.options];
      opts[idx] = val;
      return { ...base, options: opts };
    });
  }, [setPoll]);

  const addOption = useCallback(() => {
    setPoll((p) => {
      const base = p || { question: "", options: ["", ""] };
      if (base.options.length >= 6) return base;
      return { ...base, options: [...base.options, ""] };
    });
  }, [setPoll]);

  const removeOption = useCallback((idx) => {
    setPoll((p) => {
      if (!p) return p;
      const opts = p.options.filter((_, i) => i !== idx);
      return { ...p, options: opts.length ? opts : [""] };
    });
  }, [setPoll]);

  return (
    <div className="border rounded-lg p-3 space-y-2">
      <input
        type="text"
        value={poll.question}
        onChange={(e) => updateQuestion(e.target.value)}
        placeholder="Poll question"
        className="w-full border px-3 py-2 rounded text-sm focus:outline-none"
      />
      {poll.options.map((opt, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <input
            type="text"
            value={opt}
            onChange={(e) => updateOption(idx, e.target.value)}
            placeholder={`Option ${idx + 1}`}
            className="flex-1 border px-3 py-2 rounded text-sm focus:outline-none"
          />
          <button
            type="button"
            onClick={() => removeOption(idx)}
            className="text-xs text-red-600 underline whitespace-nowrap"
          >
            Remove
          </button>
        </div>
      ))}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={addOption}
          className="text-xs text-blue-600 underline"
          disabled={poll.options.length >= 6}
        >
          Add option
        </button>
        <span className="text-[11px] text-gray-500">Min 2 options required</span>
      </div>
    </div>
  );
};

export default React.memo(PollEditor);
