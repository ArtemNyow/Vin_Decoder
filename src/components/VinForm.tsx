import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const vinSchema = z.object({
  vin: z
    .string()
    .min(1, "Введіть VIN-код.")
    .length(17, "VIN-код повинен складатися рівно з 17 символів.")
    .regex(/^[A-HJ-NPR-Z0-9]+$/i, "Некоректні символи у VIN (без I, O, Q)."),
});

type VinFormInputs = z.infer<typeof vinSchema>;

interface VinFormProps {
  onDecode: (vin: string) => void;
  isLoading: boolean;
}

export const VinForm: React.FC<VinFormProps> = ({ onDecode, isLoading }) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<VinFormInputs>({
    resolver: zodResolver(vinSchema),
    defaultValues: { vin: "" },
  });

  const onSubmit = (data: VinFormInputs) => {
    onDecode(data.vin.toUpperCase().trim());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uppercased = e.target.value.toUpperCase();
    setValue("vin", uppercased, { shouldValidate: true });
  };

  return (
    <form className="vin-form" onSubmit={handleSubmit(onSubmit)}>
      <div className="input-group">
        <input
          {...register("vin")}
          onChange={handleInputChange}
          type="text"
          placeholder="Введіть 17-значний VIN..."
          maxLength={17}
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Обробка..." : "Розшифрувати"}
        </button>
      </div>
      {errors.vin && <p className="error-message">{errors.vin.message}</p>}
    </form>
  );
};
