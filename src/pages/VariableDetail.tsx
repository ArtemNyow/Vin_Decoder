import React from "react";
import { useParams, Link } from "react-router-dom";
import { getVehicleVariables } from "../api/nhtsaApi";
import { useQuery } from "@tanstack/react-query";

export const VariableDetail: React.FC = () => {
  const { variableId } = useParams<{ variableId: string }>();

  const { data, isLoading, error } = useQuery({
    queryKey: ["vehicleVariables"],
    queryFn: getVehicleVariables,
  });

  const variable = data?.Results.find((v) => v.ID.toString() === variableId);

  if (isLoading) return <div className="loader">Завантаження...</div>;
  if (error || !variable)
    return <div className="error-message">Змінну не знайдено.</div>;

  return (
    <div className="variable-detail-page">
      <Link to="/variables" className="back-link">
        &larr; Назад до списку
      </Link>
      <div className="detail-card">
        <h2>{variable.Name}</h2>
        <div className="meta-badges">
          <span className="badge">ID: {variable.ID}</span>
          <span className="badge">Група: {variable.GroupName}</span>
          <span className="badge">Тип даних: {variable.DataType}</span>
        </div>
        <div
          className="description-content"
          dangerouslySetInnerHTML={{
            __html: variable.Description || "Опис відсутній.",
          }}
        />
      </div>
    </div>
  );
};
