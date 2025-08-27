import React, { useState } from "react";
import {
    View,
    Text,
    Image,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    Modal,
    SafeAreaView,
} from "react-native";

export default function App() {
  const [selectedUnit, setSelectedUnit] = useState(null);

  const pcSetups = [
    {
      id: 1,
      name: "ROG Hyperion Limited Edition",
      price: "$3,999",
      image:
        "https://dlcdnwebimgs.asus.com/gain/ba6ee4cce4f741d18a5674490b8914cb",
      specs: {
        cpu: "Intel Core i9-13900K",
        ram: "32GB DDR5",
        gpu: "NVIDIA RTX 4090 24GB GDDR6X",
        case: "ROG Hyperion GR701",
        cooling: "Custom Water Cooling",
      },
    },
    {
      id: 2,
      name: "ROG Strix Helios Build",
      price: "$2,899",
      image:
        "https://dlcdnwebimgs.asus.com/gain/95327a7a207d4742b76b8bcbcf43ad87",
      specs: {
        cpu: "AMD Ryzen 9 7950X",
        ram: "32GB DDR5",
        gpu: "NVIDIA RTX 4080 16GB GDDR6X",
        case: "ROG Strix Helios",
        cooling: "AIO Liquid Cooling",
      },
    },
    {
      id: 3,
      name: "ROG Strix G35DX",
      price: "$2,199",
      image:
        "https://dlcdnwebimgs.asus.com/gain/3e82d72e73e84cb6b8c36bb74bc2a76b",
      specs: {
        cpu: "AMD Ryzen 7 5800X",
        ram: "16GB DDR4",
        gpu: "NVIDIA RTX 3070 8GB GDDR6",
        case: "ROG Strix G35DX Chassis",
        cooling: "Air Cooling",
      },
    },
    {
      id: 4,
      name: "ROG Huracan G21",
      price: "$1,799",
      image:
        "https://dlcdnwebimgs.asus.com/gain/71062a3ebef64b9dbd3e9e8dbaffd1a0",
      specs: {
        cpu: "Intel Core i7-12700KF",
        ram: "16GB DDR4",
        gpu: "NVIDIA RTX 3060 Ti 8GB",
        case: "ROG Huracan G21",
        cooling: "AIO Liquid Cooling",
      },
    },
    {
      id: 5,
      name: "ROG Strix GT35",
      price: "$2,499",
      image:
        "https://dlcdnwebimgs.asus.com/gain/2f6a6df6f29c4cfa8e1c8ccad8eec478",
      specs: {
        cpu: "Intel Core i9-11900KF",
        ram: "32GB DDR4",
        gpu: "NVIDIA RTX 3080 10GB GDDR6X",
        case: "ROG Strix GT35 Tower",
        cooling: "AIO Liquid Cooling",
      },
    },
  ];

  const renderCard = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => setSelectedUnit(item)}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>{item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>⚡ ROG PC Setups</Text>

      {/* Grid Layout */}
      <FlatList
        data={pcSetups}
        renderItem={renderCard}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
      />

      {/* Modal Popup Box */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={!!selectedUnit}
        onRequestClose={() => setSelectedUnit(null)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Image
              source={{ uri: selectedUnit?.image }}
              style={styles.modalImage}
            />
            <Text style={styles.modalName}>{selectedUnit?.name}</Text>
            <Text style={styles.modalPrice}>{selectedUnit?.price}</Text>

            {/* Specs */}
            <View style={styles.specsBox}>
              <Text style={styles.specItem}>
                🖥 CPU: {selectedUnit?.specs.cpu}
              </Text>
              <Text style={styles.specItem}>
                💾 RAM: {selectedUnit?.specs.ram}
              </Text>
              <Text style={styles.specItem}>
                🎮 GPU: {selectedUnit?.specs.gpu}
              </Text>
              <Text style={styles.specItem}>
                🖤 Case: {selectedUnit?.specs.case}
              </Text>
              <Text style={styles.specItem}>
                💧 Cooling: {selectedUnit?.specs.cooling}
              </Text>
            </View>

            {/* Close button */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelectedUnit(null)}
            >
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    paddingTop: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  row: {
    justifyContent: "space-between",
    marginHorizontal: 10,
  },
  card: {
    backgroundColor: "#fff",
    flex: 1,
    margin: 8,
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  image: {
    width: 120,
    height: 100,
    resizeMode: "contain",
    marginBottom: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 5,
  },
  price: {
    fontSize: 13,
    color: "#333",
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
  },
  modalImage: {
    width: 200,
    height: 150,
    resizeMode: "contain",
    marginBottom: 15,
  },
  modalName: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
    textAlign: "center",
  },
  modalPrice: {
    fontSize: 18,
    color: "#444",
    marginBottom: 15,
    textAlign: "center",
  },
  specsBox: {
    alignSelf: "stretch",
    marginBottom: 15,
  },
  specItem: {
    fontSize: 14,
    marginVertical: 3,
  },
  closeButton: {
    backgroundColor: "#e11d48",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  closeText: {
    color: "#fff",
    fontWeight: "600",
  },
});
