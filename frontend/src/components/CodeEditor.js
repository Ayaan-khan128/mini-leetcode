import React from "react";

function CodeEditor({ code, setCode }) {
  return (
    <div className="code-editor-wrapper">
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
    </div>
  );
}

export default CodeEditor;