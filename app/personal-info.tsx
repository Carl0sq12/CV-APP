import { ControlledInputField } from "@/components/ControlledInputField";
import { NavigationButton } from "@/components/NavigationButton";
import { useCVContext } from "@/context/CVContext";
import {
    PersonalInfoFormData,
    PersonalInfoSchema
} from "@/types/validation.schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";

export default function PersonalInfoScreen() {
  const router = useRouter();
  const { cvData, updatePersonalInfo } = useCVContext();
  
  const { 
    control,
    formState: { errors, isValid },
    handleSubmit,
    reset,
  } = useForm<PersonalInfoFormData>({
    resolver: zodResolver(PersonalInfoSchema),
    mode: "onChange",
    defaultValues: {
      fullName: cvData.personalInfo.fullName || "",
      email: cvData.personalInfo.email || "",
      phone: cvData.personalInfo.phone || "",
      location: cvData.personalInfo.location || "",
      summary: cvData.personalInfo.summary || "",
    },
  });

  useEffect(() => {
    reset({
      fullName: cvData.personalInfo.fullName || "",
      email: cvData.personalInfo.email || "",
      phone: cvData.personalInfo.phone || "",
      location: cvData.personalInfo.location || "",
      summary: cvData.personalInfo.summary || "",
    });
  }, [cvData.personalInfo, reset]);

  const onSubmit = (data: PersonalInfoFormData) => {
    updatePersonalInfo({
      fullName: data.fullName,
      email: data.email,
      phone: data.phone || "",
      location: data.location || "",
      summary: data.summary || "",
    });
    Alert.alert("Éxito", "Información guardada correctamente", [
      { text: "OK", onPress: () => router.back() },
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Información Personal</Text>
        <Text style={styles.headerSubtitle}>Completa tus datos profesionales básicos</Text>
      </View>

      {/* Step Indicator */}
      <View style={styles.stepIndicator}>
        <View style={styles.stepDot}>
          <Text style={styles.stepNumber}>1</Text>
        </View>
        <Text style={styles.stepLabel}>Información Personal</Text>
      </View>

      {/* Form Container */}
      <View style={styles.formContainer}>
        
        {/* Required Fields Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Datos Obligatorios</Text>
          
          <ControlledInputField
            control={control as any}
            name="fullName"
            label="Nombre Completo"
            placeholder="Ej: Juan Carlos Pérez"
            required
          />

          <ControlledInputField
            control={control as any}
            name="email"
            label="Correo Electrónico"
            placeholder="tu@email.com"
            keyboardType="email-address"
            required
          />
        </View>

        {/* Optional Fields Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Información Adicional</Text>
          
          <ControlledInputField
            control={control as any}
            name="phone"
            label="Teléfono"
            placeholder="+593 99 999 9999"
            keyboardType="phone-pad"
          />

          <ControlledInputField
            control={control as any}
            name="location"
            label="Ubicación"
            placeholder="Quito, Ecuador"
          />

          <ControlledInputField
            control={control as any}
            name="summary"
            label="Resumen Profesional"
            placeholder="Describe brevemente tu experiencia y habilidades principales..."
            multiline
            numberOfLines={4}
          />
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          <NavigationButton 
            title="Guardar Información" 
            onPress={handleSubmit(onSubmit)}
            style={styles.saveButton}
          />
          <NavigationButton
            title="Cancelar"
            onPress={() => router.back()}
            variant="secondary"
            style={styles.cancelButton}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "#1a3d56",
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#d0d8e0",
    lineHeight: 20,
  },
  stepIndicator: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e8ecf1",
  },
  stepDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#f4a93c",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  stepNumber: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
  stepLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a3d56",
    flex: 1,
  },
  formContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  section: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1a3d56",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: "#f4a93c",
  },
  buttonsContainer: {
    gap: 12,
    marginTop: 8,
  },
  saveButton: {
    marginVertical: 8,
  },
  cancelButton: {
    marginVertical: 8,
  },
});







