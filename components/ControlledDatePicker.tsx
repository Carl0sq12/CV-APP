import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import { Control, Controller } from "react-hook-form";
import {
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface ControlledDatePickerProps {
  control: Control<any, any>;
  name: string;
  label: string;
  required?: boolean;
  mode?: "date" | "time" | "datetime";
  minimumDate?: Date;
  maximumDate?: Date;
}

export const ControlledDatePicker = React.forwardRef<
  any,
  ControlledDatePickerProps
>(
  (
    {
      control,
      name,
      label,
      required = false,
      mode = "date",
      minimumDate,
      maximumDate,
    },
    ref
  ) => {
    const [showPicker, setShowPicker] = useState(false);

    return (
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => {
          const dateValue = value instanceof Date ? value : null;
          const displayValue = dateValue
            ? dateValue.toLocaleDateString("es-ES", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
              })
            : "Selecciona una fecha";

          const handleDateChange = (event: any, selectedDate?: Date) => {
            if (Platform.OS === "android") {
              setShowPicker(false);
            }
            
            if (selectedDate) {
              onChange(selectedDate);
            }
          };

          const handleIosConfirm = (selectedDate: Date) => {
            onChange(selectedDate);
            setShowPicker(false);
          };

          return (
            <View style={styles.container}>
              <View style={styles.labelContainer}>
                <Text style={styles.label}>{label}</Text>
                {required && <Text style={styles.required}>*</Text>}
              </View>

              <TouchableOpacity
                style={[
                  styles.dateButton,
                  error && styles.dateButtonError,
                ]}
                onPress={() => setShowPicker(true)}
              >
                <Text
                  style={[
                    styles.dateButtonText,
                    !dateValue && styles.placeholderText,
                  ]}
                >
                  {displayValue}
                </Text>
              </TouchableOpacity>

              {error && (
                <Text style={styles.errorText}>{error.message}</Text>
              )}

              {showPicker && (
                <View>
                  <DateTimePicker
                    value={dateValue || new Date()}
                    mode={mode}
                    display={Platform.OS === "ios" ? "spinner" : "default"}
                    onChange={handleDateChange}
                    minimumDate={minimumDate}
                    maximumDate={maximumDate}
                  />

                  {Platform.OS === "ios" && (
                    <View style={styles.iosButtonContainer}>
                      <TouchableOpacity
                        style={[styles.iosButton, styles.iosCancelButton]}
                        onPress={() => setShowPicker(false)}
                      >
                        <Text style={styles.iosButtonText}>Cancelar</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[styles.iosButton, styles.iosConfirmButton]}
                        onPress={() =>
                          handleIosConfirm(
                            dateValue || new Date()
                          )
                        }
                      >
                        <Text style={styles.iosButtonText}>Confirmar</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              )}
            </View>
          );
        }}
      />
    );
  }
);

ControlledDatePicker.displayName = "ControlledDatePicker";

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
  dateButton: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dateButtonError: {
    borderColor: "#e74c3c",
  },
  dateButtonText: {
    fontSize: 16,
    color: "#333",
  },
  placeholderText: {
    color: "#999",
  },
  errorText: {
    color: "#e74c3c",
    fontSize: 12,
    marginTop: 4,
    fontWeight: "500",
  },
  iosButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  iosButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 4,
  },
  iosCancelButton: {
    backgroundColor: "#e74c3c",
  },
  iosConfirmButton: {
    backgroundColor: "#3498db",
  },
  iosButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
