import React, { useState } from "react";
import { VinForm } from "../components/VinForm";
import { useVinHistory } from "../hooks/useVinHistory";
import { decodeVin } from "../api/nhtsaApi";
import { useMutation } from "@tanstack/react-query";
import type { VinResultVariable } from "../types";

export const HomePage: React.FC = () => {
  const { history, addVinToHistory } = useVinHistory();
  const [results, setResults] = useState<VinResultVariable[]>([]);
  const [apiMessage, setApiMessage] = useState<string | null>(null);
  const [searchedVin, setSearchedVin] = useState<string>("");

  const mutation = useMutation({
    mutationFn: decodeVin,
    onSuccess: (data, vin) => {
      setApiMessage(data.Message || null);
      const validResults = data.Results.filter(
        (item) =>
          item.Value !== null &&
          item.Value.trim() !== "" &&
          item.Value !== "Not Applicable",
      );
      setResults(validResults);
      setSearchedVin(vin);
      addVinToHistory(vin);
    },
    onError: (err: unknown) => {
      const errorMessage =
        err instanceof Error ? err.message : "Сталася помилка запиту.";
      setApiMessage(errorMessage);
      setResults([]);
    },
  });

  const handleDecode = (vin: string) => {
    mutation.mutate(vin);
  };

  return (
    <div className="home-page">
      <h2>Розшифровка VIN-коду</h2>
      <p className="subtitle">
        Введіть ідентифікатор автомобіля за допомогою React Hook Form та Zod.
      </p>

      <VinForm onDecode={handleDecode} isLoading={mutation.isPending} />

      {history.length > 0 && (
        <div className="history-section">
          <span className="history-label">Останні запити:</span>
          <div className="history-tags">
            {history.map((item) => (
              <button
                key={item}
                className="history-tag"
                onClick={() => handleDecode(item)}
                disabled={mutation.isPending}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {apiMessage && <div className="api-message-banner">{apiMessage}</div>}

      {results.length > 0 && (
        <div className="results-container">
          <h3>
            Результати для VIN: <span className="highlight">{searchedVin}</span>
          </h3>
          <div className="table-responsive">
            <table className="results-table">
              <thead>
                <tr>
                  <th>Параметр (Variable)</th>
                  <th>Значення (Value)</th>
                </tr>
              </thead>
              <tbody>
                {results.map((res, index) => (
                  <tr key={index}>
                    <td className="variable-name">{res.Variable}</td>
                    <td className="variable-value">{res.Value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
