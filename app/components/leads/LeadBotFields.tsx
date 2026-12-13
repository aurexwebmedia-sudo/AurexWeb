import { useEffect, useState } from "react";

export function LeadBotFields() {
  const [startedAt, setStartedAt] = useState("");

  useEffect(() => {
    setStartedAt(String(Date.now()));
  }, []);

  return (
    <>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-10000px] h-0 w-0 opacity-0"
      />
      <input type="hidden" name="startedAt" value={startedAt} />
    </>
  );
}
