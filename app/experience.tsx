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
import { ControlledDatePicker } from "../components/ControlledDatePicker";
import { ControlledInputField } from "../components/ControlledInputField";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { Experience } from "../types/cv.types";
import {
    ExperienceFormData,
    ExperienceSchema,
} from "../types/validation.schemas";

export default function ExperienceScreen() {
  const router = useRouter();
  const { cvData, addExperience, deleteExperience } = useCVContext();

  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
    watch,
  } = useForm<ExperienceFormData>({
    resolver: zodResolver(ExperienceSchema),
    mode: "onChange",
    defaultValues: {
      company: "",
      position: "",
      startDate: new Date(),
      endDate: undefined,
      description: "",
    },
  });

  // Observar el valor de startDate para usarlo como minimumDate en endDate
  const startDateValue = watch("startDate");

  const handleAdd = handleSubmit((data: ExperienceFormData) => {
    // Convertir fechas a string para almacenar
    const formatDate = (date: Date | undefined): string => {
      if (!date) return "";
      return date.toLocaleDateString("es-ES", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
    };

    const newExperience: Experience = {
      id: Date.now().toString(),
      company: data.company,
      position: data.position,
      startDate: formatDate(data.startDate as Date),
      endDate: formatDate(data.endDate as Date | undefined),
      description: data.description || "",
    };

    addExperience(newExperience);

    // Limpiar formulario
    reset({
      company: "",
      position: "",
      startDate: new Date(),
      endDate: undefined,
      description: "",
    });

    Alert.alert("Éxito", "Experiencia agregada correctamente");
  });

  const handleDelete = (id: string) => {
    Alert.alert("Confirmar", "¿Estás seguro de eliminar esta experiencia?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => deleteExperience(id),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Experiencia Laboral</Text>
        <Text style={styles.headerSubtitle}>Registra tu experiencia profesional</Text>
      </View>

      {/* Step Indicator */}
      <View style={styles.stepIndicator}>
        <View style={styles.stepDot}>
          <Text style={styles.stepNumber}>2</Text>
        </View>
        <Text style={styles.stepLabel}>Experiencia</Text>
      </View>

      {/* Form Section */}
      <View style={styles.formContainer}>
        {/* Add New Experience */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nueva Experiencia</Text>

          <ControlledInputField
            control={control as any}
            name="company"
            label="Nombre de la Empresa"
            placeholder="Ej: Corporación XYZ"
            required
          />

          <ControlledInputField
            control={control as any}
            name="position"
            label="Cargo / Posición"
            placeholder="Ej: Desarrollador Senior"
            required
          />

          <ControlledDatePicker
            control={control as any}
            name="startDate"
            label="Fecha de Inicio"
            required
            maximumDate={new Date()}
          />

          <ControlledDatePicker
            control={control as any}
            name="endDate"
            label="Fecha de Fin"
            minimumDate={startDateValue}
            maximumDate={new Date()}
          />

          <ControlledInputField
            control={control as any}
            name="description"
            label="Descripción de Funciones"
            placeholder="Describe tus responsabilidades, logros y habilidades desarrolladas..."
            multiline
            numberOfLines={4}
          />

          <View style={styles.buttonsContainer}>
            <NavigationButton 
              title="Agregar Experiencia" 
              onPress={handleAdd}
              style={styles.addButton}
            />
          </View>
        </View>

        {/* Listed Experiences */}
        {cvData.experiences.length > 0 && (
          <View style={styles.listSection}>
            <Text style={styles.listTitle}>
              📋 Experiencias Registradas ({cvData.experiences.length})
            </Text>

            {cvData.experiences.map((exp, index) => (
              <View key={exp.id} style={styles.listItem}>
                <View style={styles.listItemBadge}>
                  <Text style={styles.badgeNumber}>{index + 1}</Text>
                </View>
                <View style={styles.listItemContent}>
                  <Text style={styles.listItemTitle}>{exp.position}</Text>
                  <Text style={styles.listItemCompany}>{exp.company}</Text>
                  <Text style={styles.listItemDate}>
                    📅 {exp.startDate} {exp.endDate ? `- ${exp.endDate}` : "- Actual"}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(exp.id)}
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
    alignItems: "center",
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
  listItemCompany: {
    fontSize: 13,
    color: "#7f8c8d",
    marginBottom: 4,
  },
  listItemDate: {
    fontSize: 12,
    color: "#95a5a6",
    fontStyle: "italic",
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
