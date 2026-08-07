import axios from "axios";
import type { VariablesApiResponse, VinDecodeResponse } from "../types";

const api = axios.create({
  baseURL: "https://vpic.nhtsa.dot.gov/api/vehicles",
});

export const decodeVin = async (vin: string): Promise<VinDecodeResponse> => {
  const response = await api.get<VinDecodeResponse>(
    `/decodevin/${vin}?format=json`,
  );
  return response.data;
};

export const getVehicleVariables = async (): Promise<VariablesApiResponse> => {
  const response = await api.get<VariablesApiResponse>(
    "/getvehiclevariablelist?format=json",
  );
  return response.data;
};
