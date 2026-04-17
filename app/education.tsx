import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ControlledInputField } from "../components/ControlledInputField";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { Education } from "../types/cv.types";
import {
  EducationFormData,
  EducationSchema,
} from "../types/validation.schemas";

export default function EducationScreen() {
  const router = useRouter();
  const { cvData, addEducation, deleteEducation } = useCVContext();

  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<EducationFormData>({
    resolver: zodResolver(EducationSchema),
    mode: "onChange",
    defaultValues: {
      institution: "",
      degree: "",
      field: "",
      graduationYear: "",
    },
  });

  const handleAdd = handleSubmit((data: EducationFormData) => {
    const newEducation: Education = {
      id: Date.now().toString(),
      institution: data.institution,
      degree: data.degree,
      field: data.field || "",
      graduationYear: data.graduationYear || "",
    };

    addEducation(newEducation);

    // Limpiar formulario
    reset({
      institution: "",
      degree: "",
      field: "",
      graduationYear: "",
    });

    Alert.alert("Éxito", "Educación agregada correctamente");
  });

  const handleDelete = (id: string) => {
    Alert.alert("Confirmar", "¿Estás seguro de eliminar esta educación?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => deleteEducation(id),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Educación</Text>
        <Text style={styles.headerSubtitle}>Registra tu formación académica</Text>
      </View>

      {/* Step Indicator */}
      <View style={styles.stepIndicator}>
        <View style={styles.stepDot}>
          <Text style={styles.stepNumber}>3</Text>
        </View>
        <Text style={styles.stepLabel}>Educación</Text>
      </View>

      {/* Form Section */}
      <View style={styles.formContainer}>
        {/* Add New Education */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nueva Formación</Text>

          <ControlledInputField
            control={control as any}
            name="institution"
            label="Institución / Universidad"
            placeholder="Ej: Escuela Politécnica Nacional"
            required
          />

          <ControlledInputField
            control={control as any}
            name="degree"
            label="Título / Grado"
            placeholder="Ej: Licenciatura en Ingeniería"
            required
          />

          <ControlledInputField
            control={control as any}
            name="field"
            label="Área de Estudio"
            placeholder="Ej: Ingeniería en Sistemas"
          />

          <ControlledInputField
            control={control as any}
            name="graduationYear"
            label="Año de Graduación"
            placeholder="Ej: 2023"
            keyboardType="numeric"
          />

          <View style={styles.buttonsContainer}>
            <NavigationButton 
              title="Agregar Educación" 
              onPress={handleAdd}
              style={styles.addButton}
            />
          </View>
        </View>

        {/* Listed Education */}
        {cvData.education.length > 0 && (
          <View style={styles.listSection}>
            <Text style={styles.listTitle}>
              🎓 Formación Registrada ({cvData.education.length})
            </Text>

            {cvData.education.map((edu, index) => (
              <View key={edu.id} style={styles.listItem}>
                <View style={styles.listItemBadge}>
                  <Text style={styles.badgeNumber}>{index + 1}</Text>
                </View>
                <View style={styles.listItemContent}>
                  <Text style={styles.listItemTitle}>{edu.degree}</Text>
                  {edu.field && (
                    <Text style={styles.listItemField}>{edu.field}</Text>
                  )}
                  <Text style={styles.listItemInstitution}>{edu.institution}</Text>
                  {edu.graduationYear && (
                    <Text style={styles.listItemYear}>📅 {edu.graduationYear}</Text>
                  )}
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(edu.id)}
                >
                  <Text style={styles.deleteButtonText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {/* Navigation */}
        <View style={styles.buttonsContainer}>
          <NavigationButton
            title="← Volver"
            onPress={() => router.back()}
            variant="secondary"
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
  addButton: {
    marginVertical: 8,
  },
  listSection: {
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
  listTitle: {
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
  listItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ecf0f1",
  },
  listItemBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#1a3d56",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    marginTop: 2,
  },
  badgeNumber: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
  },
  listItemContent: {
    flex: 1,
  },
  listItemTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1a3d56",
    marginBottom: 4,
  },
  listItemField: {
    fontSize: 13,
    color: "#7f8c8d",
    marginBottom: 2,
    fontStyle: "italic",
  },
  listItemInstitution: {
    fontSize: 13,
    color: "#95a5a6",
    marginBottom: 4,
  },
  listItemYear: {
    fontSize: 12,
    color: "#95a5a6",
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#e74c3c",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
