import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  ActivityIndicator,
  Alert,
  Switch,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const PRIMARY = "#354024";
const BG = "#f6f7f5";

export default function App() {
  const [students, setStudents] = useState([]);

  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [yearSection, setYearSection] = useState("");
  const [program, setProgram] = useState("");

  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setStudents([
        {
          id: "1001",
          name: "Kim , minji",
          yearSection: "2nd Year - A",
          program: "BSIT",
          active: true,
        },
        {
          id: "1002",
          name: "pham , hanni",
          yearSection: "1st Year - B",
          program: "BSCS",
          active: false,
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const addStudent = () => {
    if (!studentId || !name || !yearSection || !program) {
      Alert.alert("Missing Fields", "Please complete all fields");
      return;
    }

    setAdding(true);

    setTimeout(() => {
      const newStudent = {
        id: studentId,
        name,
        yearSection,
        program,
        active: true,
      };

      setStudents((prev) => [newStudent, ...prev]);

      setStudentId("");
      setName("");
      setYearSection("");
      setProgram("");

      setModalVisible(false);
      setAdding(false);
    }, 600);
  };

  const deleteStudent = (item) => {
    if (!item.active) {
      Alert.alert("Action Denied", "Activate student first");
      return;
    }
    setStudentToDelete(item);
    setConfirmVisible(true);
  };

  const confirmDelete = () => {
    setStudents((prev) =>
      prev.filter((s) => s.id !== studentToDelete.id)
    );
    setStudentToDelete(null);
    setConfirmVisible(false);
  };

  const toggleActive = (id) => {
    setStudents((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item
      )
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <View style={styles.rowIcon}>
          <MaterialCommunityIcons
            name="account-school"
            size={18}
            color={PRIMARY}
          />
          <Text style={styles.name}>{item.name}</Text>
        </View>

        <View style={styles.rowLine}>
          <MaterialCommunityIcons name="badge-account" size={14} color="#666" />
          <Text style={styles.line}> {item.id}</Text>
        </View>

        <View style={styles.rowLine}>
          <MaterialCommunityIcons name="school" size={14} color="#666" />
          <Text style={styles.line}> {item.yearSection}</Text>
        </View>

        <View style={styles.rowLine}>
          <MaterialCommunityIcons
            name="book-education"
            size={14}
            color="#666"
          />
          <Text style={styles.line}> {item.program}</Text>
        </View>

        <View style={styles.rowLine}>
          <MaterialCommunityIcons
            name={item.active ? "check-circle" : "close-circle"}
            size={16}
            color={item.active ? PRIMARY : "#999"}
          />
          <Text
            style={[
              styles.status,
              { color: item.active ? PRIMARY : "#999" },
            ]}
          >
            {item.active ? " Active" : " Inactive"}
          </Text>
        </View>
      </View>

      <View style={styles.right}>
        <Switch
          value={item.active}
          onValueChange={() => toggleActive(item.id)}
        />

        <TouchableOpacity
          style={[
            styles.deleteBtn,
            { backgroundColor: item.active ? PRIMARY : "#ccc" },
          ]}
          onPress={() => deleteStudent(item)}
          disabled={!item.active}
        >
          <MaterialCommunityIcons name="delete" size={16} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <MaterialCommunityIcons
          name="view-dashboard"
          size={26}
          color={PRIMARY}
        />
        <Text style={styles.title}> Student Dashboard</Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={PRIMARY} />
          <Text style={{ marginTop: 10, color: PRIMARY }}>
            Loading students...
          </Text>
        </View>
      ) : (
        <FlatList
          data={students}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No students found</Text>
          }
        />
      )}

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <MaterialCommunityIcons name="plus" size={32} color="white" />
      </TouchableOpacity>

      {/* ADD MODAL */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Add Student</Text>

            <ScrollView>
              <TextInput
                placeholder="Student ID"
                value={studentId}
                onChangeText={setStudentId}
                style={styles.input}
              />

              <TextInput
                placeholder="Name"
                value={name}
                onChangeText={setName}
                style={styles.input}
              />

              <TextInput
                placeholder="Year & Section (e.g. 2nd Year - A)"
                value={yearSection}
                onChangeText={setYearSection}
                style={styles.input}
              />

              <TextInput
                placeholder="Program"
                value={program}
                onChangeText={setProgram}
                style={styles.input}
              />
            </ScrollView>

            <TouchableOpacity style={styles.saveBtn} onPress={addStudent}>
              {adding ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.btnText}>Save</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* DELETE MODAL */}
      <Modal visible={confirmVisible} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Delete Student</Text>

            <Text style={styles.confirmText}>
              {studentToDelete
                ? `Are you sure you want to delete ${studentToDelete.name}?`
                : ""}
            </Text>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.cancelSmall}
                onPress={() => setConfirmVisible(false)}
              >
                <Text style={styles.btnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteSmall}
                onPress={confirmDelete}
              >
                <Text style={styles.btnText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG, padding: 16 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    color: PRIMARY,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    textAlign: "center",
    marginTop: 20,
    color: "#666",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 14,
    borderRadius: 16,
    marginVertical: 8,
    elevation: 3,
  },

  name: {
    fontSize: 16,
    fontWeight: "800",
    color: PRIMARY,
  },

  line: { fontSize: 12, color: "#555" },

  rowIcon: { flexDirection: "row", alignItems: "center", gap: 6 },
  rowLine: { flexDirection: "row", alignItems: "center", marginTop: 2 },

  status: { fontWeight: "700" },

  right: { justifyContent: "space-between", alignItems: "center" },

  deleteBtn: {
    padding: 6,
    borderRadius: 10,
    marginTop: 10,
  },

  fab: {
    position: "absolute",
    bottom: 25,
    right: 20,
    backgroundColor: PRIMARY,
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
  },

  modal: {
    backgroundColor: "white",
    margin: 20,
    padding: 20,
    borderRadius: 18,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 12,
    marginVertical: 6,
  },

  saveBtn: {
    backgroundColor: PRIMARY,
    padding: 12,
    borderRadius: 14,
    alignItems: "center",
  },

  cancelBtn: {
    backgroundColor: "#777",
    padding: 12,
    borderRadius: 14,
    marginTop: 8,
    alignItems: "center",
  },

  btnText: { color: "white", fontWeight: "700" },

  confirmText: { marginVertical: 10, color: "#444" },

  row: { flexDirection: "row", gap: 10 },

  cancelSmall: {
    flex: 1,
    backgroundColor: "#777",
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
  },

  deleteSmall: {
    flex: 1,
    backgroundColor: PRIMARY,
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
  },
});