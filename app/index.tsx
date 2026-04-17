import { useRouter } from "expo-router";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useCVContext } from "../context/CVContext";

export default function HomeScreen() {
  const router = useRouter();
  const { cvData } = useCVContext();

  const isPersonalInfoComplete =
    cvData.personalInfo.fullName && cvData.personalInfo.email;
  const hasExperience = cvData.experiences.length > 0;
  const hasEducation = cvData.education.length > 0;

  const sections = [
    {
      id: "personal",
      title: "Información Personal",
      image: require("../assets/images/InfoPersonal.png"),
      status: isPersonalInfoComplete,
      statusText: isPersonalInfoComplete ? "✓ Completado" : "Pendiente",
      buttonText: "Editar",
      route: "/personal-info",
      itemCount: null,
    },
    {
      id: "experience",
      title: "Experiencia",
      image: require("../assets/images/Experiencia.png"),
      status: hasExperience,
      statusText: hasExperience ? `✓ ${cvData.experiences.length}` : "Pendiente",
      buttonText: "Agregar",
      route: "/experience",
      itemCount: cvData.experiences.length,
    },
    {
      id: "education",
      title: "Educación",
      image: require("../assets/images/educacion.png"),
      status: hasEducation,
      statusText: hasEducation ? `✓ ${cvData.education.length}` : "Pendiente",
      buttonText: "Agregar",
      route: "/education",
      itemCount: cvData.education.length,
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.headerSection}>
        <Text style={styles.title}>Crea tu CV Profesional</Text>
        <Text style={styles.subtitle}>Completa los siguientes pasos para crear tu currículum</Text>
      </View>

      {/* Secciones con imágenes */}
      <View style={styles.cardsContainer}>
        {sections.map((section) => (
          <TouchableOpacity
            key={section.id}
            style={styles.card}
            onPress={() => router.push(section.route as any)}
            activeOpacity={0.85}
          >
            {/* Imagen */}
            <View style={styles.imageContainer}>
              <Image
                source={section.image}
                style={styles.cardImage}
                resizeMode="contain"
              />
            </View>

            {/* Contenido */}
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{section.title}</Text>
              
              {/* Status Badge */}
              <View
                style={[
                  styles.statusBadge,
                  section.status && styles.statusBadgeSuccess,
                  !section.status && styles.statusBadgePending,
                ]}
              >
                <Text
                  style={[
                    styles.statusBadgeText,
                    section.status && styles.statusBadgeTextSuccess,
                  ]}
                >
                  {section.statusText}
                </Text>
              </View>

              {/* Botón */}
              <TouchableOpacity
                style={styles.cardButton}
                onPress={() => router.push(section.route as any)}
              >
                <Text style={styles.cardButtonText}>{section.buttonText}</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Botón de Vista Previa */}
      <View style={styles.previewButtonContainer}>
        <TouchableOpacity
          style={styles.previewButton}
          onPress={() => router.push("/preview")}
          activeOpacity={0.8}
        >
          <Text style={styles.previewButtonText}>👁️ Ver Vista Previa del CV</Text>
        </TouchableOpacity>
      </View>

      {/* Indicador de progreso */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressLabel}>Progreso General</Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${
                  ((isPersonalInfoComplete ? 1 : 0) +
                    (hasExperience ? 1 : 0) +
                    (hasEducation ? 1 : 0)) *
                  33.33
                }%`,
              },
            ]}
          />
        </View>
        <Text style={styles.progressText}>
          {isPersonalInfoComplete ? 1 : 0} de 3 secciones completadas
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  headerSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#7f8c8d",
    lineHeight: 20,
  },
  cardsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 8,
  },
  imageContainer: {
    height: 140,
    backgroundColor: "#f0f4f8",
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#ecf0f1",
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2c3e50",
    marginBottom: 12,
  },
  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginBottom: 12,
  },
  statusBadgeSuccess: {
    backgroundColor: "#d4edda",
  },
  statusBadgePending: {
    backgroundColor: "#fff3cd",
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#856404",
  },
  statusBadgeTextSuccess: {
    color: "#155724",
  },
  cardButton: {
    backgroundColor: "#3498db",
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  cardButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  previewButtonContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  previewButton: {
    backgroundColor: "#2ecc71",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    shadowColor: "#27ae60",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  previewButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  progressContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  progressLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: "#ecf0f1",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 8,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#3498db",
  },
  progressText: {
    fontSize: 12,
    color: "#7f8c8d",
    fontWeight: "500",
  },
});
