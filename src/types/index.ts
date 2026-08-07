export interface VinResultVariable {
  VariableId: number;
  Variable: string;
  Value: string | null;
  ValueId: string | null;
}

export interface VinDecodeResponse {
  Count: number;
  Message: string;
  SearchCriteria: string | null;
  Results: VinResultVariable[];
}

export interface VehicleVariable {
  ID: number;
  Name: string;
  Description: string;
  GroupName: string;
  DataType: string;
}

export interface VariablesApiResponse {
  Count: number;
  Message: string;
  SearchCriteria: string | null;
  Results: VehicleVariable[];
}
