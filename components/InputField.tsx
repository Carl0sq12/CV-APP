import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

interface InputFieldProps extends TextInputProps {
  label: string;
  error?: string;
  required?: boolean;
  helperText?: string;
}

export const InputField = ({ 
  label, 
  error, 
  required = false,
  helperText,
  ...props 
}: InputFieldProps) => {
  const hasError = !!error;
  
  return (
    <View style={styles.container}>
      <View style={styles.labelContainer}>
        <Text style={styles.label}>{label}</Text>
        {required && <Text style={styles.required}>*</Text>}
      </View>
      <TextInput 
        style={[
          styles.input, 
          hasError && styles.inputError,
          props.multiline && styles.multilineInput
        ]}
        placeholderTextColor="#999"
        {...props} 
      />
      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}
      {helperText && !hasError && (
        <Text style={styles.helperText}>{helperText}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  label: { 
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  required: {
    color: "#e74c3c",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  multilineInput: {
    textAlignVertical: "top",
    minHeight: 100,
  },
  inputError: {
    borderColor: "#e74c3c",
  },
  errorText: {
    color: "#e74c3c",
    fontSize: 12,
    marginTop: 4,
    fontWeight: "500",
  },
  helperText: {
    color: "#7f8c8d",
    fontSize: 12,
    marginTop: 4,
  },
});

