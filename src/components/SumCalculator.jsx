import React, { useState, useEffect } from "react";

export default function SumCalculator() {
  const [numbers, setNumbers] = useState([]);
  const [sum, setSum] = useState(0);
  const [value, setValue] = useState("");

  function handleChange(e) {
    const val = e.target.value;
    setValue(val);

    const num = parseInt(val);

    if (!isNaN(num)) {
      setNumbers((prev) => [...prev, num]);
    }
  }

  useEffect(() => {
    // async sum calculation
    const timer = setTimeout(() => {
      const total = numbers.reduce((acc, n) => acc + n, 0);
      setSum(total);
    }, 0);

    return () => clearTimeout(timer);
  }, [numbers]);

  return (
    <div>
      <h2>Sum Calculator</h2>

      <input
        type="number"
        placeholder="Enter number"
        value={value}
        onChange={handleChange}
      />

      <h3>Total Sum: {sum}</h3>
    </div>
  );
}
