import React, { useState } from "react";
import { Link } from "react-router-dom";
import { getVehicleVariables } from "../api/nhtsaApi";
import { useQuery } from "@tanstack/react-query";

export const VariablesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isLoading, error } = useQuery({
    queryKey: ["vehicleVariables"],
    queryFn: getVehicleVariables,
    staleTime: 1000 * 60 * 10,
  });

  const variables = data?.Results || [];
  const filteredVariables = variables.filter(
    (v) =>
      v.Name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.Description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  if (isLoading)
    return (
      <div className="loader">Завантаження довідника через React Query...</div>
    );
  if (error)
    return (
      <div className="error-message">Помилка: {(error as Error).message}</div>
    );

  return (
    <div className="variables-page">
      <h2>Довідник змінних NHTSA</h2>
      <input
        type="text"
        className="search-input"
        placeholder="Пошук змінної..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <div className="variables-list">
        {filteredVariables.map((variable) => (
          <Link
            key={variable.ID}
            to={`/variables/${variable.ID}`}
            className="variable-card"
          >
            <h4>{variable.Name}</h4>
            <span className="var-id">
              ID: {variable.ID} | Група: {variable.GroupName}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};
