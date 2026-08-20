import { useState } from "preact/hooks";

export default () => {
  const [si, setSi] = useState(0)
  return (
    <div className="content">
      <h1>Rsbuild with Preact</h1>
      <p>Start building amazing things with Rsbuild.</p>
      <button onClick={() => setSi(si+1)}>{si}</button>
    </div>
  );
};
