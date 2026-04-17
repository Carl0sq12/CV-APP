import React from "react";
import { Control, Controller } from "react-hook-form";
import { InputField } from "./InputField";

interface ControlledInputFieldProps {
  control: Control<any, any>;
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad" | "decimal-pad" | "number-pad";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  multiline?: boolean;
  numberOfLines?: number;
  secureTextEntry?: boolean;
}

export const ControlledInputField = React.forwardRef<any, ControlledInputFieldProps>(
  (
    {
      control,
      name,
      label,
      placeholder,
      required = false,
      keyboardType = "default",
      autoCapitalize = "none",
      multiline = false,
      numberOfLines = 1,
      secureTextEntry = false,
    },
    ref
  ) => {
    return (
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
          <InputField
            label={label}
            placeholder={placeholder}
            value={value || ""}
            onChangeText={onChange}
            onBlur={onBlur}
            error={error?.message}
            required={required}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            multiline={multiline}
            numberOfLines={numberOfLines}
            secureTextEntry={secureTextEntry}
          />
        )}
      />
    );
  }
);

ControlledInputField.displayName = "ControlledInputField";
