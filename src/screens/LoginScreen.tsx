import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,
  PermissionsAndroid,
} from "react-native";
import { Camera, useCameraDevice } from "react-native-vision-camera";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";

export default function LoginScreen() {
  const navigation = useNavigation();
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const frontDevice = useCameraDevice("front");
  const device = frontDevice;
  const cameraRef = useRef<Camera | null>(null);

  useEffect(() => {
    (async () => {
      try {
        if (Platform.OS === "android") {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.CAMERA,
            {
              title: "Camera Permission",
              message: "App needs camera access for face detection.",
              buttonPositive: "OK",
            }
          );
          setPermissionGranted(granted === PermissionsAndroid.RESULTS.GRANTED);
        } else {
          const status = await Camera.requestCameraPermission();
          setPermissionGranted(status === "granted");
        }
      } catch (err) {
        console.error("Permission error:", err);
        setPermissionGranted(false);
      }
    })();
  }, []);

  const handleLogin = () => {
    if (!permissionGranted) {
      Alert.alert("Permission Denied", "Enable camera permission in settings.");
      return;
    }
    setIsCameraOpen(true);
  };

  const handleCapture = async () => {
    if (!cameraRef.current) {
      Alert.alert("Error", "Camera not ready yet!");
      return;
    }

    try {
      setIsLoading(true);
      const photo = await (cameraRef.current as any).takePhoto({ flash: "off" });

      if (!photo?.path) {
        Alert.alert("Capture Failed", "Could not take a photo.");
        setIsLoading(false);
        return;
      }

      console.log("📸 Captured Image:", photo.path);

      const formData = new FormData();
      formData.append("image", {
        uri: "file://" + photo.path,
        type: "image/jpeg",
        name: "captured.jpg",
      } as any);

     const BACKEND_URL = "http://192.168.166.34:5000/verify-face";


      const resp = await axios.post(BACKEND_URL, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (resp?.data?.success) {
        Alert.alert("✅ Login Successful", `Welcome, ${resp.data.user}`, [
          { text: "OK", onPress: () => navigation.navigate("Home" as never) },
        ]);
        setIsCameraOpen(false);
      } else {
        Alert.alert("❌ Login Failed", resp?.data?.message ?? "Face not recognized");
      }
    } catch (err) {
      console.error("Capture/Send error:", err);
      Alert.alert("Error", "Could not capture or send photo.");
    } finally {
      setIsLoading(false);
    }
  };

  if (permissionGranted === null) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0056A6" />
        <Text style={{ marginTop: 10 }}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (isCameraOpen && device) {
    return (
      <View style={styles.cameraContainer}>
        <Camera
          ref={cameraRef}
          style={StyleSheet.absoluteFill}
          device={device}
          isActive={true}
          photo={true}
        />
        <TouchableOpacity style={styles.captureButton} onPress={handleCapture} disabled={isLoading}>
          <Text style={styles.captureText}>{isLoading ? "Processing..." : "Capture & Login"}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Iqra University</Text>
      <Text style={styles.subHeading}>E-Voting System</Text>

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>Login with Face Detection</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#ffffff" },
  heading: { fontSize: 28, fontWeight: "bold", color: "#0056A6", marginBottom: 10 },
  subHeading: { fontSize: 20, color: "#333", marginBottom: 40 },
  loginButton: {
    backgroundColor: "#0056A6",
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  loginButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  cameraContainer: { flex: 1, backgroundColor: "black" },
  captureButton: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "#0056A6",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
  },
  captureText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
