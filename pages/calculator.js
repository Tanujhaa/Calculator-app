import React, { useState } from "react";
import Image from "next/image";

export default function CalculatorPage() {
  const borderColor = "#6366f1";
  const [value, setValue] = useState("");

  function addValue(value) {

    if (value === "C") {
      setValue("");
      return;
    }
    if (value === "Delete") {
      setValue((s) => s.slice(0, -1));
      return;
    }
    if (value === "=") {
      calculateResult();
      return;
    }

    setValue((s) => s + value);
  }

  function calculateResult() {
      const filteredValue = value.replace(/[^0-9+\-*/().]/g, "");
      const result = Function(`"use strict"; return (${filteredValue})`)();
      setValue(String(result));
    
  }

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "20px",
        backgroundImage: "url('/wallpaper.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      }}
    >
      <Image src="/calci.png" width={600} height={150} alt="Calculator Heading" />

      <table
        style={{
          margin: "7px auto",
          borderCollapse: "collapse",
          border: `3px solid ${borderColor}`,
          width: "300px",
          backgroundColor: "white",
        }}
      >
        <tbody>
          <tr>
            <td id="MyNum" colSpan="4" style={displayStyle(borderColor)}>
              {value || "0"}
            </td>
          </tr>

          <tr>
            <td colSpan="2" style={cellStyle(borderColor)} onClick={() => addValue("Delete")}>
              Delete
            </td>

            <td colSpan="2" style={cellStyle(borderColor)} onClick={() => addValue("C")}>
              C
            </td>

          </tr>

          <tr>
            <td style={cellStyle(borderColor)} onClick={() => addValue("7")}>
              7
            </td>
            <td style={cellStyle(borderColor)} onClick={() => addValue("8")}>
              8
            </td>
            <td style={cellStyle(borderColor)} onClick={() => addValue("9")}>
              9
            </td>
            <td style={cellStyle(borderColor)} onClick={() => addValue("/")}>
              ÷
            </td>
          </tr>

          <tr>
            <td style={cellStyle(borderColor)} onClick={() => addValue("4")}>
              4
            </td>
            <td style={cellStyle(borderColor)} onClick={() => addValue("5")}>
              5
            </td>
            <td style={cellStyle(borderColor)} onClick={() => addValue("6")}>
              6
            </td>
            <td style={cellStyle(borderColor)} onClick={() => addValue("*")}>
              ×
            </td>
          </tr>

          <tr>

            <td style={cellStyle(borderColor)} onClick={() => addValue("1")}>
              1
            </td>
            <td style={cellStyle(borderColor)} onClick={() => addValue("2")}>
              2
            </td>
            <td style={cellStyle(borderColor)} onClick={() => addValue("3")}>
              3
            </td>
            <td style={cellStyle(borderColor)} onClick={() => addValue("-")}>
              -
            </td>
          </tr>

          <tr>
            <td style={cellStyle(borderColor)} onClick={() => addValue("0")}>
              0
            </td>
            <td style={cellStyle(borderColor)} onClick={() => addValue(".")}>
              .
            </td>
            <td style={cellStyle(borderColor)} onClick={() => addValue("=")}>
              =
            </td>
            <td style={cellStyle(borderColor)} onClick={() => addValue("+")}>
              +
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

const cellStyle = (color) => ({
  border: `2px solid ${color}`,
  padding: "15px",
  fontSize: "20px",
  cursor: "pointer",
});

const displayStyle = (color) => ({
  border: `2px solid ${color}`,
  padding: "20px",
  fontSize: "24px",
  textAlign: "right",
  backgroundColor: "#f9f9ff",
});